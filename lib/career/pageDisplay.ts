import readingNotes from './jobReadingNotes.json';
import type { CareerPage } from '@/lib/career/careerPage';
import { careerContentV3FaqItems } from '@/lib/career/contentV3';
import { buildCareerDossierRenderPlan } from '@/lib/career/dossierRenderPlan';
import { normalizeCareerPublishedComponents, type CareerPublishedValue } from '@/lib/career/publishedComponentContract';
import { CAREER_DISPLAY_RIASEC_TEST_SLUG, buildCareerDisplayCtaAttribution, type CareerDisplayComponentId, type CareerDisplaySurfaceViewModel } from '@/lib/career/displaySurface';
import { CAREER_PRESENTATION_V2_VERSION, CAREER_PRESENTATION_V2_DESIGN_AUTHORITY, CAREER_PRESENTATION_V2_TEMPLATE_ID } from '@/lib/career/presentationV2';
import { supportsCareerDossierChinaSalary, supportsCareerDossierUsSalary } from '@/components/career/display/CareerDossierSalaryReference';
import { supportsCareerDossierFitCenter } from '@/components/career/display/CareerDossierFitCenter';
import { supportsCareerDossierAiImpact } from '@/components/career/display/CareerDossierAiImpact';
import { supportsCareerDossierDirectionComparison } from '@/components/career/display/CareerDossierDirectionComparison';
import { supportsCareerWorkRisk, supportsCareerProgression, supportsCareerOutlookTransitions } from '@/components/career/display/CareerDossierDecisionJourney';


