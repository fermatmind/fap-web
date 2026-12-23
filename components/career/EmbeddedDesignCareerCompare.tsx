'use client';

import { useState } from 'react';
import { CareerCompare } from '@/components/career/CareerCompare';
import type { CareerWorksheetScenario } from '@/components/career/CareerCompareWorksheet';
import { Button } from '@/components/ui/button';
import { readCareerComparePage, readPublishedCareerTaskPage, type CompareRead } from '@/lib/career/compare';
import { DESIGN_COMPARE_PILOT } from '@/lib/career/designComparePilot';
import type { DisplayLocale, Locale } from '@/lib/i18n/locales';

const [industrial, graphic] = DESIGN_COMPARE_PILOT;
type CareerOption = { slug: string; name?: string; snapshot?: Extract<CompareRead, {state: 'ready'}>['page'] };
type CareerPair = [CareerOption, CareerOption];
type Preset = [{ slug: string; name?: string; read: CompareRead }, { slug: string; name?: string; read: CompareRead }];
export type EmbeddedComparison = { id: string; pair: CareerPair; worksheet: CareerWorksheetScenario };
const designPair: CareerPair = [{ slug: industrial }, { slug: graphic }];

export function EmbeddedDesignCareerCompare({ locale }: { locale: Locale }) {
  return <EmbeddedCareerCompare locale={locale} />;
}

export function EmbeddedCareerCompare({ locale, comparison }: { locale: DisplayLocale; comparison?: EmbeddedComparison }) {
  const tw = locale === 'zh-TW';
  const zh = locale === 'zh';
  const [expanded, setExpanded] = useState(false);
  const panelId = comparison ? comparison.id + '-panel' : undefined;
  const [preset, setPreset] = useState<Preset | null>(null);
  const [loading, setLoading] = useState(false);
  const [first, second] = comparison?.pair ?? designPair;

  async function openComparison() {
    if (loading) return;
    if (preset) {
      setExpanded(value => !value);
      return;
    }
    setExpanded(true);
    if (comparison && first.snapshot && second.snapshot &&
      first.snapshot.content.subject.canonicalSlug === first.slug &&
      second.snapshot.content.subject.canonicalSlug === second.slug &&
      (first.snapshot.content.displayLocale ?? first.snapshot.content.locale) === locale &&
      (second.snapshot.content.displayLocale ?? second.snapshot.content.locale) === locale) {
      setPreset([{ ...first, read: { state: 'ready', page: first.snapshot } },
        { ...second, read: { state: 'ready', page: second.snapshot } }]);
      return;
    }
    setLoading(true);
    const read = comparison ? readPublishedCareerTaskPage : readCareerComparePage;
    const [firstRead, secondRead] = await Promise.all([read(locale, first.slug), read(locale, second.slug)]);
    setPreset([{ ...first, read: firstRead }, { ...second, read: secondRead }]);
    setLoading(false);
  }

  return (
    <div className="min-w-0 scroll-mt-52 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5" id={comparison?.id ?? "intj-design-comparison"}>
      <h4 className="m-0 text-lg font-semibold text-slate-900">
        {comparison?.worksheet.title ?? (zh ? '比较工业设计与平面设计' : 'Compare industrial and graphic design')}
      </h4>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        {comparison?.worksheet.brief ?? (zh
          ? '用同一只水杯，比较修改产品结构和修改视觉说明的区别。对照真实任务后，任选一项做 15 分钟。'
          : 'Use the same cup to compare changing a product with changing its visual instructions. Review the real tasks, then try one for 15 minutes.')}
      </p>
      {(!preset || comparison) && <Button type="button" className="mt-3 h-auto min-h-11 max-w-full whitespace-normal py-2"
        aria-expanded={comparison ? expanded : undefined} aria-controls={panelId}
        disabled={loading} onClick={() => void openComparison()}>
        {loading ? (tw ? '正在讀取職業檔案…' : zh ? '正在读取职业档案…' : 'Loading career profiles…')
          : expanded ? (tw ? '收合比較與試作' : zh ? '收起对比与试做' : 'Collapse comparison and exercise')
          : (tw ? '開啟比較與 15 分鐘試作' : zh ? '打开对比与 15 分钟试做' : 'Open comparison and 15-minute exercise')}
      </Button>}
      {comparison && <noscript><ol>{comparison.worksheet.tasks.map(task =>
        <li key={task.label}><strong>{task.label}</strong> {task.prompt}</li>)}</ol></noscript>}
      <div id={panelId} hidden={!expanded} className="mt-4">
        {preset && <CareerCompare locale={tw ? 'zh' : locale} displayLocale={locale}
          initialSlots={preset} active={expanded} embedded scenario={comparison?.worksheet} />}
      </div>
    </div>
  );
}
