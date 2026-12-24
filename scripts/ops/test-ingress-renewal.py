"""No network. Run from repository root."""
import contextlib
import io
import ipaddress
from pathlib import Path
import runpy
import tempfile
import subprocess
import time
import unittest
from unittest.mock import patch

mod = runpy.run_path("scripts/ops/refresh-ingress-bots.py")
main = mod["main"]
state = main.__globals__


class Renewal(unittest.TestCase):
    def test_due_guard(self):
        script = Path("scripts/ops/renew-ingress-candidate.sh").resolve()
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "checkout"
            src = root / state["CONFIG"].resolve().relative_to(Path.cwd())
            src.parent.mkdir(parents=True)
            dest = Path(tmp) / "external"
            for value, expected in [(int(time.time()) + 90000, 0), (int(time.time()) + 600, 2), (0, 1)]:
                src.write_text("map $host $fm_verified_until { default %s; }" % value)
                result = subprocess.run(["bash", script, dest, "--check"], cwd=root, capture_output=True)
                self.assertEqual(result.returncode, expected)
            self.assertFalse((dest / "verified.conf").exists())

    def test_candidate_scope(self):
        script = Path("scripts/ops/renew-ingress-candidate.sh").read_text()
        guard = script.split("<<'PYTHON'\n")[1].split("\nPYTHON")[0]
        with tempfile.TemporaryDirectory() as tmp:
            base, target = (Path(tmp) / name for name in ("base", "candidate"))
            source = state["CONFIG"].read_text()
            import re
            def expiring(seconds):
                return re.sub(r"(?<=fm_verified_until { default )\d+", str(int(time.time()) + seconds), source)
            base.write_text(expiring(60))
            fresh = expiring(150000)
            for value, ok in [(fresh, True), (fresh+"# drift", False),
                              (fresh.replace("geo $fm_net_google ", "geo $fm_net_other "), False),
                              (expiring(40), False), (expiring(200000), False)]:
                target.write_text(value)
                proc = subprocess.run(["python3", "-", base, target], input=guard, text=True, capture_output=True)
                self.assertEqual(proc.returncode == 0, ok, proc.stderr)

    def test_existing_pools(self):
        config = state["CONFIG"].read_text()
        pairs = mod["previous_peers"](config)
        self.assertTrue(all(any(k == name for k, _ in pairs) for name in state["SUFFIX"]))
        self.assertLessEqual(len(pairs), 2048)

    def test_excessive_expansion(self):
        with self.assertRaises(ValueError):
            mod["previous_peers"]("geo $fm_net_baidu {\\n  8.8.0.0/16 1;\\n}")

    def test_failed_refresh_preserves_candidate(self):
        with tempfile.TemporaryDirectory() as tmp:
            target = Path(tmp) / "verified.conf"
            target.write_text("previous")
            with patch("sys.argv", ["renew", "--candidate", str(target)]), patch("sys.stdin", io.StringIO("")), \
                    patch.dict(state, fetch=lambda _: {ipaddress.ip_network("8.8.8.8")}, verify=lambda _: None), \
                    contextlib.redirect_stdout(io.StringIO()), self.assertRaisesRegex(ValueError, "sudden drop"):
                main()
            self.assertEqual(target.read_text(), "previous")

    def test_no_overwrite(self):
        with patch("sys.argv", ["renew", "--candidate", str(state["CONFIG"])]), \
                contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
            main()


if __name__ == "__main__":
    unittest.main()
