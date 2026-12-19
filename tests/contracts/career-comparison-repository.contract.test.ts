import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  CareerComparisonRepository,
  clearComparisonRepositoryCache,
  openComparisonReadSession,
  readComparisonShard,
} from "@/lib/career/comparisonRepository";
import { PublicReadError } from "@/lib/public-content/readError";
import type { ModularComparisonSpec } from "@/lib/career/modularComparison";
import { legacyModularComparisonSpecs } from "@/lib/career/modularComparisons/legacy";

const tempDirs: string[] = [];

async function createIsolatedPack(): Promise<{
  packDir: string;
  sampleSpecs: ModularComparisonSpec[];
  pairId: string;
}> {
  const packDir = await fsp.mkdtemp(path.join(os.tmpdir(), "fm-compare-pack-"));
  tempDirs.push(packDir);

  const pairId = "electrical-engineers-vs-electricians";
  const sampleSpecs = legacyModularComparisonSpecs.filter((s) => s.pairId === pairId);
  expect(sampleSpecs).toHaveLength(3);

  await writeRelease(packDir, "v1", sampleSpecs);
  await writeActivePointer(packDir, {
    schema_version: "career.comparison.active.v1",
    active_version: "v1",
    previous_version: null,
    withdrawn: [],
    emergency_disabled: [],
  });

  return { packDir, sampleSpecs, pairId };
}

async function writeRelease(
  packDir: string,
  version: string,
  specs: ModularComparisonSpec[],
  options?: { omitShardKey?: string; manifestPatch?: Record<string, unknown> },
): Promise<void> {
  const releaseDir = path.join(packDir, "releases", version);
  const entries: Record<string, unknown> = {};
  const localesByPair = new Map<string, string[]>();

  for (const spec of specs) {
    const list = localesByPair.get(spec.pairId) ?? [];
    list.push(spec.locale);
    localesByPair.set(spec.pairId, list);
  }

  for (const spec of specs) {
    const key = `${spec.locale}/${spec.pairId}`;
    const relPath = `shards/${spec.locale}/${spec.pairId}.json`;
    const absPath = path.join(releaseDir, relPath);
    await fsp.mkdir(path.dirname(absPath), { recursive: true });
    const raw = Buffer.from(JSON.stringify(spec), "utf8");
    const sha256 = crypto.createHash("sha256").update(raw).digest("hex");

    if (options?.omitShardKey !== key) {
      await fsp.writeFile(absPath, raw);
    }

    entries[key] = {
      pair_id: spec.pairId,
      locale: spec.locale,
      market: spec.locale === "en" ? "US" : spec.locale === "zh-TW" ? "TW" : "CN",
      title: spec.title,
      date_modified: spec.dateModified,
      shard_path: relPath,
      bytes: raw.length,
      sha256,
      publish_status: "published",
      ai_link_eligible: false,
      verified_locales: localesByPair.get(spec.pairId) ?? [spec.locale],
      qualification_binding: {
        entity_id: spec.pairId,
        locale: spec.locale,
        content_version: version,
        content_fingerprint: sha256,
      },
      ...(options?.manifestPatch ?? {}),
    };
  }

  const manifest = {
    pack_contract_version: "career.comparison.pack.v1",
    release_version: version,
    generated_at: new Date().toISOString(),
    count: specs.length,
    unique_pairs: localesByPair.size,
    aggregate_sha256: crypto.createHash("sha256").update(JSON.stringify(entries)).digest("hex"),
    entries,
  };

  await fsp.writeFile(path.join(releaseDir, "manifest.json"), JSON.stringify(manifest, null, 2));
}

async function writeActivePointer(packDir: string, pointer: Record<string, unknown>): Promise<void> {
  const target = path.join(packDir, "active.json");
  const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
  await fsp.writeFile(tmp, JSON.stringify({ ...pointer, updated_at: new Date().toISOString() }, null, 2));
  await fsp.rename(tmp, target);
}

afterEach(async () => {
  clearComparisonRepositoryCache();
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) {
      await fsp.rm(dir, { recursive: true, force: true });
    }
  }
});

