import jobStrings from "@/components/ai-suite/job45/copy.json";
import type { HomePageContent } from "@/lib/marketing/homepageContent";
import { CANONICAL_SITE_URL,isConfiguredStagingSiteUrl } from "@/lib/site";
import { assessmentPaths, assessmentRoute, isAddedLocale, type AddedLocale } from "./assessmentPaths";
import { resultAxes, validRelease, resolveAssessmentRelease, type AssessmentRelease } from "./assessmentRelease";
import { contentLocale, contentLocales, type ContentLocale } from "./locales";
import { publishedAssessmentLinks, resolvePublishedPage, type PageEdition } from "./publication";

type Link = { href: string; label: string };
export type ShellCopy = {
  _meta: { locale: AddedLocale | "fil" | "fil-PH" | "tl-PH" };
  dict: { cookie: { message: string; accept: string; decline: string }; header: { brand: string; home: string } };
  CookieBanner: { change: string };
  SiteHeader: { language: string; tests: Link[] };
  SiteFooter: { navigationLabel: string; testLinks: Link[] };
};
export type LandingCopy = {
  locale: AddedLocale; revision: string; title: string; description: string; h1: string;
  intro:string; subtitle:string; toc:string; sectionLabel:string; faqLabel:string; unavailable:string;
  trust:[string,string,string]; actions:Record<string,string>;
  sections: readonly { id:string; title: string; body: string }[];
  faq: readonly { question: string; answer: string }[];
};
export type EditionBundle = { result?:import("./freeProjection").ResultCopy } & (
  {kind:"scale";copy:import("@/components/quiz/LocalizedTake").TakeCopy} |
  {kind:"disc";copy:import("@/components/disc60/DiscTake").DiscCopy} |
  {kind:"career94";copy:import("@/app/(localized)/[locale]/career/assessment/CareerAssessmentForm").CareerCopy} |
  {kind:"ai-job-replacement";copy:import("@/components/ai-suite/job45/i18n").JobCopy;directory:import("@/components/ai-suite/JobLookup").DirectoryRow[]}
);
export type EditionSnapshot = {
  bundles?: readonly EditionBundle[];
  archivedResults?: readonly import("./freeProjection").ResultBinding[];
  resultLabels?:Partial<Record<AddedLocale,{loading:string;error:string;retry:string}>>;
  landings?: Readonly<Record<string, LandingCopy>>;
  pages: readonly PageEdition[];
  releases: readonly AssessmentRelease[];
  shells: Partial<Record<AddedLocale, ShellCopy>>;
  homes: Partial<Record<AddedLocale, HomePageContent>>;
};

// Build-time imports only. No client flag, request header or language preference
// can publish an unreviewed item.
export const editions: EditionSnapshot = { pages: [], releases: [], shells: {}, homes: {} };

export function shellCopy(locale: AddedLocale, snapshot = editions) {
  const source = snapshot.shells[locale];
  if (!source || typeof source._meta?.locale !== "string") return null;
  // Import aliases only at the shell boundary. Routes and all release keys remain tl.
  const shell = locale === "tl" && contentLocale(source._meta.locale) === "tl"
    ? { ...source, _meta: { ...source._meta, locale } } : source;
  if (shell._meta.locale !== locale) return null;
  const cookie = shell.dict.cookie;
  return [cookie?.message,cookie?.accept,cookie?.decline,shell.CookieBanner?.change,
    shell.dict.header?.brand,shell.dict.header?.home,shell.SiteHeader?.language,shell.SiteFooter?.navigationLabel]
    .every(value => value?.trim()) ? shell : null;
}

// Original form prompts and stable option codes, checked before exposing a start.
export const standalonePrompts = {
  disc: [
  "检查回答",
  "取消",
  "清空并重新开始",
  "重新开始",
  "无法保持匿名身份。请允许本站使用本地存储或 Cookie 后刷新，再开始作答。",
  "进度已过期或不适用于当前身份，请重新作答。",
  "暂时无法保存进度，刷新会丢失回答。",
  "已保存，正在打开结果…",
  "继续作答",
  "正在准备题目…",
  "未确认保存成功。请联网后重试，回答已保留。",
  "返回",
  "正在保存…",
  "重试",
  "提交并查看结果",
  "返回介绍",
  "上一题",
  "选好后自动进入下一题，也可按数字键 1–5。"
],
  career94: [
  "题目暂时无法加载。",
  "重试",
  "正在加载题目…",
  "返回职业测试详情",
  "上一题",
  "费马职业测试（94 题）",
  "预计用时",
  "分钟",
  "正在计分…",
  "提交并查看报告",
  "下一题",
  "请为这一题选一个答案，或选择跳过。",
  "暂无选项",
  "提交太频繁，请稍后重试。",
  "暂时无法计分。答卷已保留，请重试。"
],
  "ai-job-replacement": Object.keys(jobStrings),
};
const contextOptions = [
  [
    "student",
    "entry",
    "employed",
    "transition"
  ],
  [
    "none",
    "under_2",
    "two_to_five",
    "over_5"
  ],
  [
    "secondary_or_less",
    "vocational",
    "degree",
    "postgraduate"
  ],
  [
    "first_direction",
    "adjacent_move",
    "new_field",
    "open"
  ],
  [
    "none",
    "up_to_3m",
    "up_to_12m",
    "over_12m"
  ],
  [
    "analysis",
    "making",
    "support",
    "business",
    "operations",
    "none"
  ],
  [
    "accept",
    "cannot"
  ],
  [
    "accept",
    "cannot"
  ]
];

