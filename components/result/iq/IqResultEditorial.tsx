"use client";

import { useState } from "react";
import Image from "next/image";
import { siFacebook, siTelegram, siThreads, siWhatsapp, siX } from "simple-icons";
import { Link2 } from "lucide-react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";
import { IQ_CANONICAL_PUBLIC_PATH, IQ_MIXED_52_BANK_ID } from "@/lib/iq/constants";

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

export function iqText(locale: DisplayLocale) {
  return (zh: string, tw: string, en: string) => [zh, tw, en][localeIndex(locale)];
}

export type ReasoningRow = { code: string; label: string; detail: string; correct: number | null; total: number | null; accuracy: number | null };

export function IqBar({ value }: { value: number | null }) {
  return <span className="track" aria-hidden="true">{value !== null && value > 0 && <span style={{ width: `${value}%` }} />}</span>;
}

export function IqResultShare({ locale, total, summary, samplePdfHref, onDownload, pending }: {
  locale: DisplayLocale; total: number | null; summary?: string; samplePdfHref?: string; onDownload?: () => Promise<void>; pending?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const [download, setDownload] = useState<"idle" | "busy" | "ready" | "error">("idle");
  const t = iqText(locale);
  const landing = displayNavigationPath(IQ_CANONICAL_PUBLIC_PATH, locale);
  const publicPath = `/${locale}/reports/samples/iq52`;
  const publicUrl = `https://fermatmind.com${publicPath}`;
  const url = encodeURIComponent(publicUrl);
  const shares = [
    [siX, `https://twitter.com/intent/tweet?url=${url}`],
    [siFacebook, `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    [siThreads, `https://www.threads.com/intent/post?text=${url}`],
    [siWhatsapp, `https://wa.me/?text=${url}`],
    [siTelegram, `https://t.me/share/url?url=${url}`],
  ] as const;
  return <section id="share" aria-labelledby="iq-share-title" className="report-tools">
    <h2 id="iq-share-title">{t("分享结果", "分享結果", "Share your result")}</h2>
    <div className="share-actions">
      {shares.map(([icon, href]) => <a key={icon.slug} href={href} target="_blank" rel="noopener noreferrer" className="btn">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={icon.path} /></svg>{icon.title}
      </a>)}
      <button type="button" className="btn" onClick={async () => {
        try { await navigator.clipboard.writeText(publicUrl); setStatus("copied"); }
        catch { setStatus("manual"); }
      }}><Link2 aria-hidden="true" />{t("复制链接", "複製連結", "Copy link")}</button>
    </div>
    <p role="status" className="status">{status === "copied" && t("已复制公开链接。", "已複製公開連結。", "Public link copied.")}
      {download === "ready" && t("已请求下载 PDF。", "已請求下載 PDF。", "PDF download requested.")}
      {download === "error" && t("下载失败，请重试。", "下載失敗，請重試。", "Download failed. Please try again.")}
    </p>
    {status === "manual" && <input readOnly value={publicUrl} onFocus={(event) => event.currentTarget.select()} aria-label={t("公开链接", "公開連結", "Public link")} />}
    <div className="report-secondary">
      <a href={total === 52 ? `${landing}/take?form=${IQ_MIXED_52_BANK_ID}` : landing}>{t("重新测试", "重新測驗", "Retake the test")}</a>
      {summary && <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(summary)}`} download={`fermatmind-iq-${locale}-sample.txt`}>
        {t("下载样张摘要", "下載範例摘要", "Download sample summary")}
      </a>}
      {samplePdfHref && <a href={samplePdfHref} download>{t("下载 PDF", "下載 PDF", "Download PDF")}</a>}
      {onDownload && <button type="button" disabled={pending || download === "busy"} onClick={async () => {
        setDownload("busy");
        try { await onDownload(); setDownload("ready"); }
        catch { setDownload("error"); }
      }}>{t("下载报告", "下載報告", "Download report")}</button>}
    </div>
  </section>;
}

export function IqResultEditorial({ locale, accuracy, referenceScore, benchmark, sample, form, rows }: {
  locale: DisplayLocale; accuracy: number | null; referenceScore: number | null; benchmark: boolean;
  sample: boolean; form: string; rows: ReasoningRow[];
}) {
  const index = localeIndex(locale);
  const t = iqText(locale);
  const title = t("进一步解读结果", "進一步解讀結果", "Explore your result");
  const links = [
    ["nearby-scores", t("历史人物", "歷史人物", "Historical figures")],
    ["comparisons", t("正确率对比", "答對率比較", "Accuracy comparison")],
    ["country-iq", t("各国平均 IQ", "各國平均 IQ", "Average IQ by country")],
    ["reasoning-profile", t("推理表现概述", "推理表現概述", "Reasoning profile")],
    ["reasoning-breakdown", t("推理题型明细", "推理題型明細", "Reasoning breakdown")],
    ["score-interpretation", t("如何解读分数", "如何解讀分數", "What your score means")],
    ["career-exploration", t("探索职业", "探索職業", "Explore careers")],
  ] as const;
  const scored = rows.filter(row => row.accuracy !== null);
  const ranked = scored.slice().sort((a, b) => b.accuracy! - a.accuracy!);
  const first = ranked[0];
  const last = ranked[ranked.length - 1];
  const distinct = first && last && first.accuracy !== last.accuracy;
  const practice = t("解数列时，先比较相邻项的差，再比较比例，并逐项验证规律。", "解數列時，先比較相鄰項的差，再比較比例，並逐項驗證規律。", "In a number sequence, compare differences first, then ratios. Test the rule on every transition.");
  const visualPractice = t("观察图形中哪项特征随行变化，再用一列图形验证同一规律。", "觀察圖形中哪項特徵隨列變化，再用一欄圖形驗證同一規律。", "Find one feature that changes across a row, then check whether the rule also holds down a column.");
  const accuracyLabel = sample ? t("样张正确率", "範例答對率", "Sample accuracy") : t("你的正确率", "你的答對率", "Your accuracy");
  const accuracyRows = [[accuracyLabel, accuracy], ...(benchmark ? [[t("105 分参考值", "105 分參考值", "105-point reference"), 25] as const] : [])] as const;

  return <section className="result-extras" id="result-extras" aria-labelledby="result-extras-title" data-testid="iq-result-editorial">
    <nav className="result-extras-nav" aria-label={title}>
      {links.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
    </nav>
    <div className="result-extras-content">
      <h2 id="result-extras-title">{title}</h2>
      <section className="result-panel comparison-panel" id="nearby-scores">
        <h3>{t("历史人物与你的结果", "歷史人物與你的結果", "Historical figures and your result")}</h3>
        <p className="sub">{t("查看费马测试图谱收录的历史估算。", "查看費馬測驗圖譜收錄的歷史估算。", "Explore historical estimates from the FermatMind atlas.")}</p>
        <ul className="band-scale">
          {figures.map(([slug, name, description, value]) => <li key={slug}>
            <Image className="comparison-portrait" src={`/images/global-history/${slug}.jpg`} width={42} height={42} alt="" />
            <span><a href={displayNavigationPath(`${historicalPath}/results/${slug}`, locale)}>{name[index]}</a><small>{description[index]}</small></span>
            <span className="comparison-value"><strong>{value}</strong><small>{t("Cox 估算", "Cox 估算", "Cox estimates")}</small></span>
          </li>)}
          {referenceScore !== null && <li className="active-band">
            <span className="comparison-symbol" aria-hidden="true">{sample ? "S" : "·"}</span>
            <span>{sample ? t("样张结果", "範例結果", "Sample result") : t("你的结果", "你的結果", "Your result")}<small>{form}</small></span>
            <span className="comparison-value"><strong>{referenceScore}</strong><small>{t("参考分", "參考分", "Reference score")}</small></span>
          </li>}
        </ul>
        <p className="comparison-note">{t("左端是 Cox 根据截至 17 岁的资料修正后的估值，右端加入了 17 至 26 岁的资料。费马题本采用独立的计分方法。", "左端是 Cox 根據截至 17 歲的資料修正後的估值，右端加入了 17 至 26 歲的資料。費馬題本採用獨立的計分方法。", "The left number is Cox’s corrected estimate through age 17. The right number adds evidence from ages 17 to 26. FermatMind uses a separate scoring method.")}</p>
        <p className="comparison-note"><a href={displayNavigationPath(`${historicalPath}/cox-1926`, locale)}>{t("查看 Cox（1926）图谱与方法", "查看 Cox（1926）圖譜與方法", "Explore the Cox (1926) atlas and method")}</a></p>
      </section>
      <section className="result-panel comparison-panel" id="comparisons">
        <h3>{t("你的正确率对比", "你的答對率比較", "How your accuracy compares")}</h3>
        <p className="sub">{t("答对题目的比例，来自费马测试的 IQ 研究。", "答對題目的比例，來自費馬測驗的 IQ 研究。", "Percentage of questions answered correctly, based on FermatMind’s IQ research.")}</p>
        <dl className="metric-pair">{accuracyRows.map(([name, value]) => <div key={name}>
          <dt>{name}</dt><dd>{value === null ? "—" : formatAccuracy(value)}</dd><IqBar value={value} />
        </div>)}</dl>
        {benchmark && <p className="comparison-note">{t("105 分参考值来自 40 题计分模型。", "105 分參考值來自 40 題計分模型。", "The 105-point reference comes from the 40-question scoring model.")}</p>}
      </section>
      <section className="result-panel comparison-panel" id="country-iq">
        <h3>{links[2][1]}</h3>
        <p className="sub">{t("International IQ Test 榜单前十名，数据来自 2025 年该站 1,212,714 名在线测试者。均值按参与者所在国家汇总。", "International IQ Test 榜單前十名，資料來自 2025 年該站 1,212,714 名線上測驗者。平均值依參與者所在國家彙整。", "Top ten in the International IQ Test ranking, based on 1,212,714 people who took its online test in 2025. Averages describe participants from each country.")}</p>
        <dl className="metric-pair country-iq-list" data-testid="iq-country-ranking">
          {countries.map(([name, score]) => <div key={name[2]}><dt>{name[index]}</dt><dd>{score.toFixed(2)}</dd><IqBar value={score / 150 * 100} /></div>)}
        </dl>
        <p className="comparison-note">{t("横条范围为 0～150 IQ 分。", "橫條範圍為 0～150 IQ 分。", "Chart scale 0–150 IQ points.")}</p>
        <p className="comparison-note"><a href={countrySource}>{t("完整榜单 · International IQ Test", "完整榜單 · International IQ Test", "View the full ranking · International IQ Test")}</a></p>
      </section>
      <section className="result-panel profile-panel" id="reasoning-profile">
        <h3>{t("你的推理表现", "你的推理表現", "Your reasoning profile")}</h3>
        <p>{t("可以用这次的作答明细选择一类题来复盘。", "可以用這次的作答明細選擇一類題目來複習。", "Use the answers from this attempt to choose a question type to review.")} {visualPractice}</p>
      </section>
      <section className="result-panel reasoning-card" id="reasoning-breakdown">
        <h3>{t("按推理题型分解", "依推理題型分解", "Breakdown by reasoning type")}</h3>
        {scored.length ? <ul className="breakdown-inline">
          {scored.map((row) => <li className="breakdown-row" key={row.code}>
            <span className="reasoning-label"><span className="reasoning-icon" aria-hidden="true">{row.code === "NPR" ? "#" : "▦"}</span>{row.detail}</span>
            <span className="reasoning-value"><strong>{formatAccuracy(row.accuracy!)}</strong>{t(`答对 ${row.correct} / ${row.total} 题`, `答對 ${row.correct} / ${row.total} 題`, `${row.correct} of ${row.total} correct`)}</span>
            <IqBar value={row.accuracy} />
          </li>)}
        </ul> : <p className="sub">{t("题型明细暂不可用。", "題型明細暫不可用。", "Question-type details are unavailable.")}</p>}
        {distinct && <ul className="reasoning-tips">
          <li><span className="reasoning-icon" aria-hidden="true">✓</span><span><strong>{t("本次正确率最高。", "本次答對率最高。", "Highest accuracy on this attempt.")}</strong> {first.detail}</span></li>
          <li><span className="reasoning-icon" aria-hidden="true">→</span><span><strong>{t("下次练习。", "下次練習。", "Practise next.")}</strong> {last.code === "NPR" ? practice : last.detail}</span></li>
        </ul>}
      </section>
      <section className="result-modules" aria-label={t("解读与下一步", "解讀與下一步", "Interpretation and next steps")}>
        <article className="result-panel" id="score-interpretation">
          <h3>{referenceScore === null ? t("如何解读本次结果", "如何解讀本次結果", "What your result means") : t(`如何解读 ${referenceScore} 分`, `如何解讀 ${referenceScore} 分`, `What your score of ${referenceScore} means`)}</h3>
          <p className="sub">{referenceScore === null ? t("可用本题本的答题正确率和各题型明细复盘本次表现。", "可用本題本的答對率和各題型明細回顧本次表現。", "Use your accuracy and question-type breakdown to review this attempt.") : t("这个分值反映本次作答在题本参考量尺上的位置。", "這個分數反映本次作答在題本參考量尺上的位置。", "Your score describes your position on this form’s reference scale.")}</p>
          <div className="analysis-grid">
            <article><h4>{t("工作中", "工作時", "At work")}</h4><p>{t("发现表格中有重复变化时，先写下可能的规律，再用一行新数据检验。", "發現表格中有重複變化時，先寫下可能的規律，再用一列新資料驗證。", "When a table shows a repeated change, write down the rule you think explains it. Check one row you did not use to form the rule before drawing a conclusion.")}</p></article>
            <article><h4>{t("学习时", "學習時", "While learning")}</h4><p>{practice}</p></article>
          </div>
        </article>
        <article className="result-panel" id="career-exploration">
          <h3>{t("探索分析型职业", "探索分析型職業", "Explore analytical careers")}</h3>
          <p className="sub">
            {sample
              ? t("比较下面三个岗位的日常任务，再用这份测试梳理自己的兴趣和工作偏好。", "比較以下三種工作的日常任務，再用這份測驗整理自己的興趣和工作偏好。", "Compare the daily tasks in these three roles, then explore your interests and work preferences. ")
              : t("探索三个岗位，来自", "探索三個職業，收錄於", "Explore three occupations featured in the ")}
            <a href={displayNavigationPath("/tests/career-planning-and-work-style-test", locale)}>
              {sample
                ? t("做职业规划测试", "做職涯規劃測驗", "Take the career planning test")
                : t("Career94 职业测试样张", "Career94 職涯測驗範例", "Career94 assessment preview")}
            </a>
            {!sample && t("。", "。", ".")}
          </p>
          <ul className="career-list">{careers.map(([slug, name, task]) => <li key={slug}><a href={displayNavigationPath(`/career/jobs/${slug}`, locale)}>{name[index]}<span>{task[index]}</span></a></li>)}</ul>
        </article>
      </section>
    </div>
  </section>;
}
