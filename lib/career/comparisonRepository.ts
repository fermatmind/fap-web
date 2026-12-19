import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type { FixedComparisonLocale } from "@/lib/career/fixedComparisonPreview";
import type { ModularComparisonSpec } from "@/lib/career/modularComparison";
import {
  normalizeCareerPublicGovernance,
  type CareerPublicGovernance,
  type CareerPublishStatus,
} from "@/lib/career/publicGovernance";
import { PublicReadError } from "@/lib/public-content/readError";

/**
 * Server-only async shard repository for Fixed Career Comparisons (CAR-04b).
 *
 * Guarantees:
 * - Zero static import of the 77 MB modularComparisons authoring registry at runtime.
 * - Async on-demand single-shard file read per request (never blocks event loop loading all 2,205 specs).
 * - Trusted manifest lookup only (never constructs file paths directly from untrusted user slugs).
 * - SHA-256 integrity check on every shard read; fail-closed 503 on corrupt/missing shard.
 * - Single-request version pinning via openComparisonReadSession() (metadata & body always share one release).
 * - Multi-process atomic release observation via active.json stat + atomic rename.
 * - Withdrawal & emergency disable precedence over release history & rollback.
 */

const PACK_DIR_ENV = "FERMAT_CAREER_COMPARISON_PACK_DIR";
const DEFAULT_PACK_DIRNAME = ".career-comparison-pack";
const SAFE_PAIR_ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SAFE_VERSION_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/;
const SHA256_RE = /^[a-f0-9]{64}$/;

export type ComparisonPackActivePointer = {
  schema_version: string;
  active_version: string;
  previous_version?: string | null;
  withdrawn?: string[];
  emergency_disabled?: string[];
  updated_at?: string;
};

export type ComparisonPackManifestEntry = {
  pair_id: string;
  locale: FixedComparisonLocale;
  market: string;
  title: string;
  date_modified: string;
  shard_path: string;
  bytes: number;
  sha256: string;
  publish_status?: CareerPublishStatus;
  ai_link_eligible?: boolean;
  verified_locales?: string[];
  qualification_binding?: {
    entity_id: string;
    locale: string;
    content_version: string;
    content_fingerprint: string;
  };
};

export type ComparisonPackManifest = {
  pack_contract_version: string;
  release_version: string;
  generated_at: string;
  count: number;
  unique_pairs: number;
  aggregate_sha256: string;
  entries: Record<string, ComparisonPackManifestEntry>;
};

export type ComparisonReadSession = {
  packDir: string;
  releaseVersion: string;
  releaseDir: string;
  manifest: ComparisonPackManifest;
  withdrawn: ReadonlySet<string>;
  emergencyDisabled: ReadonlySet<string>;
};

export type ComparisonShardReadResult =
  | {
      status: "ok";
      spec: ModularComparisonSpec;
      verifiedLocales: FixedComparisonLocale[];
      governance: CareerPublicGovernance;
      releaseVersion: string;
      market: string;
      shardSha256: string;
    }
  | {
      status: "not_found";
      governance: CareerPublicGovernance;
      releaseVersion: string;
    }
  | {
      status: "withdrawn" | "disabled";
      governance: CareerPublicGovernance;
      releaseVersion: string;
    };

type CachedManifest = {
  packDir: string;
  activeMtimeMs: number;
  activeSize: number;
  session: ComparisonReadSession;
};

let cachedActiveSession: CachedManifest | null = null;

export function resolveComparisonPackDir(overrideDir?: string): string {
  const configured = overrideDir ?? process.env[PACK_DIR_ENV];
  if (configured && configured.trim().length > 0) {
    return path.resolve(configured.trim());
  }
  return path.resolve(process.cwd(), DEFAULT_PACK_DIRNAME);
}

export function clearComparisonRepositoryCache(): void {
  cachedActiveSession = null;
}

function isEntryBlocked(blocked: ReadonlySet<string>, locale: FixedComparisonLocale, pairId: string): boolean {
  return blocked.has(`${locale}/${pairId}`) || blocked.has(`*/${pairId}`);
}

async function readJsonFile<T>(filePath: string): Promise<T> {
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as T;
}

/**
 * Open a version-pinned read session bound to the current active.json pointer.
 * Checks active.json stat so two independent PM2/Node processes observe atomic switches immediately.
 */
