import Link from "next/link";
import { career94SyntheticInterest, career94SyntheticProfile } from "@/lib/career/career94SyntheticSample";
import { buildCareer94Report } from "@/components/career/result-v2/reportData";
import { conditions, styles as workStyles } from "@/components/career/result-v2/model";
import { career94ZhFlagship } from "@/content/tests/flagship/career94/zh";
import styles from "./career94-flagship.module.css";

const axisLabels = ["现实型", "研究型", "艺术型", "社会型", "企业型", "常规型"];

export function Career94SampleScores({ labels }: { labels: readonly string[] }) {
  const { scores } = career94SyntheticInterest();
  return <ul className={styles.scores}>
    {scores.map(({ axis, score }, index) => {
      return <li key={axis} data-score-axis={axis}>
        <span>{axis} {labels[index]}</span><span className={styles.track} aria-hidden="true">
          <span style={{ width: `${score}%` }} />
        </span><b>{score}</b>
      </li>;
    })}
  </ul>;
}

export async function Career94SyntheticReport() {
  const profile = career94SyntheticProfile();
  const [free, deep] = await Promise.all([
    buildCareer94Report("synthetic-ira", profile, { deep: false }),
    buildCareer94Report("synthetic-ira", profile, { deep: true }),
  ]);
  if (free.kind !== "free" || deep.kind !== "deep") throw new Error("Unexpected Career94 sample report type.");

  const { code, tie } = career94SyntheticInterest();

  return <main className={styles.page} data-career94-synthetic>
    <div className={styles.sampleHero}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Career94 公开样张 · 虚构案例</p>
        <h1><span>职业兴趣与工作方式</span><span>报告样张</span></h1>
        <p>一位从事质量与流程分析约四年的人，想比较运筹分析与工业工程。下面展示同一套 94 题虚构作答的免费报告与可选深度示例。</p>
        <ul className={styles.sampleOverview} aria-label="样张摘要">
          <li><strong>{code} · {tie.join("/")} 并列</strong><span>最想做的是研究分析与实际验证</span></li>
          <li><strong>工时可预期 · 收入稳定</strong><span>两项条件重视度各 100</span></li>
          <li><strong>不能接受固定夜班</strong><span>先向招聘方核对班次与交接</span></li>
        </ul>
        <Link className={styles.primary} href="/zh/tests/career-planning-and-work-style-test">返回免费职业测试</Link>
      </div>
    </div>
    <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="sample-free">
      <div className={`${styles.split} ${styles.reportSplit}`}>
        <div>
          <h2 id="sample-free">免费完整兴趣报告</h2>
          <p>研究型 I 最高，现实型 R 次之。样张显示这位作答者喜欢分析问题，也愿意动手验证。A 和 C 并列，分别试着把成果画成说明图、整理成可复查的表，再看哪项更想多做一次。</p>
          <h3>按兴趣生成的初步职业候选</h3>
          <ul className={styles.resultLinks}>{free.directions.map(role => <li key={role.slug}>
            <Link href={`/zh/career/jobs/${role.slug}`}>{role.name}</Link>
          </li>)}</ul>
        </div>
        <div className={styles.sampleResult}>
          <div className={styles.code}><strong>{code}</strong><span>{tie.join("/")} 并列 · 0–100</span></div>
          <Career94SampleScores labels={axisLabels} />
        </div>
      </div>
    </section>
    <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="sample-deep">
      <h2 id="sample-deep">可选深度报告示例</h2>
      <p>以下分项来自同一套虚构作答。真实作答后，深度报告按次自愿解锁，有解锁报价时，中国大陆人民币标价为 ¥2.99，实价以结果页为准。</p>
      <div className={`${styles.cards} ${styles.two}`}>
        <section className={styles.card}><h3>五项工作方式偏好</h3>
          <dl>{workStyles.map(axis => <div key={axis.id}><dt>{axis.name}</dt><dd>{profile.axes.style[axis.id].score}</dd></div>)}</dl>
          <p>选择工作方法的自由度为 75，任务切换频率为 25。可以追问任务是否集中安排，以及方法由谁决定。</p>
        </section>
        <section className={styles.card}><h3>六项工作条件重视度</h3>
          <dl>{conditions.map(axis => <div key={axis.id}><dt>{axis.name}</dt><dd>{profile.axes.value[axis.id].score}</dd></div>)}</dl>
          <p>工时可预期和收入稳定均为 100。从岗位公告确认排班方式，再问招聘方收入构成和常规变动。</p>
        </section>
      </div>
      <h3>深度报告的岗位核对示例</h3>
      <p>同一套作答在深度示例中给出以下岗位。先查任务与入门背景，再向具体团队核对班次。</p>
      <ul className={styles.resultLinks}>{deep.directions.filter(role => role.lane === "A" || role.lane === "B").map(role => <li key={role.slug}>
        <Link href={`/zh/career/jobs/${role.slug}`}>{role.name}</Link>
      </li>)}</ul>
      <h3>现实约束与编辑试做对照</h3>
      <p>这位作答者无法接受固定夜班。下列两条是为案例选取的探索方向；工作地点、值班安排和收入由具体招聘单位确认。</p>
      <div className={`${styles.cards} ${styles.two}`}>
        <article className={styles.card}><h3>运筹分析师</h3><p>写出人员与班次约束，比较两套安排。追问临时排班请求有多少、何时需要响应。</p><Link href="/zh/career/jobs/operations-research-analysts">查看运筹分析师档案</Link></article>
        <article className={styles.card}><h3>工业工程师</h3><p>画流程并找出一项瓶颈。追问需要随线观察的班次，以及现场改善与报告各占多长时间。</p><Link href="/zh/career/jobs/industrial-engineers">查看工业工程师档案</Link></article>
      </div>
      <h3>七天行动</h3>
      <ol className={styles.reportPlan}>
        <li>第 1–2 天从两份岗位公告摘出任务与工时。</li>
        <li>第 3–4 天用虚构交接数据做一张排班约束表。</li>
        <li>第 5 天问一位从业者夜班频率和入门要求。</li>
        <li>第 6–7 天记录两个核实到的事实，再决定保留哪个方向。</li>
      </ol>
      <Link href={career94ZhFlagship.start.href} className={styles.primary}>{career94ZhFlagship.start.label}</Link>
    </section>
  </main>;
}