export function boundBundle(row:AssessmentRelease,snapshot=editions) {
  const bundles=(snapshot.bundles??[]).filter(({copy:{release:r}})=>
    r.locale===row.locale && r.form===row.form && r.revision===row.revision && r.object===row.object);
  const bundle=bundles[0];
  if(bundles.length!==1 || !bundle || !row.oldRead || !validRelease(row))return null;
  const r=bundle.copy.release;
  if(r.questions!==row.questions || r.scoring!==row.scoring || r.result!==row.result ||
      r.count!==row.count || r.oldRead!==row.oldRead || (row.newAttempt && !r.newAttempt)) return null;
  if (bundle.kind !== "scale") {
    const {strings,progress}=bundle.copy;
    if(!progress?.includes("{current}") || !progress.includes("{total}") ||
        standalonePrompts[bundle.kind].some(key=>!strings?.[key]?.trim()))return null;
  }
  if (bundle.kind === "ai-job-replacement") {
    const {copy,directory}=bundle;
    if (row.object!==bundle.kind || !directory.length || !copy.overrides ||
        ![copy.clear,copy.selected,copy.title,copy.quoteClose].every(text=>text?.trim())) return null;
    for (let id=1;id<=row.count;id++) {
      const variants=[copy.questions?.[id]];
      if(id===10 || id===11) variants.push(copy.overrides["独立"]?.[id],copy.overrides["外部"]?.[id]);
      if(variants.some(item=>!item?.[0]?.trim() || item[1]?.length!==(id===13?6:5) ||
        item[1].some(label=>!label?.trim())))return null;
    }
    return directory.every(({slug})=>{
      const job=copy.tasks?.[slug];
      return copy.titles?.[slug]?.trim() && job?.rows?.length &&
        job.rows.every(task=>task.length>=4 && task.slice(0,4).every(text=>text?.trim()));
    }) ? bundle : null;
  }
  if (!validatedResult(row,bundle.result,snapshot))return null;
  if (bundle.kind==="disc") {
    const {items,labels_by_code:options,title,durationLabel,instruction,review}=bundle.copy;
    return row.object==="disc" && Object.keys(items??{}).length===row.count &&
      [title,durationLabel,instruction,review,...Array.from({length:row.count},(_,i)=>items["DISC_L60_"+String(i+1).padStart(3,"0")]),...["1","2","3","4","5"].map(code=>options?.[code])]
        .every(text=>text?.trim()) ? bundle : null;
  }
  if (bundle.kind==="career94") {
    const {items,unknown_option,sections,instructions,anchors}=bundle.copy;
    if(row.object!=="career94" || !unknown_option?.trim() || items?.length!==row.count ||
      new Set(items.map(item=>item.id)).size!==row.count)return null;
    return items.every((item,index)=>{
      const section=item.section;
      if(item.id!=="career_v1_"+String(index+1).padStart(3,"0") ||
        section!==(index<42?"interest":index<62?"style":index<86?"value":"context"))return false;
      if(section==="context"){
        const expected=contextOptions[index-86];
        if(Object.keys(item.options??{}).length!==expected.length ||
           expected.some(key=>!item.options?.[key]?.trim()))return false;
      }else if(anchors?.[section]?.length!==5)return false;
      const options=section==="context"?Object.values(item.options??{}):anchors?.[section];
      return [item.id,item.text,sections?.[section],instructions?.[section]].every(text=>text?.trim()) &&
        options?.length && options.every(text=>text?.trim());
    }) ? bundle : null;
  }
  const c=bundle.copy;
  if(row.object==="big-five" && ![c.disclaimer?.text,c.disclaimer?.version,c.disclaimer?.accept].every(value=>value?.trim()))return null;
  if(row.object==="iq" && (!c.memory || ![c.memory.answer,c.memory.hidden,c.memory.memorize,
    c.memory.intro,c.memory.show,c.memory.seconds].every(label=>label?.trim())))return null;
  return !["disc","career94","ai-job-replacement"].includes(row.object) &&
    [c.error,c.loading,c.retry,c.option,c.previous,c.next,c.submit,c.progress].every(v=>v?.trim())?bundle:null;
}

