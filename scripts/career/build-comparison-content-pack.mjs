#!/usr/bin/env node
/**
 * Independent versioned content-pack builder & release manager for Fixed Career Comparisons (CAR-04b).
 *
 * Emits immutable read-only JSON shards + verified manifest + atomic active.json pointer
 * so Next.js runtime reads ONLY the single shard needed per request without importing
 * the 77 MB authoring registry.
 *
 * Usage:
 *   node scripts/career/build-comparison-content-pack.mjs --out-dir <dir> --version <ver>
 *   node scripts/career/build-comparison-content-pack.mjs --out-dir <dir> --rollback-to <ver>
 *   node scripts/career/build-comparison-content-pack.mjs --out-dir <dir> --withdraw en/foo-vs-bar
 *   node scripts/career/build-comparison-content-pack.mjs --out-dir <dir> --verify
 *   node scripts/career/build-comparison-content-pack.mjs --generate-legacy-metadata
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const repoRoot = process.cwd();
const require = createRequire(path.join(repoRoot, "package.json"));

const SAFE_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SAFE_VERSION_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/;
const VALID_LOCALES = new Set(["en", "zh", "zh-TW"]);

function sha256(bufOrStr) {
  return crypto.createHash("sha256").update(bufOrStr).digest("hex");
}

function parseArgs(argv) {
  const opts = {
    outDir: process.env.FERMAT_CAREER_COMPARISON_PACK_DIR || path.join(repoRoot, ".career-comparison-pack"),
    version: null,
    rollbackTo: null,
    withdraw: [],
    disable: [],
    overrideSpec: null,
    verify: false,
    generateLegacyMetadata: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--out-dir" && argv[i + 1]) opts.outDir = path.resolve(argv[++i]);
    else if (arg === "--version" && argv[i + 1]) opts.version = argv[++i];
    else if (arg === "--rollback-to" && argv[i + 1]) opts.rollbackTo = argv[++i];
    else if (arg === "--withdraw" && argv[i + 1]) opts.withdraw.push(argv[++i]);
    else if (arg === "--disable" && argv[i + 1]) opts.disable.push(argv[++i]);
    else if (arg === "--override-spec" && argv[i + 1]) opts.overrideSpec = path.resolve(argv[++i]);
    else if (arg === "--verify") opts.verify = true;
    else if (arg === "--generate-legacy-metadata") opts.generateLegacyMetadata = true;
    else throw new Error(`Unknown or incomplete option: ${arg}`);
  }
  return opts;
}

function atomicWriteJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.tmp.${process.pid}.${Date.now()}`;
  fs.writeFileSync(tmpPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  fs.renameSync(tmpPath, filePath);
}

function readExistingActive(packDir) {
  const activePath = path.join(packDir, "active.json");
  if (!fs.existsSync(activePath)) return null;
  const active = JSON.parse(fs.readFileSync(activePath, "utf8"));
  if (!active || active.schema_version !== "career.comparison.active.v1" ||
      typeof active.active_version !== "string" || !SAFE_VERSION_RE.test(active.active_version) ||
      !Array.isArray(active.withdrawn) || !Array.isArray(active.emergency_disabled)) {
    throw new Error("Invalid active comparison pointer; refusing to discard withdrawals");
  }
  return active;
}

function inferMarket(locale, regionLabel) {
  const text = String(regionLabel ?? "");
  if (locale === "zh-TW" || /台灣|臺灣|Taiwan/i.test(text)) return "TW";
  if (locale === "zh" || /中国大陆|中國大陸|Mainland/i.test(text)) return "CN";
  return "US";
}

function verifyReleaseDir(packDir, version) {
  if (!SAFE_VERSION_RE.test(version)) {
    throw new Error(`Invalid version identifier: ${version}`);
  }
  const releaseDir = path.join(packDir, "releases", version);
  const manifestPath = path.join(releaseDir, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Missing release manifest: ${manifestPath}`);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  if (manifest.pack_contract_version !== "career.comparison.pack.v1") {
    throw new Error(`Unsupported pack_contract_version: ${manifest.pack_contract_version}`);
  }
  const entries = Object.values(manifest.entries || {});
  if (manifest.release_version !== version || manifest.count !== entries.length) {
    throw new Error("Release identity or count mismatch");
  }
  if (entries.length === 0) {
    throw new Error("Release manifest has zero entries");
  }
  const hashes = [];
  for (const entry of entries) {
    const abs = path.resolve(releaseDir, entry.shard_path);
    if (!abs.startsWith(`${releaseDir}${path.sep}`)) {
      throw new Error(`Path traversal detected in shard_path: ${entry.shard_path}`);
    }
    if (!fs.existsSync(abs)) {
      throw new Error(`Missing shard file: ${abs}`);
    }
    const raw = fs.readFileSync(abs);
    if (raw.length !== entry.bytes) {
      throw new Error(`Byte size mismatch for ${entry.locale}/${entry.pair_id}`);
    }
    const actualSha = sha256(raw);
    if (actualSha !== entry.sha256) {
      throw new Error(`SHA-256 mismatch for ${entry.locale}/${entry.pair_id}`);
    }
    hashes.push(`${entry.locale}/${entry.pair_id}:${actualSha}`);
  }
  hashes.sort();
  const actualAgg = sha256(hashes.join("\n"));
  if (actualAgg !== manifest.aggregate_sha256) {
    throw new Error(`Aggregate SHA-256 mismatch for release ${version}`);
  }
  return { version, count: entries.length, aggregateSha256: actualAgg };
}

function generateLegacyMetadataFile() {
  const jiti = require("jiti")(path.join(repoRoot, "package.json"), { alias: { "@": repoRoot } });
  const { legacyModularComparisonSpecs } = jiti("./lib/career/modularComparisons/legacy.ts");
  const rows = legacyModularComparisonSpecs.map((spec) => [spec.locale, spec.pairId, spec.dateModified]);
  const outPath = path.join(repoRoot, "lib/career/modularComparisons/legacyMetadata.ts");
  const lines = [
    "// Generated lightweight metadata index for legacy + Wave 2 modular comparisons.",
    "// Keeps proxy/sitemap/discoverability independent of full editorial payloads.",
    'import type { FixedComparisonLocale } from "../fixedComparisonPreview";',
    "",
    "export const legacyModularComparisonDates: readonly (readonly [FixedComparisonLocale, string, string])[] = [",
    ...rows.map(([loc, pairId, dateMod]) => `  [${JSON.stringify(loc)}, ${JSON.stringify(pairId)}, ${JSON.stringify(dateMod)}],`),
    "];",
    "",
  ];
  fs.writeFileSync(outPath, lines.join("\n"), "utf8");
  console.log(`Generated ${outPath} with ${rows.length} metadata entries.`);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.generateLegacyMetadata) {
    generateLegacyMetadataFile();
    return;
  }

  const activePath = path.join(opts.outDir, "active.json");

  if (opts.verify) {
    const active = readExistingActive(opts.outDir);
    if (!active?.active_version) {
      throw new Error(`No active.json found at ${activePath}`);
    }
    const result = verifyReleaseDir(opts.outDir, active.active_version);
    console.log(JSON.stringify({ ok: true, action: "verify", ...result, withdrawn: active.withdrawn?.length ?? 0 }));
    return;
  }

  if (opts.rollbackTo) {
    const existing = readExistingActive(opts.outDir);
    if (!existing) throw new Error(`Cannot rollback: missing ${activePath}`);
    const verified = verifyReleaseDir(opts.outDir, opts.rollbackTo);
    const nextActive = {
      schema_version: "career.comparison.active.v1",
      active_version: opts.rollbackTo,
      previous_version: existing.active_version === opts.rollbackTo ? existing.previous_version ?? null : existing.active_version,
      // Withdrawal & emergency disable lists ALWAYS survive rollback (never resurrect withdrawn content).
      withdrawn: [...new Set([...(existing.withdrawn || []), ...opts.withdraw])].sort(),
      emergency_disabled: [...new Set([...(existing.emergency_disabled || []), ...opts.disable])].sort(),
      updated_at: new Date().toISOString(),
    };
    atomicWriteJson(activePath, nextActive);
    console.log(JSON.stringify({ ok: true, action: "rollback", ...verified, active: nextActive }));
    return;
  }

  if (opts.withdraw.length > 0 || opts.disable.length > 0) {
    if (!opts.version) {
      const existing = readExistingActive(opts.outDir);
      if (!existing?.active_version) throw new Error(`Cannot update withdrawal list without active release at ${activePath}`);
      const nextActive = {
        ...existing,
        withdrawn: [...new Set([...(existing.withdrawn || []), ...opts.withdraw])].sort(),
        emergency_disabled: [...new Set([...(existing.emergency_disabled || []), ...opts.disable])].sort(),
        updated_at: new Date().toISOString(),
      };
      atomicWriteJson(activePath, nextActive);
      console.log(JSON.stringify({ ok: true, action: "governance_update", active: nextActive }));
      return;
    }
  }

  // Full release build from authoring sources
  const jiti = require("jiti")(path.join(repoRoot, "package.json"), { alias: { "@": repoRoot } });
  const { listModularComparisonSpecs } = jiti("./lib/career/modularComparisons/registry.ts");
  // The owner-approved snapshot is independent of the release being built.
  // Any edited translation needs a new review, even under the same pair id.
  const approvals = JSON.parse(fs.readFileSync(path.join(repoRoot, "scripts/career/comparison-assessment-approvals.v1.json"), "utf8"));
  const { supportsComparisonTaskPrompt, evaluateComparisonAiLinkEligible } = jiti("./lib/career/publicGovernance.ts");
  const sourceSpecs = [...listModularComparisonSpecs()];

  // Optional single-spec override for isolated single-item release verification without rebuilding Web
  if (opts.overrideSpec) {
    const override = JSON.parse(fs.readFileSync(opts.overrideSpec, "utf8"));
    const idx = sourceSpecs.findIndex((s) => s.locale === override.locale && s.pairId === override.pairId);
    if (idx === -1) {
      throw new Error(`Override spec not found in registry: ${override.locale}/${override.pairId}`);
    }
    sourceSpecs[idx] = override;
  }

  // Group verified locales per pairId
  const localesByPair = new Map();
  for (const spec of sourceSpecs) {
    if (!VALID_LOCALES.has(spec.locale) || !SAFE_SLUG_RE.test(spec.pairId)) {
      throw new Error(`Invalid comparison spec identity: ${spec.locale}/${spec.pairId}`);
    }
    if (!localesByPair.has(spec.pairId)) localesByPair.set(spec.pairId, new Set());
    if (localesByPair.get(spec.pairId).has(spec.locale)) throw new Error("Duplicate comparison identity");
    localesByPair.get(spec.pairId).add(spec.locale);
  }

  const localeOrder = ["en", "zh", "zh-TW"];
  const version = opts.version || `pack-${new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14)}`;
  if (!SAFE_VERSION_RE.test(version)) {
    throw new Error(`Invalid version: ${version}`);
  }

  const releaseDir = path.join(opts.outDir, "releases", version);
  fs.mkdirSync(path.dirname(releaseDir), { recursive: true });
  fs.mkdirSync(releaseDir); // exclusive, never overwrite a published or partial version
  const shardsRoot = path.join(releaseDir, "shards");
  fs.mkdirSync(shardsRoot, { recursive: true });

  const entries = {};
  const hashLines = [];
  let totalBytes = 0;

  for (const spec of sourceSpecs) {
    const verifiedLocales = localeOrder.filter((l) => localesByPair.get(spec.pairId)?.has(l));
    const relShardPath = `shards/${spec.locale}/${spec.pairId}.json`;
    const absShardPath = path.join(releaseDir, relShardPath);
    fs.mkdirSync(path.dirname(absShardPath), { recursive: true });

    const serialized = JSON.stringify(spec);
    const buf = Buffer.from(serialized, "utf8");
    const digest = sha256(buf);
    fs.writeFileSync(absShardPath, buf);
    totalBytes += buf.length;

    const key = `${spec.locale}/${spec.pairId}`;
    const contentVersion = `career.comparison.pack.v1@${version}`;
    const approved = approvals[key] === digest && supportsComparisonTaskPrompt(spec);
    const aiEligible = approved && (!(spec.defaultPlugins.ai || spec.aiPlugin) ||
      evaluateComparisonAiLinkEligible({
        spec, publishStatus: "published", contentVersion, contentFingerprint: digest,
        verificationLedger: new Map([[`${spec.pairId}|${spec.locale}|${contentVersion}|${digest}`, "clean"]]),
      }));
    entries[key] = {
      pair_id: spec.pairId,
      locale: spec.locale,
      market: inferMarket(spec.locale, spec.regionLabel),
      title: spec.title,
      date_modified: spec.dateModified,
      shard_path: relShardPath,
      bytes: buf.length,
      sha256: digest,
      // Unified 3 reserved governance fields bound to version & content fingerprint
      publish_status: "published",
      ai_link_eligible: aiEligible,
      verified_locales: verifiedLocales,
      qualification_binding: {
        entity_id: spec.pairId,
        locale: spec.locale,
        content_version: contentVersion,
        content_fingerprint: digest,
      },
    };
    hashLines.push(`${key}:${digest}`);
  }

  hashLines.sort();
  const aggregateSha256 = sha256(hashLines.join("\n"));
  const manifest = {
    pack_contract_version: "career.comparison.pack.v1",
    release_version: version,
    generated_at: new Date().toISOString(),
    count: Object.keys(entries).length,
    unique_pairs: localesByPair.size,
    total_shard_bytes: totalBytes,
    aggregate_sha256: aggregateSha256,
    entries,
  };
  atomicWriteJson(path.join(releaseDir, "manifest.json"), manifest);

  // Verify complete candidate release BEFORE atomic switch
  verifyReleaseDir(opts.outDir, version);

  const existing = readExistingActive(opts.outDir);
  const nextActive = {
    schema_version: "career.comparison.active.v1",
    active_version: version,
    previous_version: existing?.active_version && existing.active_version !== version ? existing.active_version : existing?.previous_version ?? null,
    withdrawn: [...new Set([...(existing?.withdrawn || []), ...opts.withdraw])].sort(),
    emergency_disabled: [...new Set([...(existing?.emergency_disabled || []), ...opts.disable])].sort(),
    updated_at: new Date().toISOString(),
  };
  atomicWriteJson(activePath, nextActive);

  console.log(JSON.stringify({
    ok: true,
    action: "build_and_activate",
    out_dir: opts.outDir,
    version,
    count: manifest.count,
    unique_pairs: manifest.unique_pairs,
    total_shard_mb: +(totalBytes / 1024 / 1024).toFixed(2),
    aggregate_sha256: aggregateSha256,
  }, null, 2));
}

main();
