"use client";
import { createContext, useContext, useCallback, useEffect, useState, useRef } from "react";
import {
  RotateCcw,
  ArrowRight,
  Check,
  Search, X, Calculator, CodeXml, Zap, HeartPulse, Scale, ChartColumn,
  ChevronRight,
  ChartNoAxesCombined,
} from "lucide-react";
import type { DirectoryRow } from "../JobLookup";
import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import type { ContentLocale } from "@/lib/i18n/locales";
import { formDraftKey } from "@/lib/i18n/formCopy";
import { translator, type JobCopy } from "./i18n";
type JobFile = { rows: string[][]; duties: string[]; shared?: boolean };
import {
  answer,
  order,
  getQuestion,
  forms,
  labels,
  adjust,
  portions,
  roundParts,
  type Task,
  type Form,
  type Answers,
} from "./model";
import { InlineTakeContext } from "@/components/quiz/AssessmentSiteFrame";
import { taskLabel } from "./taskLabels";
import { localizedPreset } from "./presets";
import top from "./top.json";
import { Report45 } from "./Report45";
import "./style.css";
import { ImmersiveTakeLayout } from "@/components/quiz/immersive/ImmersiveTakeLayout";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import take from "@/components/quiz/AssessmentTake.module.css";
import { JobHero, jobLabels, type JobOpening } from "./JobHero";
const hotIcons = [Calculator, CodeXml, Zap, HeartPulse, Scale, ChartColumn];
const reviewed: Record<string, (string | string[])[]> = top;
const options = (tr: ReturnType<typeof translator>) => [
  tr("按规则整理数据或核对记录"),
  tr("起草文档、方案或代码"),
  tr("分析原因、查错与复核"),
  tr("协调分歧、服务客户或带团队"),
  tr("到场操作或亲自提供服务"),
  tr("作最终决定或正式签字"),
];
const hot = [
  "accountants-and-auditors",
  "computer-programmers",
  "electricians",
  "registered-nurses",
  "lawyers",
  "management-analysts",
];
const genericTasks = (tr: ReturnType<typeof translator>) =>
  forms.map((kind, i) => ({
    id: "g" + kind,
    title: options(tr)[i],
    kind,
    weight: 2,
    source: tr("通用活动"),
  }));
function tasks(locale: ContentLocale, slug: string, job?: JobFile, native?: JobCopy): Task[] {
  if (!job) return [];
  const tr = translator(locale,native);
  const pre = reviewed[slug];
  return job.rows.map(([direction, title, aid, human], i) => {
    const preset =
      locale === "zh" && pre && pre[1][i] === title
        ? (pre[0][i] as Form)
        : isAddedLocale(locale) ? undefined : localizedPreset(locale, slug, title);
    const specific =
      slug === "accountants-and-auditors"
        ? [
            tr("读取发票字段，列出单据间金额或日期不一致的记录。"),
            tr("先按金额、日期和流水号匹配，列出未匹配的收支。"),
            tr("按已核对的明细起草本期变动说明，标记待补的数字。"),
          ][i]
        : undefined;
    return {
      id: "t" + i,
      title,
      weight: 2,
      kind: preset || "",
      preset,
      aid: specific || aid,
      human,
      source: direction,
    };
  });
}
const Example = createContext<(() => void) | undefined>(undefined);

