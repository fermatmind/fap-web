import { normalizeCareerPublicGovernance } from './publicGovernance';
import { careerContentV3FaqItems, careerContentV3SourceLocale, normalizeCareerContentV3, type CareerContentV3, type CareerContentV3Fact } from './contentV3';
import { PublicReadError } from '@/lib/public-content/readError';
import type { DisplayLocale } from '@/lib/i18n/locales';

export const CAREER_PAGE_CONTRACT = 'career.detail.page.v1';
export const CAREER_PAGE_LIGHTWEIGHT_CONTRACT = 'career.detail.page.v2';
export function isCareerPageContractVersion(version: unknown): version is typeof CAREER_PAGE_CONTRACT | typeof CAREER_PAGE_LIGHTWEIGHT_CONTRACT {
  return version === CAREER_PAGE_CONTRACT || version === CAREER_PAGE_LIGHTWEIGHT_CONTRACT;
}
export const CAREER_PAGE_SECTIONS = ['quick-decision', 'profile', 'direction-comparison', 'ai-impact', 'china-salary', 'us-salary', 'fit', 'risk', 'path', 'market-signals', 'sources'] as const;
export type CareerPageMetric = { key: string; label: string; availability: 'available' | 'missing'; fact: CareerContentV3Fact | null };
export type CareerPage = {
  contractVersion?: typeof CAREER_PAGE_CONTRACT | typeof CAREER_PAGE_LIGHTWEIGHT_CONTRACT;
  content: CareerContentV3;
  displayLocale?: 'zh-TW';
  display?: unknown;
  hero: { badges: string[]; metrics: CareerPageMetric[]; ai: CareerPageMetric };
  seo: { title: string | null; description: string | null };
};
const record = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const text = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;

export function normalizeCareerPage(value: unknown, locale: DisplayLocale, slug: string): CareerPage | null {
  if (!record(value) || !isCareerPageContractVersion(value.contract_version) || !record(value.content) || !record(value.hero) || !record(value.seo)) return null;
  const allowProjectedStubs = value.contract_version === CAREER_PAGE_LIGHTWEIGHT_CONTRACT && record(value.display);
  const content = normalizeCareerContentV3(value.content, locale, true, allowProjectedStubs);
  if (!content || content.subject.canonicalSlug !== slug || value.locale !== careerContentV3SourceLocale(locale) ||
      value.source_content_sha256 !== content.sourceContentSha256 || !record(value.subject) ||
      value.subject.canonical_slug !== slug || value.subject.name !== content.subject.name) return null;
  // Reject malformed available blocks instead of silently dropping reader content.
  if (!(value.content.blocks as Record<string, unknown>[]).every((block, index) => block.availability === 'missing' || content.blocks[index]?.renderable)) return null;
  const metric = (raw: unknown, key: string): CareerPageMetric | null => {
    if (!record(raw) || raw.key !== key || !text(raw.label)) return null;
    if (raw.availability === 'missing' && raw.fact_ref === null && raw.fact === null) return { key, label: raw.label, availability: 'missing', fact: null };
    if (raw.availability !== 'available' || !text(raw.fact_ref) || !record(raw.fact)) return null;
    const fact = content.facts.find(f => f.factId === raw.fact_ref);
    if (!fact || raw.fact.fact_id !== fact.factId || raw.fact.display_value !== fact.displayValue || raw.fact.measure !== fact.measure || raw.fact.period !== fact.period) return null;
    return { key, label: raw.label, availability: 'available', fact };
  };
  if (!Array.isArray(value.hero.badges) || !value.hero.badges.every(text) || !Array.isArray(value.hero.metrics) || value.hero.metrics.length !== 5) return null;
  const keys = ['us_pay', 'us_growth', 'us_employment', 'us_openings', 'china_pay'];
  const metrics = value.hero.metrics.map((m, i) => metric(m, keys[i]));
  const ai = metric(value.hero.ai, 'ai');
  if (metrics.some(m => m === null) || !ai) return null;
  const seo: CareerPage['seo'] = {title: null, description: null};
  for (const key of ['title', 'description'] as const) {
    const field = value.seo[key];
    if (!record(field)) return null;
    if (field.availability === 'available' && text(field.text)) seo[key] = field.text;
    else if (field.availability !== 'missing' || field.text !== null) return null;
  }
  return {contractVersion: value.contract_version, content, ...(locale === 'zh-TW' ? {displayLocale: locale} : {}), ...(value.display === undefined ? {} : {display:value.display}), hero: {badges: value.hero.badges as string[], metrics: metrics as CareerPageMetric[], ai}, seo};
}

export function careerPageFaq(page: CareerPage): Array<{question: string; answer: string}> {
  return careerContentV3FaqItems(page.content).map(({question, answer}) => ({question, answer}));
}

/** Called only after identity/hash and primitive validation; unavailable payloads are not empty pages. */
export function careerPageHasPublicBody(page: CareerPage): boolean {
  return page.content.contentState === 'enhanced' && page.content.blocks.some(block =>
    block.availability === 'available' && block.items.some(item =>
      item.availability === 'available' && item.type !== 'links' && item.type !== 'sources',
    ),
  );
}

/** Current file body and publication metadata must identify one page version. */
export function validateCareerPageAuthority(raw: Record<string, unknown>, page: CareerPage, locale: DisplayLocale, slug: string): void {
  const seo = raw.seo_contract;
  const canonical = `/${locale}/career/jobs/${slug}`;
  if (!record(raw.identity) || raw.identity.canonical_slug !== slug ||
      !record(raw.locale_policy) || raw.locale_policy.requested_locale !== careerContentV3SourceLocale(locale) ||
      !record(seo) || seo.metadata_fingerprint !== page.content.sourceContentSha256 ||
      seo.canonical_path !== canonical || seo.canonical_target !== canonical ||
      typeof seo.index_eligible !== 'boolean' || !text(seo.index_state) || !Array.isArray(seo.reason_codes) ||
      !seo.reason_codes.every(text) || !['index,follow', 'noindex,follow'].includes(String(seo.robots_policy)) ||
      (seo.robots_policy === 'index,follow') !== (seo.index_eligible === true) ||
      ['index', 'indexable', 'indexed'].includes(String(seo.index_state)) !== seo.index_eligible) {
    throw new PublicReadError({kind: 'contract', errorCode: 'CAREER_PAGE_AUTHORITY_INVALID'});
  }
}

/** Bind the decision to the validated projection, never to the version claimed by the grant. */
export function careerDetailGovernance(raw: Record<string, unknown>, page: CareerPage) {
  const locale = page.displayLocale ?? page.content.locale;
  const governance = normalizeCareerPublicGovernance(raw, {
    entityId: page.content.subject.canonicalSlug,
    locale,
    contentVersion: page.contractVersion,
    contentFingerprint: page.content.sourceContentSha256,
  });
  const aiLinkEligible = governance.aiLinkEligible && raw.publish_status === 'published' &&
    raw.bundle_version === page.contractVersion &&
    record(raw.seo_contract) && raw.seo_contract.index_eligible === true &&
    Array.isArray(raw.verified_locales) && raw.verified_locales.every(text) &&
    governance.verifiedLocales.includes(locale) && careerPageHasPublicBody(page);
  return {...governance, aiLinkEligible};
}
