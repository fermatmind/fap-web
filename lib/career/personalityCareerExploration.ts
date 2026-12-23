import { personalityCareerTasks } from './personalityCareerTasks';
import { type careerCompareItems, readPublishedCareerTaskPage } from '@/lib/career/compare';
import type { CareerPage } from '@/lib/career/careerPage';
import type { DisplayLocale, Locale } from '@/lib/i18n/locales';
import { canonicalUrl } from '@/lib/site';
import { getReleasedCareerInterestEvidence } from './interestRelease';
import sceneCopy from './personalityCareerScenes.json';

type LocalizedCopy = Record<Locale, string> & Partial<Record<"zh-TW", string>>;
export type CareerScene = {
  profileTaskLocales?: readonly string[];
  title: LocalizedCopy;
  intro: LocalizedCopy;
  examples: Array<{ slug: string; question: LocalizedCopy }>;
  comparison: { snapshotLocales?: readonly string[]; title: LocalizedCopy; brief: LocalizedCopy; prompts: LocalizedCopy[] };
};

const scenes: Record<string, CareerScene> = sceneCopy;

export function getPersonalityCareerScene(slug: string): CareerScene | undefined {
  return Object.hasOwn(scenes, slug) ? scenes[slug] : undefined;
}

export async function readPersonalityCareerExamples(locale: DisplayLocale, scene: CareerScene) {
  const examples = scene.examples.flatMap(({ slug, question }) => {
    const evidence = getReleasedCareerInterestEvidence(slug);
    return evidence && question[locale]?.trim() ? [{ slug, question, onet: evidence.onet, interests: evidence.interest }] : [];
  });
  return readCareerExamples(locale, examples, scene.profileTaskLocales?.includes(locale) ?? false);
}

type CareerExample = {
  slug: string;
  onet: string;
  interests: string;
  question: Record<Locale, string> & Partial<Record<"zh-TW", string>>;
};

export type PersonalityCareerCard = CareerExample & {
  page: CareerPage;
  fromProfile: boolean;
  tasks: string[];
  taskSourceRefs: string[];
  href: string;
  occupationalCategory: string;
};

async function readCareerExamples(locale: DisplayLocale, examples: CareerExample[], allowProfileTasks: boolean): Promise<PersonalityCareerCard[]> {
  const candidates = await Promise.all(examples.map(async (example) => {
    const read = await readPublishedCareerTaskPage(locale, example.slug, 'server-cache');
    if (read.state !== 'ready' || !read.page.content.subject.summary) return null;
    const { page } = read;
    const duties = personalityCareerTasks(page);
    const taskItems = duties.filter(item => {
      return item.type === 'list' && Array.isArray(item.data.entries) &&
        page.content.sources.some(source => item.sourceRefs.includes(source.id) &&
          source.url?.match(/^https:\/\/(?:www\.)?onetonline\.org\/link\/(?:details|summary|custom)\/([\d.-]+)(?:[/?#]|$)/u)?.[1] === example.onet);
    });
    const sourced = collectTasks(taskItems);
    const fromProfile = sourced.size < 3;
    if (fromProfile && !allowProfileTasks) return null;
    const published = fromProfile ? collectTasks(duties) : sourced;
    if (!published.size) return null;
    return {
      ...example, page, tasks: [...published.keys()], fromProfile,
      taskSourceRefs: [...new Set([...published.values()].flat())],
      href: `/${locale}/career/jobs/${example.slug}#fit`,
      occupationalCategory: `O*NET-SOC ${example.onet}`,
    };
  }));
  return candidates.filter(card => card !== null);
}

function collectTasks(rows: ReturnType<typeof careerCompareItems>) {
  const published = new Map<string, string[]>();
  for (const row of rows) {
    const values = row.type === 'list' ? row.data.entries : row.type === 'prose' ? row.data.paragraphs : null;
    if (!Array.isArray(values)) continue;
    for (const value of values) {
      if (typeof value !== 'string') continue;
      const text = value.trim();
      if (!text || /^(?:暂无|暫無|待补|待補)|^(?:not available|insufficient evidence|no data|placeholder|tbd|n\/a)\b/i.test(text)) continue;
      if (!published.has(text)) published.set(text, row.sourceRefs);
      if (published.size === 3) break;
    }
    if (published.size === 3) break;
  }
  return published;
}

export function personalityCareerItemList(cards: PersonalityCareerCard[], title: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: cards.length,
    itemListElement: cards.map((card, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Occupation',
        url: canonicalUrl(card.href.split('#')[0]),
        name: card.page.content.subject.name,
        description: card.page.content.subject.summary,
        occupationalCategory: card.occupationalCategory,
        responsibilities: card.tasks,
      },
    })),
  };
}