export function JobExampleLink({href, label}: {href: string; label: string}) {
  const open = useContext(Example);
  return <a href={href} onClick={event => {
    if (!open || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    open();
  }}>{label}</a>;
}

export function Job45({
  opening,
  locale,
  native,
  directory,
  children,
  onFocus,
  onStage,
}: {
  locale: ContentLocale;
  native?: JobCopy;
  opening?: JobOpening;
  directory: DirectoryRow[];
  children?: React.ReactNode;
  onFocus?: (v: boolean) => void;
  onStage?: (v: boolean) => void;
}) {
  const tr = translator(locale,native);
  const added = isAddedLocale(locale);
  const jobName = (row:DirectoryRow) => added ? native!.titles[row.slug] : row[locale];
  const displayTask = (title:string) => added ? title : taskLabel(locale,slug,title);
  const generic = genericTasks(tr);
  const [db, setDb] = useState<Record<string, JobFile> | undefined>(native?.tasks);
  const [failed, fail] = useState(false),
    [retry, reload] = useState(0);
  const [query, search] = useState(""),
    [slug, pick] = useState("");
  const [selected, select] = useState<Task[]>([]);
  const [u, other] = useState(-2),
    [exact, tune] = useState(false);
  const [a, set] = useState<Answers>({});
  const [step, go] = useState(0);
  const [demo, showDemo] = useState(false);
  const [editing, edit] = useState(false);
  const [explore, preview] = useState(false);
  const draftKey=native ? formDraftKey("job45",native.release) : "";
  const [restored,markRestored]=useState(false);
  useEffect(()=>{
    if(!native)return;
    try{
      const state=JSON.parse(sessionStorage.getItem(draftKey)??"null");
      if(!state)return;
      const answers:Answers=state.a;
      const ids=order(answers);
      if(state.key!==draftKey || Date.now()-state.at>86400000 ||
        (state.slug && !native.tasks[state.slug]) || !Number.isInteger(state.step) ||
        state.step<1 || (state.step>ids.length+2 && state.step!==30) ||
        !Array.isArray(state.selected) || state.selected.length>5 ||
        state.selected.some((task:Task)=>!task?.id || !Number.isFinite(task.weight) ||
          (task.kind!=="" && !forms.includes(task.kind))) ||
        Object.entries(answers).some(([key,value])=>!ids.includes(Number(key)) || !Number.isInteger(value) ||
          value<0 || value>=getQuestion(Number(key),answers,native)[1].length) ||
        (state.step===30 && !ids.every(key=>answers[key]!=null)))return;
      pick(state.slug); select(state.selected); other(state.u); tune(state.exact);
      set(answers); go(state.step); edit(state.editing);
    }catch{
      // Ignore corrupt or inaccessible tab storage.
    }finally{markRestored(true);}
  },[draftKey,native]);
  useEffect(()=>{
    if(!draftKey || !restored || demo || step<0)return;
    try{
      if(!step)sessionStorage.removeItem(draftKey);
      else sessionStorage.setItem(draftKey,JSON.stringify({key:draftKey,at:Date.now(),slug,selected,u,exact,a,step,editing}));
    }catch{ /* In-memory answers remain available. */ }
  },[draftKey,restored,demo,slug,selected,u,exact,a,step,editing]);
  const job = db?.[slug],
    name = (added ? native!.titles[slug] : directory.find((r) => r.slug === slug)?.[locale]) || tr("通用岗位");
  const ids = order(a),
    id = ids[step - 3],
    done = step === 30;
  const setInlineTake = useContext(InlineTakeContext);
  const taking = step > 0 && !done;
  useEffect(() => {
    setInlineTake(taking);
    return () => setInlineTake(false);
  }, [taking, setInlineTake]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    onFocus?.(true);
    return () => {
      onFocus?.(false);
    };
  }, [onFocus]);
  useEffect(() => {
    onStage?.(done);
    window.scrollTo(0, 0);
    return () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
    };
  }, [step, onStage, done]);
  const startExample = useCallback(
    (data: Record<string, JobFile> | undefined) => {
      pick(hot[0]);
      showDemo(true);
      const tr = translator(locale,native);
      const base = tasks(locale, hot[0], data?.[hot[0]],native);
      if (base.length < 3) {
        go(-1);
        return;
      }
      select([
        ...base.slice(0, 3).map((r, i) => ({
          ...r,
          kind: (["D", "D", "W"] as Form[])[i],
          weight: [40, 30, 20][i],
        })),
        {
          id: "d3",
          title: tr("异常复核与管理沟通"),
          source: tr("职业职责"),
          kind: "C",
          weight: 10,
        },
      ]);
      set(
        Object.fromEntries(
          Array.from("DDCABBABCB EBC DDB".replaceAll(" ", ""), (v, i) => [
            i + 1,
            v.charCodeAt(0) - 65,
          ]),
        ),
      );
      other(0);
      tune(true);
      go(30);
    },
    [locale,native],
  );
  useEffect(() => {
    if (native) return;
    const c = new AbortController();
    fetch("/ai-suite/job-tasks/" + locale + ".json", { signal: c.signal })
      .then(async (r) => {
        if (!r.ok) throw Error();
        const data = await r.json();
        if (
          !directory.every(
            (x) =>
              data[x.slug]?.rows?.length && Array.isArray(data[x.slug]?.duties),
          )
        )
          throw Error();
        if (!c.signal.aborted) {
          setDb(data);
        }
      })
      .catch(() => {
        if (!c.signal.aborted) fail(true);
      });
    return () => c.abort();
  }, [retry, directory, locale,native]);
  function reset() {
    go(0);
    search("");
    pick("");
    select([]);
    set({});
    edit(false);
    preview(false);
    other(-2);
    tune(false);
    showDemo(false);
  }
  useEffect(() => {
    const clear = () => {
      if (timer.current) clearTimeout(timer.current);
      if(!native)reset();
    };
    window.addEventListener("pagehide", clear);
    return () => window.removeEventListener("pagehide", clear);
  }, [native]);
  const q = query.trim().toLowerCase();
  const hits = q
    ? directory
        .filter((r) =>
          (added ? [jobName(r)] : [r.zh, r.en, r["zh-TW"], r.slug]).some((s) =>
            s.toLowerCase().includes(q),
          ),
        )
        .sort(
          (x, y) =>
            Number(jobName(y) === q || y.slug === q) -
            Number(jobName(x) === q || x.slug === q),
        )
    : hot
        .map((k) => directory.find((r) => r.slug === k))
        .filter((x): x is DirectoryRow => !!x);
  const err = failed && (
    <p role="alert">
      {tr("职业数据暂时无法读取。")}
      <button
        onClick={() => {
          fail(false);
          reload(retry + 1);
        }}
      >
        {tr("重新加载")}
      </button>{" "}
      {tr("或")}{" "}
      <button
        onClick={() => {
          pick("");
          select([]);
          other(-2);
          tune(false);
          set({});
          go(1);
        }}
      >
        {tr("使用通用任务")}
      </button>
    </p>
  );
  function toggle(t: Task) {
    const has = selected.some((x) => x.id === t.id);
    if (!has && selected.length === 5) return;
    select(
      (has ? selected.filter((x) => x.id !== t.id) : [...selected, t]).map(
        (x) => ({ ...x, weight: exact ? 2 : x.weight }),
      ),
    );
    tune(false);
  }
  const taskButton = (t: Task) => {
    const index = selected.findIndex((x) => x.id === t.id);
    return (
      <button
        key={t.id}
        data-task={t.id}
        className="j45-task"
        aria-pressed={index >= 0}
        disabled={selected.length === 5 && index < 0}
        onClick={() => toggle(t)}
      >
        <i aria-hidden="true">{index >= 0 && <Check size={17} />}</i>
        <span>
          {t.title}
          {t.preset && (
            <small>
              {tr("建议归类 ·")}
              {tr(labels[t.preset])}
            </small>
          )}
        </span>
      </button>
    );
  };
  const jump = (n: number) => {
    edit(true);
    go(n);
  };
  const valid = ids.every((i) => a[i] != null);
  const fractions = roundParts([...portions(selected, u), Math.max(0, u)]);
  const proceed = (n: number) => go(editing && valid ? 30 : n);
  const question = () => {
    const [prompt, raw] = getQuestion(id, a,native);
    const text = added ? prompt : tr(prompt),
      choices = added ? raw : raw.map(tr);
    return (
      <div data-question={id}>
        <h2>{text}</h2>
        <p>
          {id === 4
            ? tr("普通坐班不算现场。")
            : id <= 9
              ? tr("按整份工作回答，回想最近四周或最近一个完整周期。")
              : id === 16
                ? tr("例如专业判断、现场服务、客户沟通或跨团队协调。")
                : tr("按实际经历选择，不确定也可以继续。")}
        </p>
        <div className="j45-options" role="group" aria-label={text}>
          {choices.map((s, i) => (
            <button
              key={i}
              aria-pressed={a[id] === i}
              onClick={() => {
                if (timer.current) return;
                const next = answer(a, id, i);
                set(next);
                const path = order(next);
                const target = path.findIndex((k) => next[k] == null);
                timer.current = setTimeout(() => {
                  timer.current = null;
                  go(
                    editing
                      ? target < 0
                        ? 30
                        : target + 3
                      : step - 2 === path.length
                        ? 30
                        : step + 1,
                  );
                }, 160);
              }}
            >
              <i>
                {a[id] === i ? (
                  <Check size={17} />
                ) : (
                  String.fromCharCode(65 + i)
                )}
              </i>
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  };
  if (taking) {
    const setup = step <= 2;
    const dutyCount = selected.filter(t => t.id.startsWith("d")).length;
    const genericCount = selected.filter(t => t.id.startsWith("g")).length;
    const current = setup ? step : step - 2;
    const total = setup ? 2 : ids.length;
    const answered = setup ? step - 1 : ids.filter(k => a[k] != null).length;
    const progressText = setup
      ? tr(step === 1 ? "工作安排　01 / 02" : "工作安排　02 / 02")
      : (id <= 4 ? tr("工作条件") : id <= 9 ? tr("判断与责任") : id <= 13 ? tr("工作环境") : tr("实战准备")) + " · " + current + " / " + total;
    const previous = editing && valid ? tr("返回结果") : tr("上一步");
    return (
      <section className="j45-take" lang={locale === "zh" ? "zh-CN" : locale}>
        <ImmersiveTakeLayout
          appearance="focused"
          backHref={"/" + locale + "/tests/will-ai-replace-my-job"}
          backLabel={tr("重新开始")}
          current={current}
          total={total}
          answered={answered}
          transitionKey={step}
          transitionDirection="none"
          previousLabel={previous}
          onPrevious={() => go(editing && valid ? 30 : step - 1)}
          headerSlot={
            <header>
              <div className={take.headerRow}>
                <p className={take.testName}>{added ? native!.title : jobLabels(locale).title} · {name}</p>
                <button className="j45-reset" onClick={reset}><RotateCcw size={14} />{tr("重新开始")}</button>
              </div>
              <QuizTakeProgress progressText={progressText} percent={Math.round(100 * answered / total)} />
            </header>
          }
          footerSlot={setup && (
            <>
              <span className="j45-count" role="status">
                {added ? native!.selected : locale === "en" ? "Selected" : locale === "zh-TW" ? "已選" : "已选"} {selected.length} / 5
              </span>
              <div className="j45-take-action">
                <button className="j45-next"
                  disabled={step === 1 ? !selected.length || !!(slug && !job) : u === -2 || selected.some(t => !t.kind)}
                  onClick={() => step === 1 ? go(2) : proceed(3)}>
                  {step === 1 ? tr("分配工时") : editing && valid ? tr("更新结果") : tr("开始答题")}
                  <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}
        >
          <div className="j45" data-taking="">
            {step === 1 && (
              <div>
                <h2>{tr("你主要把时间花在哪几件事上？")}</h2>
                <p>
                  {tr(
                    "选最近四周的 3–5项工作。确实只有一两项也可以，重叠的时间只算一次。",
                  )}
                </p>
                {slug && !job ? (
                  err || <p role="status">{tr("正在读取职业任务…")}</p>
                ) : (
                  <>
                    {job?.shared && (
                      <p>{tr("这些例子适用于多个职业，请按自己的职责选择。")}</p>
                    )}
                    <div className="j45-tasks">
                      {job ? tasks(locale, slug, job,native).map(task =>
                        taskButton({ ...task, title: displayTask(task.title) })
                      ) : generic.map(taskButton)}
                    </div>
                    {job && (
                      <>
                        {job.duties.length > 0 && (
                          <details className="j45-extras" open>
                            <summary>{tr("从工作职责里补选")}{dutyCount > 0 && <span> ({dutyCount})</span>}</summary>
                            {job.duties.map((title, i) =>
                              taskButton({
                                title: displayTask(title),
                                id: "d" + i,
                                kind: "",
                                source: tr("职业职责"),
                                weight: 2,
                              }),
                            )}
                          </details>
                        )}
                        <details className="j45-extras" open>
                          <summary>{tr("没有适合的？从常见活动补选")}{genericCount > 0 && <span> ({genericCount})</span>}</summary>
                          <div className="j45-tasks">{generic.map(taskButton)}</div>
                        </details>
                        <button
                          className="j45-text"
                          onClick={() => preview(!explore)}
                        >
                          {tr("还没入行，先了解职业")}
                        </button>
                        {explore && (
                          <div>
                            {job.rows.slice(0, 2).map(r => (
                              <p key={r[1]}>
                                {displayTask(r[1])} · {r[2]} · {r[3]}
                              </p>
                            ))}
                            {!added && <a href={"/" + locale + "/career/jobs/" + slug}>
                              {tr("看完整职业资料 ↗")}
                            </a>}
                          </div>
                        )}
                      </>
                    )}
                  </>
                )}
              </div>
            )}
            {step === 2 && (
              <div>
                <h2>{tr("每项工作大约占多少时间？")}</h2>
                <p>
                  {tr("点选耗时和主要动作，系统自动分配。")}
                  {exact ? tr("已使用微调。") : tr("默认各项同等耗时。")}
                  {u < 0 ? tr("下方只显示所选工作内部比例。") : ""}
                </p>
                {selected.map((t, i) => (
                  <div className="j45-time" key={t.id}>
                    <div>
                      <b>{t.title}</b>
                      <strong>{fractions[i]}%</strong>
                    </div>
                    <div className="j45-tier">
                      {[tr("占大头"), tr("常规项"), tr("少量辅助")].map(
                        (s, k) => (
                          <button
                            aria-pressed={!exact && t.weight === 3 - k}
                            key={s}
                            onClick={() => {
                              select(
                                selected.map((v, j) => ({
                                  ...v,
                                  weight: j === i ? 3 - k : exact ? 2 : v.weight,
                                })),
                              );
                              tune(false);
                            }}
                          >
                            {s}
                          </button>
                        ),
                      )}
                    </div>
                    <div className="j45-forms">
                      {forms.map((f) => (
                        <button
                          key={f}
                          aria-pressed={t.kind === f}
                          onClick={() =>
                            select(
                              selected.map((v, j) =>
                                j === i ? { ...v, kind: f } : v,
                              ),
                            )
                          }
                        >
                          {tr(labels[f])}
                        </button>
                      ))}
                    </div>
                    <small>
                      {t.kind
                        ? t.preset === t.kind
                          ? tr("职业库初标，可更改")
                          : tr("已选择主要动作")
                        : tr("请点选上方最接近的动作")}
                    </small>
                    {selected.length > 1 && (
                      <details>
                        <summary>{tr("微调百分比")}</summary>
                        <div className="j45-tier">
                          {[60, 75, 90]
                            .filter((n) => n < 100 - Math.max(0, u))
                            .map((n) => (
                              <button
                                key={n}
                                onClick={() => {
                                  select(adjust(selected, i, n, u));
                                  tune(true);
                                }}
                              >
                                {n}%
                              </button>
                            ))}
                        </div>
                        <input
                          type="range"
                          aria-label={t.title + tr("时间占比")}
                          min={1}
                          max={100 - Math.max(0, u) - 1}
                          value={Math.max(1, fractions[i])}
                          onChange={(e) => {
                            select(
                              adjust(selected, i, Number(e.target.value), u),
                            );
                            tune(true);
                          }}
                        />
                      </details>
                    )}
                  </div>
                ))}
                <b>{tr("还有没列出的工作吗？")}</b>
                {u === -2 && (
                  <small>{tr("请选择剩余工时，拿不准可以选“说不清”。")}</small>
                )}
                <div className="j45-forms j45-remaining">
                  {[0, 10, 20, 30, 40, 50, -1].map((n) => (
                    <button
                      key={n}
                      aria-pressed={u === n}
                      onClick={() => other(n)}
                    >
                      {n === 0 ? tr("都列了") : n < 0 ? tr("说不清") : n + "%"}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {id && question()}
          </div>
        </ImmersiveTakeLayout>
      </section>
    );
  }
  return (
    <>
    {step === 0 && opening && !added && (
      <JobHero locale={locale} opening={opening} question={tr("AI 会取代我的工作吗？")}
        onExample={db ? () => startExample(db) : undefined} />
    )}
    <section className="j45" data-opening={step === 0 && opening ? "" : undefined} lang={locale === "zh" ? "zh-CN" : locale}>
      {done ? (
        <Report45
          native={native} locale={locale}
          {...{ name, slug, selected, u, exact, a, reset, jump, demo }}
        />
      ) : (
        <div className="j45-wrap">
          {step === -1 && (
            <div className="j45-sheet">
              {err || (
                <button disabled={!db} onClick={() => startExample(db)}>
                  {db ? tr("查看对账会计示例") : tr("正在载入职业库…")}
                </button>
              )}
            </div>
          )}
          {step === 0 && (
            <>
              {!opening && <div className="j45-intro">
                <div>
                  <span>{tr("费马测试　 /　职业与 AI")}</span>
                  <h1>{tr("AI 会取代我的工作吗？")}</h1>
                  <p>
                    {tr(
                      "从你一周的工作开始，看看哪些环节可以交给工具，哪些判断仍要你来做。",
                    )}
                  </p>
                  <div className="j45-chips">
                    {tr("1,046 个职业　 ·　 最多 16 题　 ·　 免费免注册")}
                  </div>
                  <button onClick={() => startExample(db)} disabled={!db}>
                    <ChartNoAxesCombined size={18} />
                    {tr("先看一份会计的结果")}
                    <ArrowRight size={16} />
                  </button>
                </div>
                <picture>
                  <img
                    src="/ai-suite/job-tasks/portrait.jpg"
                    alt=""
                    width="255"
                    height="255"
                  />
                </picture>
              </div>}
              <div id="job-find" className="j45-sheet">
                <h2 id={opening?.sampleLabel ? "ai-prompt" : undefined}>{tr("你现在做什么工作？")}</h2>
                {!added && opening && <p className="j45-hint">{jobLabels(locale).hint}</p>}
                <div className="j45-search">
                  <Search size={20} />
                  <input
                    id={opening?.sampleLabel ? "fm-job-occ" : undefined}
                    data-testid="job-search"
                    aria-label={tr("查找职业")}
                    placeholder={tr("输入职业名称，例如会计、程序员、电工")}
                    value={query}
                    onChange={(e) => search(e.target.value)}
                  />
                  {query && <button type="button" aria-label={added ? native!.clear : jobLabels(locale).clear} onClick={event => {
                    search("");
                    event.currentTarget.parentElement?.querySelector("input")?.focus();
                  }}><X size={18} /></button>}
                </div>
                {err}
                <p role="status">
                  {q
                    ? hits.length
                      ? tr("选择最接近的一项")
                      : tr("没有匹配的职业，可使用通用任务。")
                    : tr("常用职业")}
                </p>
                <div className="j45-hits" data-searching={!!q}>
                  {hits.slice(0, 12).map((r) => {
                    const Icon = hotIcons[hot.indexOf(r.slug)];
                    return (
                    <button
                      key={r.slug}
                      data-slug={r.slug}
                      onClick={() => {
                        if (slug !== r.slug) {
                          select([]);
                          other(-2);
                          tune(false);
                          set({});
                        }
                        pick(r.slug);
                        preview(false);
                        go(1);
                      }}
                    >
                      {!q && Icon && <Icon size={18} aria-hidden />}
                      <span>{jobName(r)}</span>
                      {!added && q && locale !== "en" && <small>{r.en}</small>}
                    </button>
                  );})}
                </div>
                <button
                  className="j45-text"
                  onClick={() => {
                    pick("");
                    select([]);
                    other(-2);
                    tune(false);
                    set({});
                    go(1);
                  }}
                >
                  {tr("跳过职业，用通用任务开始")}
                  <ChevronRight size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
    {step === 0 && (opening ? <Example.Provider value={db ? () => startExample(db) : undefined}>{children}</Example.Provider> : children)}
    </>
  );
}