function validatedResult(row:AssessmentRelease,result:EditionBundle["result"],snapshot:EditionSnapshot) {
  const labels=snapshot.resultLabels?.[row.locale];
  if(!labels?.error?.trim()||!labels.loading?.trim()||!labels.retry?.trim()||
     result?.locale!==row.locale||result.revision!==row.result||
     !Object.keys(result.profiles??{}).length)return null;
  const {profiles,labels:axisLabels}=result;
  if(Object.values(profiles).some(profile=>
    !profile?.title?.trim() || !profile.intro?.trim() || !Array.isArray(profile.chapters) ||
    profile.chapters.some(chapter=>!chapter?.title?.trim() || !Array.isArray(chapter.paragraphs) ||
      !chapter.paragraphs.length || chapter.paragraphs.some(text=>!text?.trim()))))return null;
  if(resultAxes[row.object].some(key=>!axisLabels?.[key]?.trim()))return null;
  if(row.object==="mbti"){
    const codes=Object.keys(profiles).filter(code=>/^[EI][NS][FT][JP]$/.test(code));
    if(codes.length!==16 || codes.some(code=>profiles[code].chapters.length!==4))return null;
  }else{
    if(!profiles.default || !Object.keys(axisLabels??{}).length ||
      Object.values(axisLabels).some(label=>!label?.trim()))return null;
    if(row.object==="eq" && !profiles.low_confidence)return null;
    if(row.object==="career94" && (!profiles.incomplete || !profiles.flat))return null;
  }
  return result;
}

export function resultBindings(locale:AddedLocale,career:boolean,snapshot=editions){
  return snapshot.releases.flatMap(release=>{
    if(!release.oldRead || release.locale!==locale || (release.object==="career94")!==career)return [];
    if(!validRelease(release) || release.object==="ai-job-replacement")return [];
    // A frozen result can outlive the take UI. Only the current release grants read access.
    const sources=[
      ...(snapshot.archivedResults??[]),
      ...(snapshot.bundles??[]).map(bundle=>({release:bundle.copy.release,copy:bundle.result})),
    ].filter(({release:r})=>r.locale===locale && r.object===release.object && r.form===release.form &&
      r.revision===release.revision && r.result===release.result && r.scoring===release.scoring &&
      r.questions===release.questions && r.count===release.count);
    if(sources.length!==1)return [];
    const copy=validatedResult(release,sources[0].copy,snapshot);
    return copy?[{release,copy}]:[];
  });
}

function availablePages(snapshot: EditionSnapshot) {
  return snapshot.pages.map(page => {
    if (!isAddedLocale(page.locale) || !page.published) return page;
    const locale = page.locale;
    const home = snapshot.homes[locale];
    const absent = { ...page, published: false };
    if (!shellCopy(locale,snapshot) || !home?.hero?.title?.trim() || !home.seo?.title?.trim() ||
        !home.seo.description?.trim() || !Array.isArray(home.quickStart?.items)) return absent;
    if (page.object === "home") return page;
    const copy = snapshot.landings?.[page.path];
    if (copy?.locale !== locale || copy.revision !== page.revision ||
        ![copy.title,copy.description,copy.h1,copy.intro,copy.subtitle,copy.toc,copy.sectionLabel,copy.faqLabel,copy.unavailable,...(copy.trust??[])].every(value => value?.trim()) ||
        copy.trust?.length !== 3 || !copy.sections?.length || new Set(copy.sections.map(row=>row.id)).size !== copy.sections.length || !copy.faq?.length ||
        copy.sections.some(row => row.id === "faq" || !/^[a-z][a-z0-9-]*$/.test(row.id) || !row.title?.trim() || !row.body?.trim()) ||
        copy.faq.some(row => !row.question?.trim() || !row.answer?.trim())) return absent;
    const ready = snapshot.releases.some(row => row.locale === locale && row.object === page.object && boundBundle(row,snapshot) && copy.actions?.[row.form]?.trim() &&
      (row.newAttempt ? resolveAssessmentRelease(row,snapshot.releases,snapshot.pages) === row :
       row.oldRead && validRelease(row) && resolvePublishedPage("home",locale,snapshot.pages)));
    return ready ? page : absent;
  });
}

export function publicEdition(pathname: string, snapshot = editions, form?: string | null) {
  const route = assessmentRoute(pathname);
  if (!route || !shellCopy(route.locale, snapshot)) return null;
  const { locale, object } = route;
  const page = resolvePublishedPage(object, locale, availablePages(snapshot));
  if (!page) return null;
  if (route.stage === "home" && !snapshot.homes[locale]) return null;
  if (route.stage === "take") {
    const release=form && resolveAssessmentRelease({object:route.object,locale,form},snapshot.releases,snapshot.pages);
    if (!form || !release || !boundBundle(release,snapshot) || !snapshot.landings?.[page.path]?.actions?.[form]?.trim()) return null;
  }
  return page;
}