export async function openComparisonReadSession(overridePackDir?: string): Promise<ComparisonReadSession> {
  const packDir = resolveComparisonPackDir(overridePackDir);
  const activePath = path.join(packDir, "active.json");

  let activeStat: { mtimeMs: number; size: number };
  try {
    activeStat = await fs.stat(activePath);
  } catch {
    throw new PublicReadError({
      kind: "transient",
      status: 503,
      errorCode: "CAREER_COMPARISON_PACK_UNAVAILABLE",
    });
  }

  if (
    cachedActiveSession &&
    cachedActiveSession.packDir === packDir &&
    cachedActiveSession.activeMtimeMs === activeStat.mtimeMs &&
    cachedActiveSession.activeSize === activeStat.size
  ) {
    return cachedActiveSession.session;
  }

  let pointer: ComparisonPackActivePointer;
  try {
    pointer = await readJsonFile<ComparisonPackActivePointer>(activePath);
  } catch {
    throw new PublicReadError({
      kind: "transient",
      status: 503,
      errorCode: "CAREER_COMPARISON_ACTIVE_POINTER_CORRUPT",
    });
  }

  const releaseVersion = typeof pointer.active_version === "string" ? pointer.active_version.trim() : "";
  if (!releaseVersion || !SAFE_VERSION_RE.test(releaseVersion)) {
    throw new PublicReadError({
      kind: "transient",
      status: 503,
      errorCode: "CAREER_COMPARISON_UNKNOWN_VERSION",
    });
  }

  const releasesRoot = path.resolve(packDir, "releases");
  const releaseDir = path.resolve(releasesRoot, releaseVersion);
  if (!releaseDir.startsWith(`${releasesRoot}${path.sep}`)) {
    throw new PublicReadError({
      kind: "contract",
      status: 503,
      errorCode: "CAREER_COMPARISON_INVALID_RELEASE_PATH",
    });
  }

  let manifest: ComparisonPackManifest;
  try {
    manifest = await readJsonFile<ComparisonPackManifest>(path.join(releaseDir, "manifest.json"));
  } catch {
    throw new PublicReadError({
      kind: "transient",
      status: 503,
      errorCode: "CAREER_COMPARISON_MANIFEST_UNAVAILABLE",
    });
  }

  if (
    manifest.pack_contract_version !== "career.comparison.pack.v1" ||
    manifest.release_version !== releaseVersion ||
    !manifest.entries ||
    typeof manifest.entries !== "object"
  ) {
    throw new PublicReadError({
      kind: "contract",
      status: 503,
      errorCode: "CAREER_COMPARISON_MANIFEST_INVALID",
    });
  }

  const session: ComparisonReadSession = {
    packDir,
    releaseVersion,
    releaseDir,
    manifest,
    withdrawn: new Set(Array.isArray(pointer.withdrawn) ? pointer.withdrawn.filter((v): v is string => typeof v === "string") : []),
    emergencyDisabled: new Set(
      Array.isArray(pointer.emergency_disabled) ? pointer.emergency_disabled.filter((v): v is string => typeof v === "string") : [],
    ),
  };

  cachedActiveSession = {
    packDir,
    activeMtimeMs: activeStat.mtimeMs,
    activeSize: activeStat.size,
    session,
  };

  return session;
}

/**
 * Read a single fixed comparison shard asynchronously using a pinned read session.
 */
