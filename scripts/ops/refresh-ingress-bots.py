"""Offline only. Pipe deduplicated 'yandex|baidu IP' pairs on stdin.
Default checks without writing. --write replaces only the reviewed source snapshot.
"""
import concurrent.futures as futures
import ipaddress as ip
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time

CONFIG = Path("deploy/openresty/fap-web-public.conf")
GOOGLE = "developers.google.com/static/search/apis/ipranges/"
SOURCES = {
    "google": (GOOGLE + "googlebot", 100),
    "ads": (GOOGLE + "special-crawlers", 50),
    "googleproxy": (GOOGLE + "user-triggered-fetchers-google", 8),
    "bing": ("www.bing.com/toolbox/bingbot", 10),
    "oai": ("openai.com/searchbot", 10),
    "chat": ("openai.com/chatgpt-user", 30),
    "perplex": ("www.perplexity.ai/perplexitybot", 8),
    "puser": ("www.perplexity.ai/perplexity-user", 4),
    "apple": ("search.developer.apple.com/applebot", 8),
    "duck": ("duckduckgo.com/duckassistbot", 50),
    "shap": ("docs.parallel.ai/resources/shapbot", 12),
    "mirendil": ("crawler.mirendil.dev/ips", 8),
}
SUFFIX = {"baidu": (".baidu.com", ".baidu.jp"), "yandex": (".yandex.ru", ".yandex.net", ".yandex.com")}


def fetch(name):
    url, minimum = SOURCES[name]
    raw = subprocess.check_output(["curl", "--max-time", "20", "--proto", "=https", "-fsSL", "https://" + url + ".json"])
    rows = json.loads(raw)["prefixes"]
    nets = set()
    for row in rows:
        net = ip.ip_network(row.get("ipv4Prefix") or row["ipv6Prefix"])
        if not net.is_global or net.prefixlen < (12 if net.version == 4 else 28):
            raise ValueError(name)
        nets.add(net)
    if not minimum <= len(nets) <= 4096:
        raise ValueError(name)
    return nets


def verify(pair):
    name, addr = pair
    def resolve(host, kind):
        raw = subprocess.check_output(["curl", "-fsS", "--max-time", "3",
            f"https://dns.google/resolve?name={host}&type={kind}"], timeout=4)
        return [r["data"].lower() for r in json.loads(raw).get("Answer", [])
                if r["type"] == {"PTR": 12, "A": 1, "AAAA": 28}[kind]]
    try:
        for host in resolve(addr.reverse_pointer, "PTR")[:3]:
            if host.rstrip(".").endswith(SUFFIX[name]) and re.fullmatch(r"[a-z0-9.-]+", host):
                if str(addr) in resolve(host, "A" if addr.version == 4 else "AAAA"):
                    return name, ip.ip_network(addr)
    except (subprocess.SubprocessError, ValueError, KeyError):
        pass
    return None


def main():
    old = CONFIG.read_text()
    pairs = set()
    for line in sys.stdin:
        name, text = line.split()
        addr = ip.ip_address(text)
        if name in SUFFIX and addr.is_global:
            pairs.add((name, addr))
        if len(pairs) > 2048:
            raise ValueError("DNS candidate cap")
    with futures.ThreadPoolExecutor(8) as pool:
        data = dict(zip(SOURCES, pool.map(fetch, SOURCES)))
        data.update({name: set() for name in SUFFIX})
        for result in pool.map(verify, sorted(pairs, key=str)):
            if result:
                data[result[0]].add(result[1])
    data["you"] = {ip.ip_network("68.67.112.0/24")}  # https://you.com/docs/youbot
    begin, end = "# BEGIN verified networks", "# END verified networks"
    before, tail = old.split(begin)
    previous, after = tail.split(end)
    lines = ["", "map $host $fm_verified_until { default %d; }" % (time.time() + 48 * 3600)]
    for name, nets in data.items():
        match = re.search(r"# " + name + r" count (\d+)", previous)
        if match and len(nets) < int(match[1]) * 0.8:
            raise ValueError("sudden drop: " + name)
        print(name, len(nets))
        lines.extend([f"# {name} count {len(nets)}", "geo $fm_net_" + name + " {", "  default 0;"])
        for version in (4, 6):
            for net in ip.collapse_addresses(n for n in nets if n.version == version):
                lines.append(f"  {net} 1;")
        lines.append("}")
    new = before + begin + "\n".join(lines) + "\n" + end + after
    if sys.argv[1:] == ["--write"]:
        with tempfile.NamedTemporaryFile(dir=CONFIG.parent, mode="w", delete=False) as out:
            out.write(new)
        os.chmod(out.name, CONFIG.stat().st_mode)
        os.replace(out.name, CONFIG)


if __name__ == "__main__":
    main()