export function homeChoices(snapshot = editions) {
  return (Object.keys(contentLocales) as ContentLocale[]).flatMap(locale => {
    const href = locale === "zh" ? "/" : "/" + locale;
    if (isAddedLocale(locale) && !publicEdition(href, snapshot)) return [];
    return [{ locale, href, ...contentLocales[locale] }];
  });
}

export function editionNavigation(locale: AddedLocale, snapshot = editions) {
  const shell = shellCopy(locale,snapshot);
  if (!shell) return null;
  const home = publicEdition("/" + locale, snapshot);
  const links = publishedAssessmentLinks(locale, availablePages(snapshot));
  const local = (items: Link[]) => items.flatMap(({href,label}) => {
    const url = links.get(href);
    return url && label.trim() ? [{ href:url, label }] : [];
  });
  return {
    locale, home:home?.path, brand:shell.dict.header.brand,
    language:shell.SiteHeader.language, tests:local(shell.SiteHeader.tests),
    navigationLabel:shell.SiteFooter.navigationLabel, testLinks:local(shell.SiteFooter.testLinks),
  };
}

export type EditionNavigation = NonNullable<ReturnType<typeof editionNavigation>>;

export function editionSitemap(locale?: AddedLocale, snapshot = editions) {
  return snapshot.pages.flatMap(row => {
    if (!isAddedLocale(row.locale) || (locale && locale !== row.locale)) return [];
    const page = publicEdition(row.path, snapshot);
    if (!page?.index || page.object !== row.object || page.locale !== row.locale) return [];
    const lastmod = page.lastModified;
    return [{ loc: page.canonical, alternates: page.languages,
      ...(lastmod && Number.isFinite(Date.parse(lastmod)) ? {lastmod} : {}) }];
  });
}

export function publishedHome(locale: AddedLocale, snapshot = editions) {
  const page = publicEdition("/" + locale, snapshot);
  const source = snapshot.homes[locale];
  if (!page || !source || !source.hero.title.trim() || !source.seo.title.trim() || !source.seo.description.trim()) return null;
  const links = publishedAssessmentLinks(locale, availablePages(snapshot));
  const items = source.quickStart.items.flatMap(item => {
    const href = links.get(item.href);
    return href ? [{...item,href}] : [];
  });
  const copy = { ...source, hero: { ...source.hero,
    primaryHref: links.get(source.hero.primaryHref) ?? "",
    secondaryHref: links.get(source.hero.secondaryHref) ?? "",
  }, quickStart: { ...source.quickStart, items } };
  return {page, copy};
}

export function publishedLanding(path: string, snapshot = editions) {
  const route = assessmentRoute(path);
  const page = publicEdition(path,snapshot);
  const copy = snapshot.landings?.[path];
  if (!page || !copy || route?.stage !== "landing") return null;
  const shell = shellCopy(route.locale,snapshot)!;
  const actions = Object.entries(copy.actions).flatMap(([form,label]) =>
    publicEdition(path+"/take",snapshot,form) ?
      [{label,href:path+"/take?form="+encodeURIComponent(form)}] : []);
  return {page,copy,actions,locale:route.locale,header:shell.dict.header};
}

export function landingMetadata({page,copy}:NonNullable<ReturnType<typeof publishedLanding>>):import("next").Metadata {
  return {title:{absolute:copy.title},description:copy.description,
    alternates:{canonical:page.canonical,languages:page.languages},
    robots:{index:page.index && !isConfiguredStagingSiteUrl(),follow:true},
    openGraph:{url:page.canonical,title:copy.title,description:copy.description,locale:contentLocales[page.locale].tag.replace("-","_")}};
}

// A legacy surface joins a language group only when its exact canonical and
// equivalent object are explicitly present in the release manifest.
export function addedAlternates(canonical:string,snapshot=editions) {
  const row=snapshot.pages.find(item=>!isAddedLocale(item.locale) && item.published && item.index &&
    item.equivalent!==false && CANONICAL_SITE_URL+item.path===canonical &&
    (item.object==="home" ? item.path===(item.locale==="zh"?"/":"/"+item.locale) :
      Object.prototype.hasOwnProperty.call(assessmentPaths,item.object)));
  if(!row)return {};
  const page=resolvePublishedPage(row.object,row.locale,availablePages(snapshot));
  if(page?.canonical!==canonical)return {};
  return Object.fromEntries(Object.entries(contentLocales).flatMap(([key,{tag}])=>
    isAddedLocale(key) && page.languages[tag] ? [[tag,page.languages[tag]]] : []));
}
