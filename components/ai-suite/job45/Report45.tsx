import type { ContentLocale } from "@/lib/i18n/locales";
import { translator, type JobCopy } from "./i18n";
import { useState, useRef } from "react";
import {
  Download,
  RefreshCcw,
  ArrowUpRight,
  Printer,
  CheckCircle2,
  Edit3,
} from "lucide-react";
import {
  calculate,
  order,
  getQuestion,
  branch,
  labels,
  roundParts,
  type Answers,
  type Task,
  type Form,
} from "./model";
type Props = {
  locale: ContentLocale; native?: JobCopy;
  name: string;
  slug: string;
  selected: Task[];
  a: Answers;
  u: number;
  exact: boolean;
  demo: boolean;
  reset: () => void;
  jump: (n: number) => void;
};
const actions = (
  tr: ReturnType<typeof translator>,
): Record<Form, [string, string, string]> => ({
  D: [
    tr("整理字段、列出不一致的记录"),
    tr("回到原始资料，核对异常原因"),
    tr("AI 可以先整理记录，差异要由你解释"),
  ],
  W: [
    tr("先列提纲或生成待检查的第一稿"),
    tr("核对事实与约束，再决定是否交付"),
    tr("初稿可以先交给 AI，交付标准由你定"),
  ],
  R: [
    tr("整理证据，找出需要进一步核查的地方"),
    tr("对照独立依据，判断例外和错误"),
    tr("AI 能找出疑点，结论还得由你核实"),
  ],
  C: [
    tr("准备问题清单，整理沟通记录"),
    tr("确认真实意图，谈妥分歧和承诺"),
    tr("AI 可以帮你做准备，谈成共识还要靠你"),
  ],
  F: [
    tr("仅辅助整理准备资料和记录"),
    tr("实际操作、现场判断和确认由人完成"),
    tr("现场工作仍靠你，AI 可以帮忙准备资料"),
  ],
  S: [
    tr("整理待审材料和备选方案"),
    tr("保留最终决定、授权与签字责任"),
    tr("AI 能整理依据，最终决定仍由你负责"),
  ],
});
const colors = ["#4da6ff", "#f6bb56", "#40ceb5", "#93a4c1"];
function Radar({
  values,
  locale, native,
}: {
  locale: ContentLocale; native?: JobCopy;
  values: (number | null)[];
}) {
  const tr = translator(locale,native);
  const xy = (i: number, n: number) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 3;
    return [
      135 + ((88 * n) / 3) * Math.cos(angle),
      114 + ((88 * n) / 3) * Math.sin(angle),
    ];
  };
  const target = values.map((v, i) => xy(i, v ?? 0));
  return (
    <div className="j45-radar">
      {values.includes(null) ? (
        values.map((v, i) => (
          <p key={i}>
            {[tr("流程实践"), tr("独立核验"), tr("职责拓展")][i]}　
            <b>{v === null ? tr("暂无样本") : v + "/3"}</b>
          </p>
        ))
      ) : (
        <svg
          viewBox="0 0 270 205"
          role="img"
          aria-label={[tr("流程实践"), tr("独立核验"), tr("职责拓展")]
            .map((n, i) => n + values[i] + tr("分"))
            .join("，")}
        >
          {[1, 2, 3].map((r) => (
            <polygon
              key={r}
              fill="#1f589306"
              stroke="#b5c8dc"
              points={[0, 1, 2].map((i) => xy(i, r).join(",")).join(" ")}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <line
              key={i}
              x1="135"
              y1="114"
              x2={xy(i, 3)[0]}
              y2={xy(i, 3)[1]}
              stroke="#bfd1e6"
            />
          ))}
          <polygon
            points={target.map((p) => p.join(",")).join(" ")}
            fill="#1586fa38"
            stroke="#146eda"
            strokeWidth="2"
          />
          {target.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#1265cb" />
          ))}
          <g fill="#173465" fontSize="13" textAnchor="middle" fontWeight="600">
            <text x="135" y="15">
              {tr("流程实践")} {values[0]}/3
            </text>
            <text x="216" y="182">
              {tr("独立核验")} {values[1]}/3
            </text>
            <text x="54" y="182">
              {tr("职责拓展")} {values[2]}/3
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}
export function Report45({
  locale, native,
  name,
  slug,
  selected,
  a,
  u,
  exact,
  demo,
  reset,
  jump,
}: Props) {
  const tr = translator(locale,native),
    action = actions(tr);
  const card = useRef<HTMLDivElement>(null);
  const [saving, save] = useState(false),
    [message, notice] = useState("");
  const [confirmed, confirm] = useState(false);
  const { w, parts, point, low, high, range, type, near, conflicts, ready } =
    calculate(selected, u, a);
  const ids = order(a);
  const durations = roundParts([...parts, Math.max(0, u)]);
  const groups = roundParts([
    w[0] + w[1],
    w[2],
    w[3] + w[4] + w[5],
    Math.max(0, u),
  ]);
  const sorted = selected
    .map((t, i) => ({ ...t, duration: durations[i], kind: t.kind as Form }))
    .sort((x, y) => y.duration - x.duration);
  const lead = sorted[0],
    allowed = a[12] === 0,
    serious = a[9] >= 2;
  const accounting =
    slug === "accountants-and-auditors" &&
    lead.kind === "D" &&
    selected.some((t) => t.id === "t1" && t.kind === "D");
  const title = conflicts.length
    ? tr("有两处回答需要一起看")
    : !point
      ? tr("先看已描述的工作分工")
      : a[12] === 3
        ? tr("先保留人工流程，明确谁来核查")
        : a[12] === 2
          ? tr("仅用虚构材料练习，实际工作由人完成")
          : a[12] === 4
            ? tr("先确认使用权限，再考虑哪些工作交给工具")
            : accounting
              ? tr("对账可以先筛差异，原因仍要你判断")
              : action[lead.kind][2];
  const permission = [
    tr("仅使用已批准的工具和材料。"),
    tr("仅限获准的环境和材料，请先确认范围。"),
    tr("只用虚构样本练习，不输入真实工作资料。"),
    tr("当前工作明确禁用 AI，请保留人工流程。"),
    tr("使用权限还不清楚，先确认范围，不输入真实材料。"),
  ][a[12]];
  const warning = [
    !allowed ? permission : "",
    serious
      ? a[9] === 3
        ? tr("差错后果严重，交付前须由指定责任人复核。")
        : a[9] === 4
          ? tr("差错影响待确认，先保留人工复核。")
          : tr("重要成果需人工复核后再交付。")
      : "",
    a[8] === 3 || w[5] > 0 ? tr("正式决定和签字仍由授权人负责。") : "",
  ]
    .filter(Boolean)
    .join(" ");
  const advice =
    a[12] === 3
      ? tr("整理一份人工核对清单，写清一处容易漏掉的错误和复核人。")
      : a[12] === 4
        ? tr("列出这项工作需要的材料，向负责人确认允许使用的工具和资料范围。")
        : a[12] === 2
          ? tr("用一份完全虚构的样本练习识别错误，不带入真实资料。")
          : a[9] === 3
            ? tr("和指定复核人核对一次交付条件，记录哪一步必须由人确认。")
            : accounting
              ? tr(
                  "找一笔已经查明的差异，写下原始凭证、判断理由和最终处理。请同事只看这份记录复核一次。",
                )
              : ready[1] === null || ready[1] < 2
                ? tr(
                    "挑一个已知错误的样本，写下怎样用原始资料或独立测试发现它。下次交付前按这份清单复核。",
                  )
                : ready[0] === null || ready[0] < 2
                  ? tr(
                      "挑一份获准练习的样本，记录原流程与工具辅助后的总耗时，把核查和返工一起算进去。",
                    )
                  : ready[2] === null || ready[2] < 2
                    ? tr(
                        "请熟悉这项工作的同事带你复盘一个例外，独立写出判断依据，请对方指出遗漏。",
                      )
                    : tr(
                        "把最近一次处理的复杂例外整理成前后对照，给团队留下一条可重复使用的检查标准。",
                      );
  const strength = [
    tr("只有现场的人能确认实际条件与执行结果。"),
    tr("有些细节不在说明书里，需要你结合经历判断。"),
    tr("日常出现的例外，需要你决定哪些规则仍然适用。"),
    tr("能否争取到对方的理解与同意，取决于实际沟通。"),
    tr("对最终结果的取舍与批准，需要明确的责任人。"),
    tr("一旦漏错代价很大，复核不能省略。"),
  ];
  const insights = strength
    .map((s, i) => ({ s, i, n: a[i + 4] }))
    .filter((r) => r.n >= 2 && r.n < 4)
    .sort((x, y) => y.n - x.n || x.i - y.i)
    .slice(0, 2);
  const stage = [
    tr("尚未观察到团队采用"),
    tr("团队正在试点"),
    tr("团队已经常规使用"),
    tr("部分流程已自动运行"),
    tr("独立工作者的客户观察"),
    tr("团队采用情况待确认"),
  ][a[13]];
  const context =
    branch(a) === "团队"
      ? a[10] < 2 && a[11] === 0
        ? tr("你同时观察到交付门槛降低和同类投入减少。优先练习处理例外。")
        : a[10] === 2 && [1, 2].includes(a[11])
          ? tr("准备工作加快了，团队把时间用于更多或更复杂的交付。")
          : a[10] < 2
            ? tr("你观察到新人需要的帮助变少了。留意哪些交付仍要你核验。")
            : tr("从最近发生的变化判断下一步，不用团队进度给个人能力打分。")
      : branch(a) === "独立"
        ? tr("以下只反映你接触过的客户和项目。")
        : tr("以下是你看到的招聘或项目变化，不能由此判断所在单位会如何用人。");
  const score = (i: number) =>
    point
      ? String(Math.round(low[i]))
      : range
        ? Math.round(low[i]) === Math.round(high[i])
          ? String(Math.round(low[i]))
          : Math.round(low[i]) + "–" + Math.round(high[i])
        : "—";
  const exportCard = async () => {
    if (!card.current || saving) return;
    save(true);
    notice("");
    const clone = card.current.cloneNode(true) as HTMLElement;
    const temp = document.createElement("div");
    temp.style.cssText =
      "position:fixed;left:-4000px;top:0;width:520px;pointer-events:none";
    temp.setAttribute("aria-hidden", "true");
    clone.style.margin = "0";
    clone.style.borderRadius = "0";
    temp.append(clone);
    card.current.parentElement?.append(temp);
    try {
      const { toBlob } = await import("html-to-image");
      await clone.querySelector("img")?.decode();
      await document.fonts.ready;
      const blob = await toBlob(clone, {
        pixelRatio: 3,
        fontEmbedCSS: "",
        backgroundColor: "#081e40",
      });
      if (!blob) throw Error();
      const url = URL.createObjectURL(blob),
        link = document.createElement("a");
      link.href = url;
      link.download = tr("费马测试-职业AI影响.png");
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      notice(tr("已生成分享卡"));
    } catch {
      notice(tr("图片导出失败，请重试或打印报告。"));
    } finally {
      temp.remove();
      save(false);
    }
  };
  return (
    <article className="j45-report" data-testid="job-result-panel">
      <div className="j45-nav">
        <button onClick={reset}>
          <RefreshCcw size={15} />
          {tr("重新测试")}
        </button>
        <span>{message}</span>
        {!native && <><button onClick={() => window.print()}>
          <Printer size={16} />
          {tr("打印")}
        </button>
        <button
          className="j45-save"
          data-testid="job-btn-export-card"
          disabled={saving}
          onClick={exportCard}
        >
          <Download size={16} />
          {saving ? tr("生成中") : tr("保存结果卡")}
        </button></>}
      </div>
      <div className="j45-card" ref={card}>
        <div className="j45-card-inner">
          <div className="j45-brand">
            <b>{tr("费马测试")}</b> {tr("AI 职业替代测试")}
            <i />
            {demo ? tr("示例答卷") : tr("个人结果")}
          </div>
          <div className="j45-title">
            <div>
              <div className="j45-tag">
                {name}　/　{tr(type)}
              </div>
              <h1>{title}</h1>
            </div>
            <div className="j45-numbers">
              {[tr("AI 能帮多少"), tr("人工依赖")].map((v, i) => (
                <div key={v}>
                  <span>{v}</span>
                  <strong data-axis={i}>{score(i)}</strong>
                </div>
              ))}
            </div>
          </div>
          <div className="j45-grid">
            <div className="j45-portrait">
              <picture>
                <img
                  width="300"
                  height="300"
                  src="/ai-suite/job-tasks/portrait.jpg"
                  alt={tr("职场人与 AI 助手一起检查文件")}
                />
              </picture>
              <b>
                {u < 0
                  ? tr("所选工作")
                  : u > 0
                    ? tr("已描述") + (100 - u) + tr("% 工时")
                    : selected.length + tr("项主要工作")}
              </b>
            </div>
            <div className="j45-mix">
              <h3>
                {u < 0
                  ? tr("已选任务内部比例")
                  : exact
                    ? tr("你的工时分配")
                    : tr("一周工时估算")}
              </h3>
              {groups.map((v, i) =>
                i === 3 && !v ? null : (
                  <div key={i}>
                    <div>
                      <span>
                        {
                          [
                            tr("整理与起草"),
                            tr("分析与复核"),
                            tr("沟通、现场与决定"),
                            tr("尚未分类"),
                          ][i]
                        }
                      </span>
                      <b>{v}%</b>
                    </div>
                    <div className="j45-track">
                      <i style={{ width: v + "%", background: colors[i] }} />
                    </div>
                  </div>
                ),
              )}
              <small>{tr("工时占比不等于可节省的时间。")}</small>
            </div>
            <div className="j45-plot">
              <h3>{tr("我的工作坐标")}</h3>
              {point ? (
                <>
                  <span>{tr("人工依赖 ↑")}</span>
                  <div
                    className="j45-plane"
                    role="img"
                    aria-label={
                      tr("AI 能帮多少") + score(0) + tr("人工依赖") + score(1)
                    }
                  >
                    <b style={{ left: low[0] + "%", bottom: low[1] + "%" }}>
                      ✦
                    </b>
                  </div>
                  <span>{tr("AI 能帮多少 →")}</span>
                </>
              ) : (
                <p>
                  {conflicts.length
                    ? tr("请核对任务与回答后再看坐标。")
                    : range
                      ? tr("部分答案不确定，仅展示估计范围。")
                      : tr("补全主要工时后再看坐标。")}
                </p>
              )}
            </div>
          </div>
          {warning && <div className="j45-alert">{warning}</div>}
          <div className="j45-caption">
            <span>
              {tr(
                "两项满分均为 100 分。左边分数越高，越多工作环节适合 AI 协助。右边分数越高，越需要你亲自处理。分数不代表失业概率。",
              )}
            </span>
            <b>FermatMind</b>
          </div>
        </div>
      </div>
      {conflicts.length > 0 && (
        <section className="j45-block" role="alert">
          <h2>{tr("核对分工")}</h2>
          {conflicts.map((c) => (
            <p key={c}>{tr(c)}</p>
          ))}
          <button onClick={() => jump(2)}>{tr("修改工时或动作")}</button>　
          <button onClick={() => confirm(true)}>{tr("确实如此")}</button>
          {confirmed && (
            <p>{tr("已保留你的说明。两项描述不同，报告只展示任务分工。")}</p>
          )}
        </section>
      )}
      <section className="j45-block">
        <div className="j45-head">
          <span>{tr("01　/　工作分工")}</span>
          <button onClick={() => jump(2)}>
            <Edit3 size={14} />
            {tr("调整工作")}
          </button>
        </div>
        <h2>
          {a[12] === 3
            ? tr("哪些环节需要你亲自确认？")
            : tr("AI 能帮到哪一步？")}
        </h2>
        <p>
          {accounting
            ? tr(
                "两笔金额相同，究竟是重复入账，还是两笔不同的交易？规则匹配可以先列出疑点，你需要查原始凭证。",
              )
            : tr("你选的工作中，「") +
              lead.title +
              (native?.quoteClose ?? (locale === "en" ? "”" : "」")) +
              (sorted[1]?.duration === lead.duration
                ? tr("是耗时最多的任务之一。")
                : tr("占用时间最多。")) +
              (a[12] === 3 ? "" : permission)}
        </p>
        <div className="j45-table">
          <div className="j45-row j45-th">
            <b>{tr("你在做的事")}</b>
            <b>{a[12] === 3 ? tr("工作范围") : tr("AI 可以帮你做的事")}</b>
            <b>{tr("仍由人负责")}</b>
          </div>
          {sorted.map((t) => (
            <div className="j45-row" key={t.id}>
              <div>
                <strong>{t.title}</strong>
                <small>
                  {tr(labels[t.kind])} · {t.duration}%
                  {u < 0 ? tr("（已选内）") : ""}
                </small>
              </div>
              <div>
                <small>{a[12] === 3 ? tr("工作范围") : tr("可辅助环节")}</small>
                {a[12] === 3
                  ? tr("按人工流程处理")
                  : t.kind === "F" || t.kind === "S"
                    ? action[t.kind][0]
                    : t.aid || action[t.kind][0]}
              </div>
              <div>
                <small>{tr("人工责任")}</small>
                {t.human || action[t.kind][1]}
              </div>
            </div>
          ))}
        </div>
        {insights.length > 0 && (
          <div className="j45-priority">
            <h3>{tr("为什么还需要你？")}</h3>
            {insights.map(({ s, i }) => (
              <div key={i}>
                <b>
                  {
                    [
                      tr("现场工作"),
                      tr("经验判断"),
                      tr("处理例外"),
                      tr("信任沟通"),
                      tr("决策责任"),
                      tr("错误后果"),
                    ][i]
                  }
                </b>
                <span>{s}</span>
              </div>
            ))}
          </div>
        )}
        <p className="j45-foot">
          {tr("职业资料提供工作示例，具体分工按你确认的动作和实际权限判断。")}
          {point && near ? tr("当前坐标接近分界，建议优先看分项。") : ""}
        </p>
      </section>
      <section className="j45-block">
        <div className="j45-head">
          <span>{tr("02　/　准备情况")}</span>
        </div>
        <div className="j45-two">
          <div>
            <h2>{stage}</h2>
            <p>{context}</p>
            {[10, 11]
              .filter((k) => ids.includes(k))
              .map((k) => (
                <div className="j45-observe" key={k}>
                  <small>{k === 10 ? tr("交付门槛") : tr("需求变化")}</small>
                  <b>{tr(getQuestion(k, a)[1][a[k]])}</b>
                </div>
              ))}
          </div>
          <Radar native={native} locale={locale} values={ready} />
        </div>
        <div className="j45-action">
          <CheckCircle2 />
          <div>
            <b>{tr("这周，先做这一件事")}</b>
            <p>{advice}</p>
          </div>
        </div>
        <details>
          <summary>
            {tr("查看")}
            {ids.length} {tr("项回答与计算依据")}
          </summary>
          <p>
            {tr(
              "工时按占大头、常规、少量的 3:2:1估算，可自行调整。整理、起草、分析、沟通、现场、签字的基底系数依次为90、85、65、30、0、0。“AI 能帮多少”由 60% 任务基底和 40%工作条件组成，沟通仅计三成准备环节。人工依赖取现场与认知责任中较强项，再加较弱项的20%，最高 100。分区使用未取整值，50 为参考分界，前后 5分不固定归类。两轴均为试测指标。",
            )}
          </p>
          {ids.map((k, i) => (
            <button className="j45-review" key={k} onClick={() => jump(i + 3)}>
              <span>
                {i + 1}. {tr(getQuestion(k, a)[0])}
                <b>{tr(getQuestion(k, a)[1][a[k]])}</b>
              </span>
              <Edit3 size={16} />
            </button>
          ))}
        </details>
      </section>
      {!native && <section className="j45-links">
        {[
          [
            slug ? "/zh/career/jobs/" + slug : "/zh/career/jobs",
            tr("了解职业"),
          ],
          ["/zh/career/compare", tr("比较两个职业")],
          ["/zh/tests/career-planning-and-work-style-test", tr("职业规划测试")],
          [
            "/zh/tests/holland-career-interest-test-riasec",
            tr("霍兰德职业兴趣"),
          ],
        ].map(([href, t]) => (
          <a key={href} href={href.replace("/zh/", "/" + locale + "/")}>
            {t}
            <ArrowUpRight size={16} />
          </a>
        ))}
      </section>}
    </article>
  );
}
