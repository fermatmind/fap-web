import { createReadStream, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { Children, isValidElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { CareerDossierFitCenter } from '@/components/career/display/CareerDossierFitCenter';
import { CareerDossierOutlookTransitions } from '@/components/career/display/CareerDossierDecisionJourney';
import { buildCareerDisplayCtaHref } from '@/lib/career/displaySurface';
import { CareerDossierProfile } from '@/components/career/display/CareerDossierProfile';
import { CareerDossierChinaSalary } from '@/components/career/display/CareerDossierSalaryReference';
import { CareerDisplaySurface } from '@/components/career/display/CareerDisplaySurface';
import { normalizeCareerPage } from '@/lib/career/careerPage';
import { buildCareerPageDisplaySurface } from '@/lib/career/pageDisplay';
import { publishedCareerPage } from '@/tests/fixtures/career-page/publishedCareerPage';

const { fetchBundle, fetchTargets } = vi.hoisted(() => ({ fetchBundle: vi.fn(), fetchTargets: vi.fn() }));
vi.mock('@/lib/career/api/fetchCareerLinkTargets', () => ({ fetchCareerLinkTargets: fetchTargets }));
const canonicalPaths = [...readFileSync('tests/contracts/fixtures/seo/public-sitemap-snapshot.xml', 'utf8').matchAll(/<loc>https:\/\/fermatmind\.com(\/(?:en|zh)\/career\/jobs\/[^<]+)<\/loc>/g)].map(match => match[1]);
fetchTargets.mockResolvedValue(canonicalPaths);
vi.mock('@/lib/career/api/fetchCareerJobBundle', () => ({ fetchCareerJobBundle: fetchBundle }));
vi.mock('@/hooks/useAnalytics', () => ({ AnalyticsPageViewTracker: () => null }));
vi.mock('next/navigation', () => ({
  notFound: () => { throw new Error('not-found'); },
  permanentRedirect: (href: string) => { throw new Error(`redirect:${href}`); },
  usePathname: () => '/en/career',
}));
import CareerJobDetailPage from '@/app/(localized)/[locale]/career/jobs/[slug]/page';

type RawPage = Awaited<ReturnType<typeof publishedCareerPage>>;
// The file reader's current envelope fields, bound to the real projected page.
// Business/score fields are omitted, never synthesized as product truth.
function bundle(page: RawPage) {
  const locale = page.locale === 'zh-CN' ? 'zh' : 'en';
  const slug = page.subject.canonical_slug;
  const path = `/${locale}/career/jobs/${slug}`;
  return {
    bundle_kind: 'career_job_detail', bundle_version: 'career.detail.page.v1',
    identity: { canonical_slug: slug },
    titles: { [locale === 'zh' ? 'canonical_zh' : 'canonical_en']: page.subject.name },
    locale_policy: { requested_locale: page.locale, available_locales: ['en', 'zh-CN'] },
    seo_contract: { canonical_path: path, canonical_target: path,
      metadata_fingerprint: page.source_content_sha256, robots_policy: 'index,follow',
      index_state: 'indexable', index_eligible: true,
      reason_codes: ['runtime_publish_projection', 'release_gate_pass'] },
    career_page: page,
  };
}
function sharedSurface(node: ReactNode): ReactNode {
  let result: ReactNode = null;
  Children.forEach(node, child => {
    if (!isValidElement<{children?: ReactNode}>(child)) return;
    if (child.type === CareerDisplaySurface) result = child;
    else result ??= sharedSurface(child.props.children);
  });
  return result;
}
async function route(page: RawPage) {
  fetchBundle.mockResolvedValue(bundle(page));
  const node = await CareerJobDetailPage({params: Promise.resolve({
    locale: page.locale === 'zh-CN' ? 'zh' : 'en', slug: page.subject.canonical_slug,
  })});
  const surface = sharedSurface(node);
  expect(surface, `${page.locale}:${page.subject.canonical_slug}`).not.toBeNull();
  return surface;
}
const slugs = ['accountants-and-auditors', 'actuaries', 'registered-nurses', 'electrical-and-electronics-engineering-technicians', 'passenger-attendants', 'receptionists'];
const samples = await Promise.all(slugs.flatMap(slug => (['zh', 'en'] as const).map(locale => publishedCareerPage(locale, slug))));
const compactProfileSamples = await Promise.all(['actors', 'medical-equipment-repairers'].flatMap(slug =>
  (['zh', 'en'] as const).map(locale => publishedCareerPage(locale, slug))));
const optionalProfileSamples = await Promise.all(['coroners', 'judges-magistrate-judges-and-magistrates'].flatMap(slug =>
  (['zh', 'en'] as const).map(locale => publishedCareerPage(locale, slug))));

function readerRoot(node: ReactNode) {
  const root = document.createElement('div');
  root.innerHTML = renderToStaticMarkup(node);
  root.querySelectorAll('script,style,[hidden],[aria-hidden="true"],.hidden,.sr-only').forEach(item => item.remove());
  return root;
}

function expectResponsibilityCopy(root: Element, values: string[], pageKey: string) {
  const rows = root.querySelectorAll('[data-career-api-list="responsibilities_block"] > li');
  expect(rows.length, pageKey).toBe(values.length);
  values.forEach((value, index) => {
    const parts = value.split(/｜| \| /u).map(part => part.trim());
    for (const part of parts) expect(rows[index].textContent, `${pageKey}:${index}`).toContain(part);
  });
}

function expectOptionalProfileCopy(root: Element, raw: RawPage) {
  const value = raw.display.components.career_ai_description_block;
  const nodes = root.querySelectorAll('[data-testid="career-ai-description-block"]');
  expect(nodes.length).toBe(value ? 1 : 0);
  if (!value) return;
  const node = nodes[0];
  expect(node.closest('[data-career-v3-block-copy-key="career.block.profile"], [data-career-visual-group="profile"]')).not.toBeNull();
  expect(node.querySelector('[data-career-api-field="career_ai_description_block.heading"]')?.textContent).toBe(value.heading);
  value.body.forEach((paragraph: string, index: number) => {
    expect(node.querySelector(`[data-career-api-field="career_ai_description_block.body[${index}]"]`)?.textContent).toBe(paragraph);
  });
}

function expectIndustryNotes(root: Element, value: RawPage['display']['components']['career_snapshot_primary_locale']) {
  const rows = root.querySelectorAll('[data-career-api-list="career_snapshot_primary_locale.salary.china_industry_table"] > article');
  value.salary.china_industry_table.forEach((row: Record<string, string>, index: number) => {
    const note = rows[index].querySelector(`[data-career-api-field="career_snapshot_primary_locale.salary.china_industry_table[${index}].备注"]`);
    expect(note?.textContent ?? '').toBe(row['备注'] ?? '');
    expect(rows[index].textContent).toContain(row['行业']);
    expect(rows[index].textContent).toContain(row['需求']);
  });
}

describe('Current shared UI through the actual detail route', () => {
  it.each(samples)('renders $locale/$subject.canonical_slug with the existing rich UI and reader-visible content', async raw => {
    const root = readerRoot(await route(raw));
    expect(root.querySelector('[data-career-production-template="career-production-v1"]')).not.toBeNull();
    for (const part of ['profile', 'direction-comparison', 'ai-impact', 'us-salary', 'fit-center', 'work-risk', 'progression', 'outlook-transitions']) {
      expect(root.querySelector(`[data-testid="career-dossier-${part}"]`), part).not.toBeNull();
    }
    const c = raw.display.components;
    expectOptionalProfileCopy(root, raw);
    const chinaSalary = root.querySelector('[data-testid="career-dossier-china-salary"]');
    if (raw.display.component_order.includes('career_snapshot_primary_locale') && c.career_snapshot_primary_locale.availability !== 'unavailable') {
      expect(chinaSalary).not.toBeNull();
      expectIndustryNotes(root, c.career_snapshot_primary_locale);
      c.career_snapshot_primary_locale.salary.bls_table.forEach((row: Record<string,string>, index: number) => {
        const indicator = chinaSalary!.querySelector(`[data-career-api-field="career_snapshot_primary_locale.salary.bls_table[${index}].指标"]`);
        expect(indicator?.textContent).toBe(row['指标']);
        expect(indicator?.parentElement?.textContent).toContain(row['数值']);
        expect(indicator?.parentElement?.textContent).toContain(row['说明']);
      });
    } else {
      expect(chinaSalary).toBeNull();
    }
    expect(root.querySelector('[data-career-api-field="fermat_decision_card.summary"]')?.textContent).toBe(c.fermat_decision_card.summary);
    const profile = root.querySelector('[data-testid="career-dossier-profile"]')!;
    const system = c.career_quick_answers_block.items.find((item: {key:string}) => item.key === 'qa3');
    expect(profile.querySelector('h3')?.textContent).toBe(system.question);
    const foundation = system.table.rows[2];
    if (foundation.secondary_value) expect(profile.querySelector('[data-career-api-field$="rows[2].secondary_value"]')?.textContent).toBe(foundation.secondary_value);
    const bodyCta = root.querySelector('[data-fit-assessment="riasec"] a')!;
    const bodyHref = new URL(bodyCta.getAttribute('href')!, 'https://fermatmind.com');
    expect(bodyHref.search).toBe('');
    const wage = root.querySelector('[data-career-api-table$=".wages"]')!;
    expect(wage.querySelectorAll('tbody tr')).toHaveLength(c.career_snapshot_secondary_locale.wage_tiers.length);
    for (const tier of c.career_snapshot_secondary_locale.wage_tiers) expect(wage.textContent).toContain(tier.value);
    c.career_snapshot_secondary_locale.bls_table.forEach((row: Record<string,string>, index: number) => {
      const note = root.querySelector(`[data-career-api-field="career_snapshot_secondary_locale.bls_table[${index}].说明"]`);
      expect(note, String(index)).not.toBeNull();
      expect(note!.textContent?.length).toBeGreaterThan(0);
    });
    for (const row of c.work_context_block.split('\n')) {
      const parts = row.split(/｜| \| /u);
      expect(root.textContent).toContain(parts.slice(1).join(parts.length > 1 ? ' | ' : '') || row);
    }
    expectResponsibilityCopy(profile, c.responsibilities_block, `${raw.locale}:${raw.subject.canonical_slug}`);
    for (const row of c.onet_structured_fields_block.rows) expect(root.textContent).toContain(row.value);
    for (const source of normalizeCareerPage(raw, raw.locale === 'zh-CN' ? 'zh' : 'en', raw.subject.canonical_slug)!.content.sources) {
      expect([...root.querySelectorAll('[data-testid="source-list"] details')].some(item => item.textContent?.includes(source.name) || (source.scope !== null && item.textContent?.includes(source.scope)))).toBe(true);
    }
    for (const link of root.querySelectorAll('[data-testid="career-dossier-toc"] a')) {
      expect(root.querySelector(link.getAttribute('href')!)).not.toBeNull();
    }
    expect(root.querySelector('#career-content-navigation')).toBeNull();
    for (const item of c.faq_block.items) {
      expect(root.textContent).toContain(item.question);
      expect(root.textContent).toContain(item.answer);
    }
  });

  it.each([1, 2])('renders a %i-row profile exactly once when legacy body items are missing', async count => {
    const raw = structuredClone(samples[0]);
    const c = raw.display.components;
    const system = c.career_quick_answers_block.items.find((item: {key:string}) => item.key === 'qa3');
    system.table.rows = system.table.rows.slice(0, count);
    const profile = raw.content.blocks.find((block: {id:string}) => block.id === 'profile');
    profile.items = profile.items.filter((item: {copy_key:string}) =>
      !['career.item.career-quick-answers-block', 'career.item.work-context-block'].includes(item.copy_key));
    const root = readerRoot(await route(raw));
    expect(root.querySelectorAll('[data-career-quick-answer-key]')).toHaveLength(3);
    expect(root.querySelectorAll('[data-career-quick-answer-key="qa3"] tbody tr')).toHaveLength(count);
    expect(root.querySelectorAll('[data-career-component-id="work_context_block"]')).toHaveLength(1);
    expect(root.textContent).toContain(c.work_context_block);
    expect(root.textContent).toContain(system.table.rows[count - 1].value);
  });

  it.each(compactProfileSamples)('keeps published profile content visible for $locale/$subject.canonical_slug', async raw => {
    const root = readerRoot(await route(raw));
    const profile = root.querySelector('[data-career-v3-block-copy-key="career.block.profile"], [data-career-visual-group="profile"]');
    expect(profile).not.toBeNull();

    const components = raw.display.components;
    expect(profile!.textContent).toContain(components.definition_block);
    for (const responsibility of components.responsibilities_block) {
      for (const part of responsibility.split(/｜| \| /u).map((value: string) => value.trim()).filter(Boolean)) {
        expect(profile!.textContent).toContain(part);
      }
    }
    for (const answer of components.career_quick_answers_block.items) {
      expect(profile!.textContent).toContain(answer.question);
      for (const row of answer.table.rows) {
        expect(profile!.textContent).toContain(row.value);
      }
    }
  });

  it.each(optionalProfileSamples)('preserves optional profile explanation and row notes for $locale/$subject.canonical_slug', async raw => {
    const root = readerRoot(await route(raw));
    expectOptionalProfileCopy(root, raw);
    expectIndustryNotes(root, raw.display.components.career_snapshot_primary_locale);
  });

  it('does not create an empty module for an omitted profile explanation', async () => {
    const raw = structuredClone(optionalProfileSamples[1]);
    raw.display.component_order = raw.display.component_order.filter((id: string) => id !== 'career_ai_description_block');
    delete raw.display.components.career_ai_description_block;
    const root = readerRoot(await route(raw));
    expect(root.querySelector('#career-component-career_ai_description_block')).toBeNull();
    expect(root.querySelector('[data-testid="career-ai-description-block"]')).toBeNull();
  });

  it('retains fail-closed behavior for an unsupported explanation variant', async () => {
    const raw = structuredClone(optionalProfileSamples[1]);
    raw.display.components.career_ai_description_block = {availability:'unavailable', reason_code:'source_locale_unavailable'};
    await expect(route(raw)).rejects.toThrow('CAREER_PAGE_DISPLAY_INVALID:career_ai_description_block');
  });

  it('preserves invalid related-card copy while removing navigation; inventory failure only disables related targets', async () => {
    const raw = structuredClone(samples[1]);
    const directions = raw.display.components.personality_fit_block.directions;
    const direction = directions.find((item: {target:unknown}) => item.target);
    direction.target.slug = 'not-a-current-career';
    direction.target.href = '/en/career/jobs/not-a-current-career';
    const transition = raw.display.components.market_signal_card.transitions[0];
    transition.target_slug = 'not-a-current-career';
    transition.target_href = '/en/career/jobs/not-a-current-career';
    for (const inventory of [canonicalPaths, null]) {
      fetchTargets.mockResolvedValueOnce(inventory);
      const root = readerRoot(await route(raw));
      expect(root.querySelector('a[href="/en/career/jobs/not-a-current-career"]')).toBeNull();
      const card = root.querySelector('[data-career-transition-target="not-a-current-career"]')!;
      expect(card.tagName).toBe('ARTICLE');
      for (const text of [transition.target_title, transition.shared_capabilities, transition.capability_gaps, transition.transition_distance]) expect(card.textContent).toContain(text);
      expect(card.textContent).toContain('Career profile unavailable');
      expect(root.textContent).toContain(direction.target.title);
      expect(root.querySelector('[data-fit-assessment="riasec"] a')).not.toBeNull();
    }
  });

  it('uses existing positions instead of translated wage labels, retaining all original indices', () => {
    const raw = structuredClone(samples[1]);
    raw.display.components.career_snapshot_secondary_locale.bls_table.forEach((row: Record<string,string>, index: number) => { row['指标'] = `Localized metric ${index}`; });
    const page = normalizeCareerPage(raw, 'en', raw.subject.canonical_slug)!;
    expect(() => buildCareerPageDisplaySurface(page, {slug:raw.subject.canonical_slug}, '/en/tests/holland-career-interest-test-riasec')).not.toThrow();
    raw.display.components.career_snapshot_secondary_locale.bls_table.pop();
    expect(() => buildCareerPageDisplaySurface(normalizeCareerPage(raw, 'en', raw.subject.canonical_slug)!, {slug:raw.subject.canonical_slug}, '/en/tests/holland-career-interest-test-riasec')).toThrow('CAREER_PAGE_DISPLAY_INVALID');
  });

  it('accepts an omitted module and legal unavailable marker without inventing CTA or rich requirements', async () => {
    const raw = structuredClone(samples[1]);
    raw.display.component_order = ['definition_block', 'career_quick_answers_block'];
    raw.display.components = {definition_block: raw.display.components.definition_block,
      career_quick_answers_block: {availability:'unavailable', reason_code:'source_locale_unavailable'}};
    const root = readerRoot(await route(raw));
    expect(root.textContent).toContain(raw.display.components.definition_block);
    expect(root.querySelector('[data-testid="career-production-assessment-rail"]')).toBeNull();
    expect(root.querySelector('[data-testid="career-dossier-us-salary"]')).toBeNull();
  });

  it.each(['https://evil.example/source', 'javascript:alert(1)', 'https://user:pass@www.bls.gov/ooh/'])('rejects unsafe mixed-field URL %s', async href => {
    const raw = structuredClone(samples[1]);
    raw.display.components.ai_impact_table.questions[0]['链接'] = href;
    await expect(route(raw)).rejects.toThrow('CAREER_PAGE_DISPLAY_INVALID');
  });
  it('preserves editorial link-field prose as visible non-clickable text', async () => {
    const raw = structuredClone(samples[1]);
    const note = 'Editorial suggestion, with no external links or adoption-effect evidence';
    raw.display.components.ai_impact_table.questions[0]['链接'] = note;
    const root = readerRoot(await route(raw));
    expect(root.textContent).toContain(note);
    expect([...root.querySelectorAll('a')].some(link => link.getAttribute('href') === note)).toBe(false);
  });
  it('keeps API absence and failure distinct without fallback content', async () => {
    fetchBundle.mockResolvedValue(null);
    await expect(CareerJobDetailPage({params:Promise.resolve({locale:'en',slug:'actors'})})).rejects.toThrow('not-found');
    fetchBundle.mockRejectedValue(new Error('upstream timeout'));
    await expect(CareerJobDetailPage({params:Promise.resolve({locale:'en',slug:'actors'})})).rejects.toThrow('upstream timeout');
  });
  it.each(['locale', 'hash', 'identity', 'version', 'duplicate', 'unknown', 'malformed'])('fails closed for %s instead of choosing another template', async failure => {
    const raw = structuredClone(samples[1]);
    if (failure === 'locale') raw.content.locale = 'zh-CN';
    if (failure === 'hash') raw.content.source_content_sha256 = '0'.repeat(64);
    if (failure === 'identity') raw.content.subject.canonical_slug = 'actors';
    if (failure === 'version') raw.contract_version = 'unsupported';
    if (failure === 'duplicate') raw.display.component_order.push(raw.display.component_order[0]);
    if (failure === 'unknown') { raw.display.component_order.push('unknown'); raw.display.components.unknown = 'x'; }
    if (failure === 'malformed') raw.display.components.ai_impact_table.answer = '';
    await expect(route(raw)).rejects.toThrow();
  });
});

it.skipIf(!process.env.CAREER_SHARED_UI_CORPUS)('selects the same actual route renderer for all 2092 real Current projections', async () => {
  const seen = new Set<string>();
  const locales = new Map<string, number>();
  const pairs = new Map<string, Set<string>>();
  for await (const line of createInterface({ input: createReadStream(process.env.CAREER_SHARED_UI_CORPUS!), crlfDelay: Infinity })) {
    const raw = JSON.parse(line);
    const key = `${raw.locale}:${raw.subject.canonical_slug}`;
    expect(seen.has(key), key).toBe(false);
    seen.add(key);
    const pair = pairs.get(raw.subject.canonical_slug) ?? new Set<string>();
    pair.add(raw.locale);
    pairs.set(raw.subject.canonical_slug, pair);
    locales.set(raw.locale, (locales.get(raw.locale) ?? 0) + 1);
    const routed = await route(raw).catch(error => { throw new Error(`${key}: ${error.message}`); });
    const c = raw.display.components;
    const html = renderToStaticMarkup(routed);
    if (c.career_ai_description_block) expectOptionalProfileCopy(readerRoot(routed), raw);
    const locale = raw.locale === 'en' ? 'en' : 'zh';
    const answers = c.career_quick_answers_block.items;
    const system = answers.find((item: {key:string}) => item.key === 'qa3');
    expect(system.table.rows.length, key).toBeGreaterThan(0);
    if (system.table.rows.length < 3) {
      const start = html.indexOf('data-career-api-component="career_quick_answers_block"');
      expect(start, key).toBeGreaterThan(0);
      const root = document.createElement('div');
      root.innerHTML = html.slice(html.indexOf('>', start) + 1, html.indexOf('</section>', start));
      expect(html.split('data-career-quick-answer-key=').length - 1, key).toBe(3);
      for (const item of answers) {
        const article = root.querySelector(`[data-career-quick-answer-key="${item.key}"]`);
        expect(article?.querySelector('h3')?.textContent, key).toBe(item.question);
        expect(article?.querySelector('p')?.textContent, key).toBe(item.answer);
        for (const row of item.table.rows) expect(article?.textContent, key).toContain(row.value);
      }
      for (const value of c.responsibilities_block) {
        expect(html.includes(renderToStaticMarkup(<span>{value}</span>).slice(6, -7)), key).toBe(true);
      }
    } else {
      const profile = readerRoot(<CareerDossierProfile definition={c.definition_block} responsibilities={c.responsibilities_block} workContext={c.work_context_block} quickAnswers={c.career_quick_answers_block} professionalBasis={c.onet_structured_fields_block} locale={locale} />);
      expect(profile.querySelector('h3')?.textContent, key).toBe(system.question);
      const secondary = system.table.rows[2].secondary_value;
      if (secondary) expect(profile.querySelector('[data-career-api-field$="rows[2].secondary_value"]')?.textContent, key).toBe(secondary);
      expectResponsibilityCopy(profile, c.responsibilities_block, key);
    }
    if (!c.career_snapshot_primary_locale) {
      expect(raw.locale, key).toBe('en');
      expect(raw.hero.metrics, key).toContainEqual(expect.objectContaining({key:'china_pay', availability:'missing'}));
      expect(raw.content.blocks, key).toContainEqual(expect.objectContaining({id:'china-salary', availability:'missing', items:[]}));
      expect(c.career_snapshot_secondary_locale, key).toBeDefined();
      expect(html.includes('data-testid="career-published-career_snapshot_secondary_locale"'), key).toBe(true);
    } else {
      const salary = readerRoot(<CareerDossierChinaSalary value={c.career_snapshot_primary_locale} locale={locale} />);
      expectIndustryNotes(salary, c.career_snapshot_primary_locale);
      c.career_snapshot_primary_locale.salary.bls_table.forEach((row: Record<string,string>, index: number) => {
        const indicator = salary.querySelector(`[data-career-api-field="career_snapshot_primary_locale.salary.bls_table[${index}].指标"]`);
        expect(indicator?.textContent, key).toBe(row['指标']);
        expect(indicator?.parentElement?.textContent, key).toContain(row['数值']);
        expect(indicator?.parentElement?.textContent, key).toContain(row['说明']);
      });
    }

    const links = readerRoot(<>
      <CareerDossierFitCenter value={c.personality_fit_block} riasec={c.riasec_fit_block} locale={locale} sectionLabel="Fit" sectionLabelId="fit-label" careerLinkPaths={canonicalPaths} primaryCtaHref={buildCareerDisplayCtaHref({locale,subjectSlug:raw.subject.canonical_slug,landingPath:`/${locale}/career/jobs/${raw.subject.canonical_slug}`})} />
      <CareerDossierOutlookTransitions value={c.market_signal_card} locale={locale} sectionLabel="Outlook" sectionLabelId="outlook-label" careerLinkPaths={canonicalPaths} />
    </>);
    for (const link of links.querySelectorAll('a[href*="/career/jobs/"]')) expect(canonicalPaths, key).toContain(link.getAttribute('href'));
    expect(links.querySelectorAll('[data-career-transition-target]').length, key).toBe(c.market_signal_card.transitions.length);
    for (const [index, item] of c.market_signal_card.transitions.entries()) {
      const card = links.querySelectorAll('[data-career-api-list="market_signal_card.transitions"] > *')[index];
      expect(card.tagName, key).toBe(canonicalPaths.includes(item.target_href) ? 'A' : 'ARTICLE');
      for (const field of ['target_title','transition_distance','shared_capabilities','capability_gaps']) expect(card.textContent, key).toContain(item[field]);
    }
    for (const assessment of c.personality_fit_block.assessments) {
      const anchor = links.querySelector(`[data-fit-assessment="${assessment.id}"] a`)!;
      const href = new URL(anchor.getAttribute('href')!, 'https://fermatmind.com');
      if (!/英文|英语|中文|English|Chinese|\((?:EN|ZH)\)/iu.test(assessment.cta_label)) expect(href.pathname.startsWith(`/${locale}/tests/`), key).toBe(true);
    }
    fetchBundle.mockClear();
  }
  expect(seen.size).toBe(2092);
  expect(pairs.size).toBe(1046);
  for (const pair of pairs.values()) expect(pair).toEqual(new Set(["en", "zh-CN"]));
  expect(locales).toEqual(new Map([['en',1046], ['zh-CN',1046]]));
  console.info('actual_Current_route_coverage', {input:seen.size, en:locales.get('en'), zh:locales.get('zh-CN'), shared:seen.size, skipped:0});
}, 300000);
