import { jobIconPaths } from "./jobIconPaths";
import { ArrowRight, Calculator, Check, CodeXml, GraduationCap, Headset, Wrench } from "lucide-react";
import iq from "@/components/tests/trio/iq-an-landing.module.css";
import type { Language } from "./i18n";
import s from "./job-opening.module.css";

export type JobOpening = { action: string; intro: string; facts: string[]; sampleLabel?: string };

const labels = {
  zh: {
    crumb: "面包屑", home: "首页", tests: "全部测评", title: "AI 职业替代测试",
    heading: "AI 能接手哪些任务，哪些还得你来？",
    columns: ["职业示例", "AI 辅助提速", "由你把关"],
    rows: [
      ["会计", "筛出疑似重复账目", "核实是否重复入账"],
      ["程序员", "生成测试用例", "评估上线风险"],
      ["教师", "编写不同难度的练习", "判断学生卡在哪一步"],
      ["维修工", "归纳故障记录", "现场排查故障原因"],
      ["客服", "起草回复", "处理退款争议"],
    ],
    hint: "回想最近四周，选择日常任务最接近的职业。", clear: "清空搜索",
  },
  "zh-TW": {
    crumb: "麵包屑", home: "首頁", tests: "所有測驗", title: "AI 職業取代測驗",
    heading: "哪些工作能交給 AI，哪些還得靠你？",
    columns: ["職業範例", "AI 協助提速", "由你把關"],
    rows: [
      ["會計", "找出疑似重複帳目", "確認是否重複入帳"],
      ["工程師", "產生測試案例", "評估上線風險"],
      ["教師", "設計不同難度的練習", "判斷學生卡在哪一步"],
      ["維修員", "彙整故障紀錄", "到場查明故障原因"],
      ["客服", "草擬回覆", "處理退款爭議"],
    ],
    hint: "回想最近四週，選擇日常工作內容最接近的職業。", clear: "清除搜尋",
  },
  en: {
    crumb: "Breadcrumb", home: "Home", tests: "All tests", title: "AI Job Risk Test",
    heading: "Which tasks can AI take off your plate?",
    columns: ["Role", "AI can speed up", "Your call"],
    rows: [
      ["Accountant", "Flagging duplicates", "Verify each entry"],
      ["Developer", "Writing test cases", "Assess release risks"],
      ["Teacher", "Drafting exercises", "Spot learning gaps"],
      ["Technician", "Sorting fault logs", "Diagnose on site"],
      ["Support", "Drafting replies", "Resolve refund disputes"],
    ],
    hint: "Choose the job closest to what you did over the past four weeks.", clear: "Clear search",
  },
};

export const jobLabels = (locale: Language) => labels[locale];

const roles = [Calculator, CodeXml, GraduationCap, Wrench, Headset];

export function JobHero({ locale, opening, question, onExample }: {
  locale: Language; opening: JobOpening; question: string; onExample?: () => void;
}) {
  const t = labels[locale];
  return (
    <header className={iq.hero + " " + s.banner} data-testid="entry-hero">
      <div className={iq.wrap}>
        <nav aria-label={t.crumb}>
          <a href={locale === "zh" ? "/" : `/${locale}`}>{t.home}</a><span>/</span>
          <a href={`/${locale}/tests`}>{t.tests}</a><span>/</span>
          <span aria-current="page">{t.title}</span>
        </nav>
        <div className={iq.heroGrid}>
          <div>
            <h1 className={iq.iqHeadline} data-testid="entry-h1">{t.title} <span>{question}</span></h1>
            <p className={iq.heroIntro}>{opening.intro}</p>
            <div className={iq.iqActions}>
              <button type="button" className={iq.cta} onClick={() => {
                const panel = document.getElementById("job-find");
                panel?.scrollIntoView({ block: "start" });
                panel?.querySelector("input")?.focus({ preventScroll: true });
              }}>{opening.action}<ArrowRight size={18} /></button>
              <button type="button" disabled={!onExample} onClick={onExample}>
                {opening.sampleLabel ?? "查看会计示例"}<ArrowRight size={16} />
              </button>
            </div>
            <div className={iq.trust}>{opening.facts.map(fact =>
              <span key={fact}><Check size={15} aria-hidden />{fact}</span>)}</div>
          </div>
          <figure className={s.flow}>
            <figcaption>{t.heading}</figcaption>
            <ul>
              {(["ChatGPT", "Claude", "DeepSeek"] as const).map(name => (
                <li key={name}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" fillRule="evenodd" d={jobIconPaths[name]} />
                  </svg>
                  {name}
                </li>
              ))}
            </ul>
            <svg className={s.streams} viewBox="0 0 480 44" preserveAspectRatio="none" aria-hidden="true" fill="none">
              {["M80 3 C80 33 240 5 240 38", "M240 3 V38", "M400 3 C400 33 240 5 240 38"].map((d,i) => (
                <g key={d} stroke={["#64e4c3", "#ffac83", "#80baff"][i]}>
                  <path d={d} strokeWidth="7" opacity=".1" />
                  <path d={d} strokeWidth="1.5" />
                  <circle cx={80+i*160} cy="3" r="2.5" fill="white" />
                </g>
              ))}
              <path d="M234 33 L240 39 246 33" stroke="white" strokeWidth="2" />
            </svg>
            <table aria-label={t.heading}>
              <thead><tr>{t.columns.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
              <tbody>
                {t.rows.map(([role, assist, decision], i) => {
                  const Icon = roles[i];
                  return (
                    <tr key={role}>
                      <th scope="row"><Icon size={17} aria-hidden />{role}</th>
                      <td>{assist}</td>
                      <td>{decision}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </figure>
        </div>
      </div>
    </header>
  );
}
