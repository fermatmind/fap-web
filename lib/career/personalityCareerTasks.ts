import type { CareerPage } from './careerPage';
import { careerCompareItems } from './compare';

// Only reviewed occupational FAQ entries can supply a work example.
// Never select an arbitrary FAQ, a neighboring occupation or another locale.
const workloadEntries = new Map([
  ['en/meeting-convention-and-event-planners', 'meeting-convention-and-event-planners.faq.batch7-entry'],
]);

export function personalityCareerTasks(page: CareerPage) {
  const items = careerCompareItems(page, ['career.item.responsibilities-block']);
  const placeholder = 'See the occupational profile for the shared criteria.';
  const duties = items.filter(item => !(
    item.type === 'list' && Array.isArray(item.data.entries) &&
    item.data.entries.every(value => typeof value === 'string' && value.trim() === placeholder)
  ));
  if (duties.length || !items.length) return duties;

  const content = page.content;
  const id = workloadEntries.get([content.displayLocale ?? content.locale, content.subject.canonicalSlug].join('/'));
  if (!id) return [];
  for (const item of careerCompareItems(page, ['career.item.faq-block'])) {
    if (item.type !== 'faq' || !Array.isArray(item.data.entries)) continue;
    const entry = item.data.entries.find(value => value?.id === id);
    if (typeof entry?.answer !== 'string' || !entry.answer.trim() || entry.answer.trim() === placeholder) continue;
    const refs = entry.source_refs;
    if (!Array.isArray(refs) || !refs.length ||
      !refs.every(ref => content.sources.some(source => source.id === ref && source.url))) continue;
    return [{ ...item, id, title: null, type: 'prose' as const, data: { paragraphs: [entry.answer.trim()] },
      factRefs: [], sourceRefs: refs }];
  }
  return [];
}
