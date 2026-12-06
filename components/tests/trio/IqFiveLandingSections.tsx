import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { IqReferenceCurveGraphic } from "@/components/result/iq/IqScoreDistribution";
import { iqFivePreviewLinks as links, iqFiveReferenceRows } from "@/lib/iq/landingFivePreview";
import { IqInlineStart } from "./IqInlineStart";
import styles from "./iq-five-landing.module.css";

const columns = ["比较维度", "费马在线测试", "门萨入会测验", "专业韦氏评估"];
const comparisons = [
  ["适用目的", "了解本次综合推理表现", "核对是否符合入会条件", "回答需要专业评估的问题"],
  ["作答方式", "自行在线作答，52 题全卷不限时", "参加门萨组织或认可的受监督测验", "由合资格人员按量表要求个别施测"],
  ["结果怎么读", "免费查看答对题数和正确率，完整报告可按次购买", "按适用测验及当地门萨要求判定资格", "结合量表分数、观察与评估背景解读"],
  ["怎么开始", "直接开始，无需注册或填写邮箱", "到当地门萨查可用测验及预约方式", "联系专业机构确认适用量表与流程"],
];

export function IqHeroReportReference({
  imageSrc = "/images/iq/landing-owner-report-reference.png",
  className = styles.heroReference,
}: { imageSrc?: string; className?: string } = {}) {
  return <aside className={className} id="scored-report-example" aria-label="结果报告预览">
    <Link href="/zh/reports/samples/iq52" aria-label="查看当前 52 题报告样张">
      <Image src={imageSrc} alt="历史 40 题英文报告截图，展示参考分 93、钟形曲线和题型表现" width={1169} height={1280} sizes="(max-width: 760px) 90vw, 460px" unoptimized />
    </Link>
    <div><small>报告界面示例 · 历史 40 题英文版</small><Link href="/zh/reports/samples/iq52">查看 52 题报告样张 <ArrowRight size={16} aria-hidden /></Link></div>
  </aside>;
}

export function IqFiveInlineQuestion({ takeHref }: { takeHref: string | null }) {
  return <div className={styles.content} data-iq-five-preview>
    <section id="try" className={styles.section} aria-labelledby="iq-try-title">
      <div className={styles.head}>
        <h2 id="iq-try-title">直接从第一题开始</h2>
        <p>前三题在本页完成，选完第三题就进入专注答题页。这里的作答计入 52 题，已有进度可接着做。</p>
      </div>
      {takeHref ? <IqInlineStart takeHref={takeHref} /> : <p role="status">作答入口暂不可用。</p>}
    </section>

  </div>;
}

export function IqFiveReferenceScale() {
  return <div className={styles.module} id="iq-scale">
      <div className={styles.scaleGrid}>
        <figure className={styles.chart}>
          <IqReferenceCurveGraphic fraction={null} ticks={[55, 70, 85, 100, 115, 130, 145]} axisLabel="IQ 量尺" verticalLabel="理论相对频率" label="均值 100、标准差 15 的正态量尺示意" />
          <figcaption>理论正态量尺 · 平均值 100 · 标准差 15</figcaption>
        </figure>
        <div className={styles.tableBox}>
          <table className={styles.table}>
            <caption>理论正态模型上的 IQ 分数、百分位与上尾比例</caption>
            <thead><tr><th scope="col">IQ 分数</th><th scope="col">约第几百分位</th><th scope="col">达到该分及以上</th></tr></thead>
            <tbody>{iqFiveReferenceRows.map(([score, percentile, tail]) => <tr key={score} data-highlight={score === 120 || undefined}>
              <th scope="row">{score}</th><td>{percentile}</td><td>{tail}%</td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
  </div>;
}

export function IqFiveComparison() {
  return <div className={styles.module} id="assessment-options">
      <div className={styles.tableBox}>
        <table className={`${styles.table} ${styles.compare}`}>
          <caption>费马在线测试、门萨入会测验与专业韦氏评估对照</caption>
          <thead><tr>{columns.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{comparisons.map(([heading, ...cells]) => <tr key={heading}>
            <th scope="row">{heading}</th>{cells.map((cell, i) => <td key={columns[i+1]}><span className={styles.cellLabel} aria-hidden>{columns[i+1]}</span>{cell}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p className={styles.sources}><a href={links.mensa}>门萨入会要求</a><a href={links.wechsler}>Pearson 韦氏成人量表说明</a></p>
  </div>;
}

export function IqFiveMethod({ additional, start }: { additional?: ReactNode; start?: ReactNode }) {
  return <div className={styles.content}>
    <section id="trio-method" className={styles.method} aria-labelledby="iq-method-title">
      <div className={styles.head}>
        <h2 id="iq-method-title">计分与结果边界</h2>
        <p>答对题数、正确率和设计参考分各回答不同的问题。复盘这次表现时，先从答对几题开始。</p>
      </div>
      <div className={styles.methodGrid}>
        <article><h3>费马 52 题的正确率</h3><p className={styles.formula}>答对题数 ÷ 52 × 100%</p><p>每题答对得 1 分，答错得 0 分。答对 34 题，正确率约为 65.4%。报告里的设计参考分使用本题本的另外一套换算。</p></article>
        <article><h3>通用量尺的计算示例</h3><p className={styles.formula}>IQ = 100 + 15 × z</p><p>标准分 z = +1.00 时，均值 100、标准差 15 的量尺上是 115。跨测验比较前，先核对量尺采用的标准差、施测条件及参考样本。</p></article>
        <article><h3>什么时候需要专业评估？</h3><p>设备、环境和熟悉程度都会影响单次表现。专业评估会结合适用常模、测量误差与实际情况解读结果。费马设计参考分用于理解本次题本表现。</p></article>
      </div>
      <p className={styles.provenance}>本题本有 8 道题获 AREALME 授权使用。年龄、性别和目前的主要状态均为选填，不参与计分。</p>
      <div className={styles.related}><Link href={links.methods}>深入了解线上分数的读法 <ArrowRight size={16} aria-hidden /></Link><Link href={links.history}>探索 Cox 历史人物档案 <ArrowRight size={16} aria-hidden /></Link></div>
      {additional}
      {start && <div className={styles.closing}>{start}</div>}
    </section>
  </div>;
}