describe("CAR-04b CareerComparisonRepository and independent content pack contract", () => {
  it("reads en, zh, zh-TW shards asynchronously with governance fields and single-session version pinning", async () => {
    const { packDir, pairId } = await createIsolatedPack();
    const session = await openComparisonReadSession(packDir);
    expect(session.releaseVersion).toBe("v1");

    for (const locale of ["en", "zh", "zh-TW"] as const) {
      const result = await readComparisonShard({ locale, pairId, session });
      expect(result.status).toBe("ok");
      if (result.status !== "ok") continue;
      expect(result.spec.pairId).toBe(pairId);
      expect(result.spec.locale).toBe(locale);
      expect(result.governance.publishStatus).toBe("published");
      expect(result.governance.aiLinkEligible).toBe(false);
      expect(result.governance.verifiedLocales).toEqual(["en", "zh", "zh-TW"]);
      expect(result.governance.qualificationBinding).toEqual({
        entityId: pairId,
        locale,
        contentVersion: "v1",
        contentFingerprint: result.shardSha256,
      });
    }
  });

  it("supports single-entry update without Web rebuild, rollback, and withdrawal precedence over rollback", async () => {
    const { packDir, sampleSpecs, pairId } = await createIsolatedPack();

    // Update one entry in v2 without touching any Web code/build
    const updatedSpecs = sampleSpecs.map((spec) =>
      spec.locale === "en" ? { ...spec, title: `${spec.title} [v2-live-update]` } : spec,
    );
    await writeRelease(packDir, "v2", updatedSpecs);
    await writeActivePointer(packDir, {
      schema_version: "career.comparison.active.v1",
      active_version: "v2",
      previous_version: "v1",
      withdrawn: [],
      emergency_disabled: [],
    });

    const v2Result = await readComparisonShard({ locale: "en", pairId, overridePackDir: packDir });
    expect(v2Result.status).toBe("ok");
    if (v2Result.status === "ok") {
      expect(v2Result.releaseVersion).toBe("v2");
      expect(v2Result.spec.title).toContain("[v2-live-update]");
    }

    // Withdraw en/pairId, then roll back to v1: withdrawn entry MUST NOT resurrect!
    await writeActivePointer(packDir, {
      schema_version: "career.comparison.active.v1",
      active_version: "v1",
      previous_version: "v2",
      withdrawn: [`en/${pairId}`],
      emergency_disabled: [],
    });

    const withdrawnEn = await readComparisonShard({ locale: "en", pairId, overridePackDir: packDir });
    expect(withdrawnEn.status).toBe("withdrawn");
    expect(withdrawnEn.governance.publishStatus).toBe("withdrawn");
    expect(withdrawnEn.governance.aiLinkEligible).toBe(false);
    expect(withdrawnEn.governance.verifiedLocales).toEqual([]);

    // Sibling zh locale rolls back to v1 and excludes withdrawn "en" from verifiedLocales
    const rolledBackZh = await readComparisonShard({ locale: "zh", pairId, overridePackDir: packDir });
    expect(rolledBackZh.status).toBe("ok");
    if (rolledBackZh.status === "ok") {
      expect(rolledBackZh.releaseVersion).toBe("v1");
      expect(rolledBackZh.verifiedLocales).toEqual(["zh", "zh-TW"]);
      expect(rolledBackZh.governance.verifiedLocales).toEqual(["zh", "zh-TW"]);
    }
  });

  it("fails closed with 503 on missing shard, corrupt shard, unknown version, and rejects unsafe pairIds", async () => {
    const { packDir, sampleSpecs, pairId } = await createIsolatedPack();

    // Unsafe path traversal pairId never reads filesystem
    const traversal = await readComparisonShard({
      locale: "en",
      pairId: "../../../etc/passwd",
      overridePackDir: packDir,
    });
    expect(traversal.status).toBe("not_found");

    // Corrupt shard bytes -> 503 CAREER_COMPARISON_SHARD_CORRUPT
    const shardPath = path.join(packDir, "releases", "v1", "shards", "en", `${pairId}.json`);
    const original = await fsp.readFile(shardPath, "utf8");
    await fsp.writeFile(shardPath, `${original} `);
    await expect(
      readComparisonShard({ locale: "en", pairId, overridePackDir: packDir }),
    ).rejects.toMatchObject({
      status: 503,
      errorCode: "CAREER_COMPARISON_SHARD_CORRUPT",
    });

    // Missing shard -> 503 CAREER_COMPARISON_SHARD_MISSING
    await writeRelease(packDir, "v-missing", sampleSpecs, { omitShardKey: `en/${pairId}` });
    await writeActivePointer(packDir, {
      schema_version: "career.comparison.active.v1",
      active_version: "v-missing",
      previous_version: "v1",
      withdrawn: [],
      emergency_disabled: [],
    });
    await expect(
      readComparisonShard({ locale: "en", pairId, overridePackDir: packDir }),
    ).rejects.toMatchObject({
      status: 503,
      errorCode: "CAREER_COMPARISON_SHARD_MISSING",
    });

    // Unknown version -> 503 CAREER_COMPARISON_MANIFEST_UNAVAILABLE
    await writeActivePointer(packDir, {
      schema_version: "career.comparison.active.v1",
      active_version: "v-does-not-exist",
      previous_version: "v1",
      withdrawn: [],
      emergency_disabled: [],
    });
    await expect(openComparisonReadSession(packDir)).rejects.toBeInstanceOf(PublicReadError);
    await expect(openComparisonReadSession(packDir)).rejects.toMatchObject({
      status: 503,
      errorCode: "CAREER_COMPARISON_MANIFEST_UNAVAILABLE",
    });
  });

  it("keeps two independent OS processes consistent across an atomic active.json switch", async () => {
    const { packDir, sampleSpecs, pairId } = await createIsolatedPack();
    const probeScript = `
      const fs = require("node:fs");
      const path = require("node:path");
      const packDir = process.argv[1];
      const pointer = JSON.parse(fs.readFileSync(path.join(packDir, "active.json"), "utf8"));
      const manifest = JSON.parse(fs.readFileSync(path.join(packDir, "releases", pointer.active_version, "manifest.json"), "utf8"));
      const entry = manifest.entries["en/${pairId}"];
      const shard = JSON.parse(fs.readFileSync(path.join(packDir, "releases", pointer.active_version, entry.shard_path), "utf8"));
      process.stdout.write(JSON.stringify({ version: pointer.active_version, title: shard.title }));
    `;

    const readWorker = () =>
      JSON.parse(execFileSync(process.execPath, ["-e", probeScript, packDir], { encoding: "utf8" })) as {
        version: string;
        title: string;
      };

    const [p1Before, p2Before] = [readWorker(), readWorker()];
    expect(p1Before).toEqual(p2Before);
    expect(p1Before.version).toBe("v1");

    const updated = sampleSpecs.map((spec) =>
      spec.locale === "en" ? { ...spec, title: "Atomic V2 Worker Title" } : spec,
    );
    await writeRelease(packDir, "v2", updated);
    await writeActivePointer(packDir, {
      schema_version: "career.comparison.active.v1",
      active_version: "v2",
      previous_version: "v1",
      withdrawn: [],
      emergency_disabled: [],
    });

    const [p1After, p2After] = [readWorker(), readWorker()];
    expect(p1After).toEqual(p2After);
    expect(p1After).toEqual({ version: "v2", title: "Atomic V2 Worker Title" });
  });

  it("enforces zero runtime imports of the 77 MB comparison registry and keeps ModularCareerComparison a Server Component", () => {
    const repoRoot = process.cwd();
    const pageSource = fs.readFileSync(
      path.join(repoRoot, "app/(localized)/[locale]/career-compare/[pair]/page.tsx"),
      "utf8",
    );
    expect(pageSource).not.toContain("modularComparisons/registry");
    expect(pageSource).not.toContain("modularComparisons/legacy\"");
    expect(pageSource).toContain("CareerComparisonRepository");

    const discoverabilitySource = fs.readFileSync(
      path.join(repoRoot, "lib/career/modularComparisons/discoverability.ts"),
      "utf8",
    );
    expect(discoverabilitySource).toContain("./legacyMetadata");
    expect(discoverabilitySource).not.toContain("\"./legacy\"");

    const releasePathsSource = fs.readFileSync(
      path.join(repoRoot, "lib/contentRelease/registeredReleasePaths.ts"),
      "utf8",
    );
    expect(releasePathsSource).toContain("modularComparisons/legacyMetadata");
    expect(releasePathsSource).not.toContain("modularComparisons/legacy\"");

    const comparisonMaster = fs.readFileSync(
      path.join(repoRoot, "components/career/ModularCareerComparison.tsx"),
      "utf8",
    );
    expect(comparisonMaster.trimStart().startsWith('"use client"')).toBe(false);
    expect(comparisonMaster).toContain("ModularComparisonMatrix");
    expect(comparisonMaster).toContain("ModularComparisonChecklist");

    const matrixIsland = fs.readFileSync(
      path.join(repoRoot, "components/career/ModularComparisonMatrix.tsx"),
      "utf8",
    );
    expect(matrixIsland.trimStart().startsWith('"use client"')).toBe(true);

    const checklistIsland = fs.readFileSync(
      path.join(repoRoot, "components/career/ModularComparisonChecklist.tsx"),
      "utf8",
    );
    expect(checklistIsland.trimStart().startsWith('"use client"')).toBe(true);
    expect(CareerComparisonRepository.readShard).toBeTypeOf("function");
  });
});