export async function readComparisonShard(input: {
  locale: FixedComparisonLocale;
  pairId: string;
  market?: string;
  session?: ComparisonReadSession;
  overridePackDir?: string;
}): Promise<ComparisonShardReadResult> {
  const { locale, pairId } = input;
  const session = input.session ?? (await openComparisonReadSession(input.overridePackDir));

  if (!SAFE_PAIR_ID_RE.test(pairId)) {
    return {
      status: "not_found",
      releaseVersion: session.releaseVersion,
      governance: {
        publishStatus: "unknown",
        aiLinkEligible: false,
        verifiedLocales: [],
        qualificationBinding: null,
      },
    };
  }

  // Withdrawal and emergency disable ALWAYS override release history and rollback.
  if (isEntryBlocked(session.withdrawn, locale, pairId)) {
    return {
      status: "withdrawn",
      releaseVersion: session.releaseVersion,
      governance: {
        publishStatus: "withdrawn",
        aiLinkEligible: false,
        verifiedLocales: [],
        qualificationBinding: null,
      },
    };
  }
  if (isEntryBlocked(session.emergencyDisabled, locale, pairId)) {
    return {
      status: "disabled",
      releaseVersion: session.releaseVersion,
      governance: {
        publishStatus: "unpublished",
        aiLinkEligible: false,
        verifiedLocales: [],
        qualificationBinding: null,
      },
    };
  }

  const key = `${locale}/${pairId}`;
  const entry = Object.prototype.hasOwnProperty.call(session.manifest.entries, key)
    ? session.manifest.entries[key]
    : undefined;

  if (!entry) {
    return {
      status: "not_found",
      releaseVersion: session.releaseVersion,
      governance: {
        publishStatus: "unpublished",
        aiLinkEligible: false,
        verifiedLocales: [],
        qualificationBinding: null,
      },
    };
  }

  if (input.market && entry.market && entry.market !== input.market) {
    return {
      status: "not_found",
      releaseVersion: session.releaseVersion,
      governance: {
        publishStatus: "unpublished",
        aiLinkEligible: false,
        verifiedLocales: [],
        qualificationBinding: null,
      },
    };
  }

  if (
    entry.pair_id !== pairId ||
    entry.locale !== locale ||
    typeof entry.shard_path !== "string" ||
    !SHA256_RE.test(entry.sha256)
  ) {
    throw new PublicReadError({
      kind: "contract",
      status: 503,
      errorCode: "CAREER_COMPARISON_MANIFEST_ENTRY_INVALID",
    });
  }

  const absShardPath = path.resolve(session.releaseDir, entry.shard_path);
  if (!absShardPath.startsWith(`${session.releaseDir}${path.sep}`)) {
    throw new PublicReadError({
      kind: "contract",
      status: 503,
      errorCode: "CAREER_COMPARISON_SHARD_PATH_INVALID",
    });
  }

  let rawBytes: Buffer;
  try {
    rawBytes = await fs.readFile(absShardPath);
  } catch {
    throw new PublicReadError({
      kind: "transient",
      status: 503,
      errorCode: "CAREER_COMPARISON_SHARD_MISSING",
    });
  }

  const actualSha = crypto.createHash("sha256").update(rawBytes).digest("hex");
  if (rawBytes.length !== entry.bytes || actualSha !== entry.sha256) {
    throw new PublicReadError({
      kind: "transient",
      status: 503,
      errorCode: "CAREER_COMPARISON_SHARD_CORRUPT",
    });
  }

  let spec: ModularComparisonSpec;
  try {
    spec = JSON.parse(rawBytes.toString("utf8")) as ModularComparisonSpec;
  } catch {
    throw new PublicReadError({
      kind: "transient",
      status: 503,
      errorCode: "CAREER_COMPARISON_SHARD_CORRUPT",
    });
  }

  if (!spec || spec.pairId !== pairId || spec.locale !== locale) {
    throw new PublicReadError({
      kind: "contract",
      status: 503,
      errorCode: "CAREER_COMPARISON_SHARD_IDENTITY_MISMATCH",
    });
  }

  // Filter verified_locales against active withdrawal/disable lists so withdrawn locales never leak into hreflang.
  const allCandidateLocales = (["zh", "en", "zh-TW"] as const).filter(
    (loc) =>
      Object.prototype.hasOwnProperty.call(session.manifest.entries, `${loc}/${pairId}`) &&
      !isEntryBlocked(session.withdrawn, loc, pairId) &&
      !isEntryBlocked(session.emergencyDisabled, loc, pairId),
  );

  const rawGovernance = {
    publish_status: entry.publish_status ?? "unknown",
    ai_link_eligible: entry.ai_link_eligible ?? false,
    verified_locales: Array.isArray(entry.verified_locales)
      ? entry.verified_locales.filter((loc) => allCandidateLocales.includes(loc as FixedComparisonLocale))
      : allCandidateLocales,
    qualification_binding: entry.qualification_binding,
  };

  const governance = normalizeCareerPublicGovernance(rawGovernance, {
    entityId: pairId,
    locale,
    contentVersion: `career.comparison.pack.v1@${session.releaseVersion}`,
    contentFingerprint: actualSha,
  });

  const verifiedLocales = allCandidateLocales.filter((loc) =>
    governance.verifiedLocales.length === 0 ? true : governance.verifiedLocales.includes(loc),
  );

  return {
    status: "ok",
    spec,
    verifiedLocales,
    governance,
    releaseVersion: session.releaseVersion,
    market: entry.market,
    shardSha256: actualSha,
  };
}

export const CareerComparisonRepository = {
  openSession: openComparisonReadSession,
  readShard: readComparisonShard,
  clearCache: clearComparisonRepositoryCache,
  resolvePackDir: resolveComparisonPackDir,
};
