import { createHash } from "node:crypto";
import { lstatSync, readFileSync, realpathSync, statSync, symlinkSync, unlinkSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const chunkDirectory = ".next/static/chunks";
const releaseDirectory = /^[a-f0-9]{40}-[a-f0-9]{64}$/;
const chunkFilename = /^(?:turbopack-)?[a-z0-9_-]{13}\.(?:js|css)$/;
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

function pathState(path) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function resolveRelease(root, path) {
  const resolved = realpathSync(path);
  if (dirname(resolved) !== root || !releaseDirectory.test(basename(resolved))) {
    throw new Error("Chunk overlap requires a release inside the managed retention directory");
  }
  if (realpathSync(join(resolved, chunkDirectory)) !== join(resolved, chunkDirectory)) {
    throw new Error("Release chunk directory must not be redirected");
  }
  return resolved;
}

function verifiedChunks(release) {
  const manifestBytes = readFileSync(join(release, "RELEASE_MANIFEST.json"));
  const manifest = JSON.parse(manifestBytes);
  const metadata = JSON.parse(readFileSync(join(release, "REVISION_METADATA.json"), "utf8"));
  if (manifest.git_sha !== basename(release).slice(0, 40)
      || metadata.git_sha !== manifest.git_sha
      || metadata.release_manifest_sha256 !== sha256(manifestBytes)) {
    throw new Error("Chunk overlap release metadata does not match the installed revision");
  }
  const checksums = new Map();
  for (const line of readFileSync(join(release, "SHA256SUMS"), "utf8").split("\n")) {
    const match = /^([a-f0-9]{64})  (.+)$/.exec(line);
    if (match) checksums.set(match[2], match[1]);
  }
  const prefix = `${chunkDirectory}/`;
  return manifest.protected_paths.flatMap(({ path, type }) => {
    if (type !== "file" || !path.startsWith(prefix)) return [];
    const name = path.slice(prefix.length);
    if (!chunkFilename.test(name)) return [];
    const source = join(release, path);
    const digest = checksums.get(path);
    if (!pathState(source)?.isFile() || !digest || sha256(readFileSync(source)) !== digest) {
      throw new Error("Chunk overlap source failed its release checksum");
    }
    return [{ name, source, digest }];
  });
}

export function prepareStandaloneChunks(releases, target, sources) {
  const root = realpathSync(releases);
  const destination = resolveRelease(root, target);
  const directory = join(destination, chunkDirectory);
  const verified = new Map();
  for (const release of new Set(sources.map((source) => resolveRelease(root, source)))) {
    if (release === destination) continue;
    for (const entry of verifiedChunks(release)) {
      const previous = verified.get(entry.name);
      if (previous && previous.digest !== entry.digest) throw new Error("Retained releases disagree on a hashed chunk");
      verified.set(entry.name, entry);
    }
  }
  for (const { name, digest, source } of verified.values()) {
    const path = join(directory, name);
    const current = pathState(path);
    if (current) {
      const exists = statSync(path, { throwIfNoEntry: false });
      if (exists) {
        if (!exists.isFile() || sha256(readFileSync(path)) !== digest) throw new Error("Hashed chunk collision");
        continue;
      }
      if (!current.isSymbolicLink()) throw new Error("Invalid chunk overlap destination");
      unlinkSync(path);
    }
    // Links expire with their retained release. Original files and manifests stay byte-identical.
    symlinkSync(relative(directory, source), path);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [releases, target, ...sources] = process.argv.slice(2);
  prepareStandaloneChunks(releases, target, sources);
}