const record = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
function fail(id: string): never { throw new Error(`CAREER_PAGE_DISPLAY_INVALID:${id}`); }
export function careerDisplayIdentity(slug: string, ontology: unknown) {
  const crosswalks = record(ontology) && Array.isArray(ontology.crosswalks) ? ontology.crosswalks : [];
  const code = (system: string, pattern: RegExp) => {
    const matches = [...new Set(crosswalks.filter(row => record(row) && row.source_system === system && ['exact','direct_match'].includes(String(row.mapping_type))).map(row => record(row) ? row.source_code : null))];
    if (matches.length === 0) return undefined;
    if (matches.length !== 1 || typeof matches[0] !== 'string' || !pattern.test(matches[0])) return fail(`identity.${system}`);
    return matches[0];
  };
  return {slug, socCode:code('us_soc', /^\d{2}-\d{4}$/), onetCode:code('onet_soc_2019', /^\d{2}-\d{4}\.\d{2}$/)};
}
export function buildCareerPageDisplaySurface(page: CareerPage, identity: { slug: string; socCode?: string; onetCode?: string }, ctaHref: string, aiLinkEligible = false): CareerDisplaySurfaceViewModel {
  const {content, display} = page;
  const locale = content.locale;
  if (identity.slug !== content.subject.canonicalSlug || !record(display) || display.contract_version !== 'career.detail.display.v1' ||
    !record(display.components) || !Array.isArray(display.component_order) || !display.component_order.length ||
    display.component_order.some(id => typeof id !== 'string') || new Set(display.component_order).size !== display.component_order.length) fail('display');
  const components = display.components;
  let interfaceLabels: Record<string, string> | undefined;
  if (display.interface !== undefined) {
    if (!record(display.interface) || !Object.keys(display.interface).length ||
      Object.entries(display.interface).some(([key, value]) => !/^interface\.[a-z0-9_.]+$/.test(key) || typeof value !== 'string' || !value.trim())) fail('interface');
    interfaceLabels = display.interface as Record<string, string>;
  }
  const componentOrder = display.component_order as CareerDisplayComponentId[];
  if (Object.keys(components).length !== componentOrder.length) fail('components');
  const primary = components.primary_cta;
  const path = `/${page.displayLocale ?? locale}/career/jobs/${identity.slug}`;
  if (display.path !== path) fail('path');
  if (componentOrder.includes('primary_cta') && (!record(primary) || typeof primary.label !== 'string' || !primary.label.trim() || primary.href !== ctaHref.split('?')[0])) fail('cta');
  const label = record(primary) && typeof primary.label === 'string' ? primary.label : '';
  const faqItems = careerContentV3FaqItems(content);
  // Editorial questions follow the public source revision, never the transport version.
  const notes: Readonly<Record<string, {source: string; question: string; answer: string; lead?: string}>> = readingNotes;
  const note = notes[path];
  const current = note?.source === content.sourceContentSha256 ? note : undefined;
  if (current && componentOrder.includes('faq_block') && faqItems.length &&
      !faqItems.some(item => item.question === current.question)) {
    faqItems.push({question: current.question, answer: current.answer, factRefs: [], sourceRefs: []});
  }
  const lead = current?.lead ?? content.subject.summary;
  const publishedComponents = normalizeCareerPublishedComponents(components, componentOrder, true);
  if (!publishedComponents) fail('components');
  for (const id of componentOrder) if (publishedComponents[id] === undefined) fail(id);
  // Reuse the original renderer's shape checks. A mapped payload must not
  // silently fall through to its generic presentation when a rich block fails.
  const richReaders: Partial<Record<CareerDisplayComponentId, (value: CareerPublishedValue) => boolean>> = {
    career_snapshot_primary_locale: supportsCareerDossierChinaSalary,
    career_snapshot_secondary_locale: supportsCareerDossierUsSalary,
    personality_fit_block: supportsCareerDossierFitCenter,
    career_risk_cards: supportsCareerWorkRisk,
    career_path_block: supportsCareerProgression,
    market_signal_card: supportsCareerOutlookTransitions,
    ai_impact_table: supportsCareerDossierAiImpact,
    adjacent_career_comparison_table: supportsCareerDossierDirectionComparison,
  };
  for (const id of componentOrder) {
    const reader = richReaders[id];
    if (reader && !reader(publishedComponents[id]!)) fail(`original-components.${id}`);
  }
  let aiExposure: NonNullable<CareerDisplaySurfaceViewModel['presentationV2']>['hero']['aiExposure'] = null;
  if (page.hero.ai.availability === 'available') {
    const fact = page.hero.ai.fact;
    const percent = fact?.displayValue.match(/^(100|[1-9]?[0-9])%$/);
    const score = percent ?? fact?.displayValue.match(/^(10|[0-9])\/10$/);
    const source = content.sources.find(s => fact?.sourceRefs.includes(s.id));
    if (!fact || !score || !source) fail('hero.ai');
    aiExposure = {value:Number(score[1]),scale:percent ? 100 : 10,displayValue:fact.displayValue,label:page.hero.ai.label,note:fact.derivation,sourceLabel:source.publisher ?? source.name};
  }
  const missing = page.displayLocale === 'zh-TW' ? '暫無資料' : locale === 'zh' ? '暂无数据' : 'No data available';
  if (!record(display.section_titles) || content.blocks.some(block => typeof display.section_titles !== 'object' || !display.section_titles || typeof (display.section_titles as Record<string, unknown>)[block.id] !== 'string')) fail('section_titles');
  const sectionTitles = display.section_titles as Record<string,string>;
  const dossierRenderPlan = buildCareerDossierRenderPlan(content, null)!;
  if (dossierRenderPlan.source === 'content_v3') {
    // Navigation is rendered by the original breadcrumb, CTA and source footer.
    const directBlocks: Partial<Record<string, CareerDisplayComponentId[]>> = {
      'quick-decision': ['fermat_decision_card', 'fit_decision_checklist'],
      profile: ['definition_block', 'responsibilities_block', 'work_context_block', 'career_quick_answers_block', 'onet_structured_fields_block'],
      'china-salary': ['career_snapshot_primary_locale'],
    };
    dossierRenderPlan.blocks = dossierRenderPlan.blocks.flatMap(block => {
      const next = {...block, title: sectionTitles[block.id]};
      if (block.id === 'navigation') return [{...next, renderable: false, visibleInToc: false}];

      const direct = block.copyKey === `career.block.${block.id}` ? directBlocks[block.id] : undefined;
      if (direct?.every(id => {
        const value = publishedComponents[id];
        return componentOrder.includes(id) && value !== undefined &&
          (!record(value) || value.availability !== 'unavailable');
      })) {
        return [{...next, directComponentIds: direct, renderable: true, visibleInToc: true}];
      }

      return !block.declaredComponentIds.length || block.declaredComponentIds.some(id => componentOrder.includes(id)) ? [next] : [];
    });
  }
  return {
    surfaceVersion: 'display.surface.v1', assetType: 'career_job_public_display', assetRole: 'formal_pilot_master', status: 'ready_for_pilot', locale,
    subject: { canonicalSlug: identity.slug, path, title: content.subject.name, ...(identity.socCode ? {socCode:identity.socCode}:{}), ...(identity.onetCode ? {onetCode:identity.onetCode}:{}) },
    aiLinkEligible, componentOrder, publishedComponents, ...(interfaceLabels ? {interfaceLabels} : {}), sections: [], hero: {h1:content.subject.name, aiExposureLabel:page.hero.ai.label, quickAnswer:lead ?? '',primaryCta:{label,href:ctaHref}}, faqItems,
    sources: content.sources.map(s => ({key:s.id,label:s.name,url:s.url ?? undefined,usage:s.details})),
    relatedNextPages:null, boundaryNotice: [], reviewValidity:null,
    claimPermissions: { integrityState:'restricted',allowStrongClaim:false,allowAiStrategy:false,allowSalaryComparison:false,allowMarketSignal:false,allowLocalProxyWage:false,blockedClaims:[],warnings:[],evidenceBasis:{salary:'missing',aiExposure:'missing',marketSignal:'missing',crosswalk:'missing'} },
    presentationV1:null,presentationV1Available:false,
    presentationV2: {
      contractVersion:CAREER_PRESENTATION_V2_VERSION, designAuthority:CAREER_PRESENTATION_V2_DESIGN_AUTHORITY, templateId:CAREER_PRESENTATION_V2_TEMPLATE_ID,locale:locale==='zh'?'zh-CN':'en',groups:[],
      hero:{title:content.subject.name,lead,badges:page.hero.badges.map((text,i)=>({key:`badge-${i}`,text})),
        stats:page.hero.metrics.map(m=>({key:m.key,label:m.label,value:m.fact?.displayValue ?? missing,sourceLabel:m.fact ? content.sources.find(s=>m.fact!.sourceRefs.includes(s.id))?.publisher ?? null : null,...(m.fact ? {factRef:m.fact.factId}:{})})),
        aiExposure,cta:{label,href:ctaHref}},
    },
    contentV3:page.displayLocale === 'zh-TW' ? {...content, displayLocale: 'zh-TW'} : content,dossierRenderPlan,
    cta:{label,href:ctaHref,testSlug:CAREER_DISPLAY_RIASEC_TEST_SLUG,targetAction:'start_riasec_test',eventPayload:buildCareerDisplayCtaAttribution({locale,landingPath:path,subjectSlug:identity.slug})},
  };
}
