"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { siFacebook, siTelegram, siThreads, siWhatsapp, siX } from "simple-icons";
import { Link2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";
import { IQ_CANONICAL_PUBLIC_PATH, IQ_MERGED_40_BANK_ID, IQ_OWNER_ORIGINAL_30_BANK_ID } from "@/lib/iq/constants";

const figures = [
  ["isaac-newton", ["艾萨克·牛顿", "艾薩克・牛頓", "Isaac Newton"], ["数学家、物理学家", "數學家、物理學家", "Mathematician and physicist"], "150～190"],
  ["leonardo-da-vinci", ["列奥纳多·达·芬奇", "李奧納多・達文西", "Leonardo da Vinci"], ["文艺复兴时期的博学家", "文藝復興時期的博學家", "Renaissance polymath"], "155～180"],
  ["ulysses-s-grant", ["尤利西斯·格兰特", "尤里西斯・格蘭特", "Ulysses S. Grant"], ["美国将领及总统", "美國將領與總統", "U.S. general and president"], "115～130"],
] as const;

const countries = [
  [["韩国", "南韓", "South Korea"], 106.97], [["中国", "中國", "China"], 106.48],
  [["日本", "日本", "Japan"], 106.30], [["伊朗", "伊朗", "Iran"], 104.80],
  [["澳大利亚", "澳洲", "Australia"], 104.45], [["俄罗斯", "俄羅斯", "Russia"], 103.78],
  [["新加坡", "新加坡", "Singapore"], 103.56], [["蒙古", "蒙古", "Mongolia"], 102.61],
  [["新西兰", "紐西蘭", "New Zealand"], 102.35], [["越南", "越南", "Vietnam"], 102.26],
] as const;

const careers = [
  ["geographers", ["地理学家", "地理學家", "Geographers"], ["用地图和数据研究空间规律。", "用地圖和資料研究空間規律。", "Use maps and data to investigate spatial patterns."]],
  ["astronomers", ["天文学家", "天文學家", "Astronomers"], ["分析观测结果，验证天体模型。", "分析觀測結果，驗證天體模型。", "Analyse observations and test models of celestial objects."]],
  ["biochemists-and-biophysicists", ["生物化学家与生物物理学家", "生物化學家與生物物理學家", "Biochemists and biophysicists"], ["设计实验，研究分子过程。", "設計實驗，研究分子過程。", "Design experiments to understand molecular processes."]],
] as const;

const historicalPath = "/tests/explore/global-history-quiz";
const countrySource = "https://international-iq-test.com/en/test/IQ_by_country";
const localeIndex = (locale: DisplayLocale) => locale === "en" ? 2 : locale === "zh-TW" ? 1 : 0;
const formatAccuracy = (value: number) => `${Number(value.toFixed(1))}%`;

function Bar({ share }: { share: number }) {
  return <div aria-hidden="true" className="mt-2 h-1.5 rounded-full bg-violet-100">
    <div style={{ width: `${share}%` }} className="h-full rounded-full bg-violet-600" />
  </div>;
}

export function IqResultShare({ locale, total }: { locale: DisplayLocale; total: 30 | 40 }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const id = useId();
  const index = localeIndex(locale);
  const t = (zh: string, tw: string, en: string) => [zh, tw, en][index];
  const sampleUrl = `https://fermatmind.com/${locale}/reports/samples/iq${total}`;
  const url = encodeURIComponent(sampleUrl);
  const shares = [
    [siX, `https://twitter.com/intent/tweet?url=${url}`],
    [siFacebook, `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    [siThreads, `https://www.threads.com/intent/post?text=${url}`],
    [siWhatsapp, `https://wa.me/?text=${url}`],
    [siTelegram, `https://t.me/share/url?url=${url}`],
  ] as const;
  const buttonClass = "flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border border-[var(--fm-border)] bg-[var(--fm-surface)] px-1 text-xs font-semibold text-[var(--fm-text)] hover:bg-violet-50";
  return <section aria-labelledby={id} className="space-y-4 border-y border-[var(--fm-border)] py-6 text-center print:hidden">
    <h2 id={id} className="text-xl font-semibold">{t("分享测试", "分享測驗", "Share the test")}</h2>
    <div className="mx-auto grid max-w-xl grid-cols-3 gap-2 sm:grid-cols-6">
      {shares.map(([icon, href]) => <a key={icon.slug} href={href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={icon.path} /></svg>
        {icon.title}
      </a>)}
      <button type="button" className={buttonClass} onClick={async () => {
        try {
          await navigator.clipboard.writeText(sampleUrl);
          setStatus("copied");
        } catch {
          setStatus("manual");
        }
      }}>
        <Link2 size={18} aria-hidden="true" />
        {t("复制链接", "複製連結", "Copy link")}
      </button>
    </div>
    <p role="status" className="text-sm">
      {status === "copied" ? t("已复制公开样张链接。", "已複製公開範例連結。", "Public sample link copied.") : null}
    </p>
    {status === "manual" && <input className="w-full max-w-xl rounded border p-2 text-sm" readOnly value={sampleUrl} onFocus={(event) => event.currentTarget.select()} aria-label={t("公开样张链接", "公開範例連結", "Public sample link")} />}
    <a className="text-sm font-semibold underline underline-offset-4" href={`${displayNavigationPath(`${IQ_CANONICAL_PUBLIC_PATH}/take`, locale)}?form=${total === 40 ? IQ_MERGED_40_BANK_ID : IQ_OWNER_ORIGINAL_30_BANK_ID}`}>
      {t("重做本题本", "重做這份題本", "Retake this form")}
    </a>
  </section>;
}

export function IqResultEditorial({ locale, accuracy, referenceScore, benchmark }: {
  locale: DisplayLocale;
  accuracy: number;
  referenceScore: number | null;
  benchmark: boolean;
}) {
  const id = useId();
  const index = localeIndex(locale);
  const t = (zh: string, tw: string, en: string) => [zh, tw, en][index];
  const title = t("进一步解读结果", "進一步解讀結果", "Explore your result");
  const links = [
    ["figures", t("历史人物", "歷史人物", "Historical figures")],
    ["accuracy", t("正确率对比", "答對率比較", "Accuracy comparison")],
    ["countries", t("各国平均 IQ", "各國平均 IQ", "Average IQ by country")],
    ["reading", t("如何解读结果", "如何解讀結果", "How to read your result")],
    ["careers", t("探索职业", "探索職業", "Explore careers")],
  ] as const;
  const heading = (key: typeof links[number][0]) => links.find(([value]) => value === key)?.[1];
  const anchor = (key: string) => `${id}-${key}`;
  const note = "text-sm leading-6 text-[var(--fm-text-muted)]";
  const row = "flex items-center justify-between gap-3 text-sm";
  return <section aria-labelledby={id} data-testid="iq-result-editorial" className="grid gap-6 print:hidden lg:grid-cols-[minmax(165px,200px)_minmax(0,1fr)]">
    <nav aria-label={title} className="sticky top-24 hidden self-start border-r border-[var(--fm-border)] lg:grid">
      {links.map(([key, label]) => <a key={key} href={`#${anchor(key)}`} className="rounded py-2 pr-3 text-sm font-semibold hover:underline">{label}</a>)}
    </nav>
    <div className="min-w-0 space-y-5">
      <h2 id={id} className="text-xl font-semibold">{title}</h2>
      <Card id={anchor("figures")} className="scroll-mt-24">
        <CardHeader><CardTitle>{heading("figures")}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <ul className="space-y-2">
            {figures.map(([slug, name, description, estimates]) => <li key={slug} className={`${row} rounded-lg border border-[var(--fm-border)] p-2`}>
              <Image src={`/images/global-history/${slug}.jpg`} width={42} height={42} alt="" className="h-[42px] w-[42px] rounded-md object-cover" />
              <div className="min-w-0 flex-1">
                <a className="font-semibold underline underline-offset-2" href={displayNavigationPath(`${historicalPath}/results/${slug}`, locale)}>{name[index]}</a>
                <p className="text-xs text-[var(--fm-text-muted)]">{description[index]}</p>
              </div>
              <span className="shrink-0 font-semibold tabular-nums">{estimates}</span>
            </li>)}
          </ul>
          {referenceScore !== null && <p className={`${row} rounded-lg bg-violet-50 p-3 text-violet-950`}>
            {t("本次模型或题本参考分", "本次模型或題本參考分", "Reference score for this attempt")} <strong>{referenceScore}</strong>
          </p>}
          <p className={note}>{t(
            "人物数值来自 Cox 的传记估算，左端使用截至 17 岁的资料，右端加入 17 至 26 岁的资料。费马题本分数使用独立的计分方法。",
            "人物數值來自 Cox 的傳記估算，左端使用截至 17 歲的資料，右端加入 17 至 26 歲的資料。費馬題本分數使用獨立的計分方法。",
            "Cox estimated the figures’ scores from biographical records. The first estimate uses evidence through age 17; the second adds evidence from ages 17 to 26. FermatMind uses a separate scoring method.",
          )}</p>
          <a className="text-sm underline underline-offset-4" href={displayNavigationPath(`${historicalPath}/cox-1926`, locale)}>{t("查看 Cox 图谱与方法", "查看 Cox 圖譜與方法", "View the Cox atlas and method")}</a>
        </CardContent>
      </Card>
      <Card id={anchor("accuracy")} className="scroll-mt-24">
        <CardHeader><CardTitle>{heading("accuracy")}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div><p className={row}>{t("本次答题正确率", "本次答對率", "Accuracy for this attempt")} <strong>{formatAccuracy(accuracy)}</strong></p><Bar share={accuracy} /></div>
          {benchmark && <div>
            <p className={row}>{t("105 分对应的正确率", "105 分對應的答對率", "Accuracy at a model score of 105")} <strong>25%</strong></p><Bar share={25} />
            <p className={`mt-2 ${note}`}>{t("这是 40 题模型的计分参考值。", "這是 40 題模型的計分參考值。", "This benchmark comes from the 40-question scoring model.")}</p>
          </div>}
        </CardContent>
      </Card>
      <Card id={anchor("countries")} className="scroll-mt-24">
        <CardHeader><CardTitle>{heading("countries")}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p className={note}>{t(
            "International IQ Test 按国家汇总 2025 年该站 1,212,714 名测试参与者的分数。这里展示榜单前十名，横条范围为 0～150 分。",
            "International IQ Test 依國家彙整 2025 年該站 1,212,714 名測驗參與者的分數。這裡顯示榜單前十名，橫條範圍為 0～150 分。",
            "International IQ Test grouped scores from 1,212,714 people who took its online test in 2025 by country. This shows the top ten on a 0–150 point chart.",
          )}</p>
          <ol className="space-y-2" data-testid="iq-country-ranking">
            {countries.map(([name, score]) => <li key={name[2]}>
              <div className={row}><span>{name[index]}</span><strong className="tabular-nums">{score.toFixed(2)}</strong></div>
              <Bar share={score / 150 * 100} />
            </li>)}
          </ol>
          <a className="text-sm underline underline-offset-4" href={countrySource}>{t("来源：International IQ Test 完整榜单", "來源：International IQ Test 完整榜單", "Source: International IQ Test full ranking")}</a>
        </CardContent>
      </Card>
      <Card id={anchor("reading")} className="scroll-mt-24">
        <CardHeader><CardTitle>{heading("reading")}</CardTitle></CardHeader>
        <CardContent className={note}>
          {t(
            "工作中，先写下你认为能解释数据变化的规律，再用另一组数据验证。学习时，解数列可先看相邻项的差，再验证比例是否一致。",
            "工作時，先寫下你認為能解釋資料變化的規律，再用另一組資料驗證。學習時，解數列可先看相鄰項的差，再驗證比例是否一致。",
            "At work, write down a rule that could explain a change in the data and test it against a new set. While studying number sequences, check differences between terms first, then test whether the ratios stay consistent.",
          )}
        </CardContent>
      </Card>
      <Card id={anchor("careers")} className="scroll-mt-24">
        <CardHeader><CardTitle>{heading("careers")}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p className={note}>{t("这三个岗位来自费马 Career94 的职业测试样张。", "這三個職業來自費馬 Career94 的職涯測驗範例。", "These roles are featured in the FermatMind Career94 sample.")}</p>
          <ul className="grid gap-2">
            {careers.map(([slug, name, task]) => <li key={slug}>
              <a className="block rounded-lg border border-[var(--fm-border)] p-3 hover:underline" href={displayNavigationPath(`/career/jobs/${slug}`, locale)}>
                <strong className="text-sm">{name[index]}</strong>
                <p className={note}>{task[index]}</p>
              </a>
            </li>)}
          </ul>
        </CardContent>
      </Card>
    </div>
  </section>;
}
