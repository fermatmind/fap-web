"use client";
import volume from "../rounds/reaction.json";
import fast from "../rounds/clicks.json";
import { speedScore } from "../rounds/story";
import { Report } from "../rounds/Report";
import { clicks, reflex } from "../rounds/match";
import { flushSync } from "react-dom";
import { useEffectEvent, useEffect, useRef, useState } from "react";
import { language, copy, type L } from "./copy";
import { phase, reaction, summary, speed } from "./math";
import { Share, event } from "./Share";
import s from "./tool.module.css";

type State =
  | "ready"
  | "wait"
  | "go"
  | "early"
  | "late"
  | "jump"
  | "pause"
  | "between"
  | "warm"
  | "run"
  | "lock"
  | "done"
  | "bad";
type Round = { value: number; date: string };
type Log = { best: number; rows: Round[] };
const empty = { best: 0, rows: [] };
function read(key: string): Log {
  try {
    const log = JSON.parse(localStorage.getItem(key) || "null");
    if (
      log &&
      Number.isFinite(log.best) &&
      log.best > 0 &&
      Array.isArray(log.rows) &&
      log.rows.length <= 10 &&
      log.rows.every(
        (x: Round) =>
          Number.isFinite(x.value) && x.value > 0 && typeof x.date === "string",
      )
    )
      return log;
  } catch {}
  return empty;
}
function Graph({
  values,
  second,
  base,
  label,
}: {
  values: number[];
  second?: number[];
  base?: number;
  label: string;
}) {
  const max = Math.max(1, ...values, ...(second || [])),
    min = base ? Math.min(...values) - 1 : 0;
  const y = (v: number) => 98 - (90 * (v - min)) / (max - min);
  const x = (i: number) =>
    values.length === 1 ? 300 : 8 + (584 * i) / (values.length - 1);
  return (
    <svg
      viewBox="0 0 600 110"
      role="img"
      aria-label={label}
      className={s.graph}
    >
      {[8, 53, 98].map((v) => (
        <path key={v} d={"M8 " + v + "h584"} stroke="#d1ddd5" />
      ))}
      {base !== undefined && (
        <path
          strokeDasharray="7 5"
          stroke="#ac6014"
          d={"M8 " + y(base) + "h584"}
        />
      )}
      {[values, second].map(
        (a, j) =>
          a && (
            <polyline
              key={j}
              points={a.map((v, i) => x(i) + "," + y(v)).join(" ")}
              fill="none"
              stroke={j ? "#b26311" : "#096351"}
              strokeWidth="3"
              strokeDasharray={j ? "6 3" : undefined}
            />
          ),
      )}
      {values.length <= 15 &&
        values.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r={4} fill="#096351" />
        ))}
    </svg>
  );
}
export function Speed({ l, tool }: { l: L; tool: 0 | 1 }) {
  const t = language(l),
    c = copy(l),
    cps = tool === 1;
  const [state, setState] = useState<State>("ready"),
    actual = useRef<State>("ready");
  const [seconds, setSeconds] = useState(5),
    [values, setValues] = useState<number[]>([]),
    [input, setInput] = useState(0),
    [filter, setFilter] = useState(0),
    [falseStarts, setFalseStarts] = useState(0);
  const [practice, setPractice] = useState(false),
    [elapsed, setElapsed] = useState(0),
    [log, setLog] = useState<Log>(empty),
    [error, setStorageError] = useState(false);
  const start = useRef(0),
    timer = useRef(0),
    frame = useRef(0),
    hits = useRef<number[]>([]),
    device = useRef(0),
    attempt = useRef(false);
  function set(v: State) {
    actual.current = v;
    setState(v);
  }
  function clear() {
    window.clearTimeout(timer.current);
    cancelAnimationFrame(frame.current);
  }
  function key(kind: number) {
    return "fm:quick:1:" + tool + ":" + (cps ? seconds : 0) + ":" + kind;
  }
  const storage = key(filter);
  useEffect(() => {
    setLog(read(storage));
  }, [storage]);
  function interrupt(v: State) {
    if (["wait", "go", "run"].includes(actual.current)) {
      clear();
      set(v);
      hits.current = [];
      setElapsed(0);
    }
  }
  const onPause = useEffectEvent(() => interrupt("pause"));
  useEffect(() => {
    const pause = () => onPause();
    const visibility = () => {
      if (document.hidden) pause();
    };
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      clear();
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  function finish(value: number, kind: number) {
    const id = key(kind),
      old = read(id);
    const record = {
      best: !old.best
        ? value
        : cps
          ? Math.max(value, old.best)
          : Math.min(value, old.best),
      rows: [{ value, date: new Date().toISOString() }, ...old.rows].slice(
        0,
        10,
      ),
    };
    try {
      localStorage.setItem(id, JSON.stringify(record));
    } catch {
      setStorageError(true);
    }
    setLog(record);
    setFilter(kind);
    set("done");
    event(tool, "complete");
  }
  function tick() {
    if (actual.current !== "run") return;
    const ms = performance.now() - start.current;
    if (phase(ms, seconds) === "run") {
      setElapsed(ms);
      frame.current = requestAnimationFrame(tick);
      return;
    }
    setElapsed(seconds * 1000);
    set("lock");
    const a = hits.current.slice();
    setValues(a);
    timer.current = window.setTimeout(
      () => finish(a.length / seconds, device.current),
      1500,
    );
  }
  function press(kind: number) {
    const now = performance.now(),
      v = actual.current;
    if (v === "lock" || v === "done") return;
    if (v === "run") {
      if (phase(now - start.current, seconds) !== "run") {
        clear();
        tick();
        return;
      }
      if (device.current !== kind) {
        interrupt("bad");
        return;
      }
      hits.current.push(now - start.current);
      return;
    }
    if (cps && (v === "pause" || v === "bad")) {
      event(tool, "retry");
      attempt.current = false;
    }
    if (!attempt.current) {
      event(tool, "start");
      attempt.current = true;
    }
    if (cps) {
      hits.current = [0];
      device.current = kind;
      setInput(kind);
      setFilter(kind);
      start.current = now;
      set("run");
      frame.current = requestAnimationFrame(tick);
      return;
    }
    clear();
    if (v === "wait") {
      if (!practice) setFalseStarts((n) => n + 1);
      set("jump");
      return;
    }
    if (v === "go") {
      const ms = now - start.current,
        status = reaction(ms);
      if (status !== "valid") {
        if (status === "early" && !practice) setFalseStarts((n) => n + 1);
        set(status);
        return;
      }
      if (practice) {
        setPractice(false);
        set("warm");
        return;
      }
      const a = [...values, Math.round(ms)],
        k = values.length && input !== kind ? 4 : kind;
      setInput(k);
      setFilter(k);
      setValues(a);
      if (a.length === 5) finish(summary(a).median, k);
      else set("between");
      return;
    }
    set("wait");
    timer.current = window.setTimeout(
      () => {
        frame.current = requestAnimationFrame(() => {
          if (actual.current !== "wait") return;
          flushSync(() => set("go"));
          start.current = performance.now();
          timer.current = window.setTimeout(() => set("late"), 3000);
        });
      },
      1500 + Math.random() * 3300,
    );
  }
  function reset() {
    clear();
    setValues([]);
    setFalseStarts(0);
    setElapsed(0);
    setPractice(false);
    hits.current = [];
    attempt.current = false;
    set("ready");
    if (state !== "ready") event(tool, "retry");
  }
  const r = values.length && !cps ? summary(values) : null,
    done = state === "done",
    running = state === "run",
    locked = state === "lock";
  const last = values[values.length - 1] || 0,
    delta = last - (values[values.length - 2] ?? last),
    unit = cps ? "CPS" : c.ms;
  const n = hits.current.length,
    rate = elapsed ? (n * 1000) / elapsed : 0;
  const info = speed(values, seconds);
  const label = {
    ready: cps
      ? t("Click to start", "点击开始", "點一下開始")
      : t("Click or press Space", "点击或按空格开始", "點一下或按空白鍵開始"),
    wait: t("Wait for green…", "等待绿色信号…", "等待綠色訊號…"),
    go: t("NOW!", "现在点！", "現在按！"),
    early: t(
      "Under 100 ms · retry",
      "不足 100 毫秒，点击重试",
      "未滿 100 毫秒，點按重試",
    ),
    jump: t("Too soon · retry", "抢跑了，点击重试", "太快了，點按重試"),
    pause: t("Focus lost · retry", "页面失焦，点击重试", "離開畫面，點按重試"),
    late: t("Time out · retry", "超时，点击重试", "逾時，點按重試"),
    warm: t(
      "Practice over · start",
      "热身结束，点击开始",
      "暖身結束，點按開始",
    ),
    bad: t("Use one input · retry", "请用单一输入重试", "請用單一輸入方式重試"),
    between:
      last +
      " " +
      c.ms +
      (values.length > 1 ? " (" + (delta > 0 ? "+" : "") + delta + ")" : ""),
    run: String(n),
    lock: t("Time’s up · extra taps won’t count", "时间到，再点也不计数", "時間到，繼續點也不計次"),
    done: (cps ? info.rate.toFixed(2) : r?.median) + " " + unit,
  };
  const median = t("Median", "中位数", "中位數"),
    best = t("Best", "最佳", "最佳"),
    avg = t("Average", "平均", "平均");
  const stats = cps
    ? [
        [
          t("Left", "剩余", "剩餘"),
          (seconds - elapsed / 1000).toFixed(2) + c.s,
        ],
        [t("Clicks", "点击", "點擊"), n],
        ["CPS", rate.toFixed(2)],
        [best, log.best ? log.best.toFixed(2) : "—"],
      ]
    : [
        [t("Round", "轮次", "回合"), Math.min(5, values.length + 1) + "/5"],
        [t("Last", "上次", "上次"), last || "—"],
        [median, r?.median || "—"],
        [best, r?.best || "—"],
      ];
  const lines = cps
    ? [
        seconds + c.s + " · " + c.input[input],
        info.rate.toFixed(2) +
          " CPS · " +
          n +
          " " +
          t("clicks", "次", "次") +
          " · " +
          info.cpm.toFixed(1) +
          " CPM",
        t("Peak 1s", "一秒峰值", "一秒峰值") + " " + info.peak,
        ...(info.change === null
          ? []
          : [
              t("Last vs first 2s", "末两秒较前两秒", "末兩秒相較前兩秒") +
                " " +
                (info.change > 0 ? "+" : "") +
                info.change.toFixed(1) +
                "%",
            ]),
      ]
    : [
        c.input[input],
        median +
          " " +
          r?.median +
          " " +
          unit +
          " · " +
          avg +
          " " +
          r?.mean.toFixed(1) +
          " " +
          unit,
        best +
          " " +
          r?.best +
          " · " +
          t("Range", "极差", "全距") +
          " " +
          r?.spread +
          " " +
          unit,
        t("False starts", "提前点击", "提前點按") + " " + falseStarts,
        values.join(" / ") + " " + unit,
        t("Round changes", "相邻轮次变化", "相鄰回合變化") +
          " " +
          values
            .slice(1)
            .map((v, i) => (v > values[i] ? "+" : "") + (v - values[i]))
            .join(" / ") +
          " " +
          unit,
      ];
  const series = cps ? info.buckets : values;
  const live =
    running && elapsed > 0
      ? Array.from(
          { length: Math.min(120, Math.ceil(elapsed / 100)) },
          (_, i) => Math.min(elapsed, (i + 1) * Math.max(100, elapsed / 120)),
        )
      : [];
  let j = 0,
    k = 0;
  const recent: number[] = [];
  const averages = live.map((end) => {
    while (j < n && hits.current[j] <= end) j++;
    while (k < j && hits.current[k] <= end - 500) k++;
    recent.push(((j - k) * 1000) / Math.min(500, end));
    return (j * 1000) / end;
  });
  return (
    <section className={`${s.box} google-anno-skip`} data-playing={done ? undefined : cps ? "cps" : "reaction"}>
      {cps ? (
        <div className={s.row}>
          {[1, 5, 10, 15, 30, 60].map((v) => (
            <button
              key={v}
              disabled={running || locked}
              aria-pressed={seconds === v}
              onClick={() => {
                reset();
                setSeconds(v);
              }}
            >
              {v}
              {c.s}
            </button>
          ))}
        </div>
      ) : (
        <label>
          <input
            type="checkbox"
            disabled={state !== "ready"}
            checked={practice}
            onChange={(e) => setPractice(e.target.checked)}
          />
          {t("One practice round", "先热身一轮", "先暖身一回合")}
        </label>
      )}
      <div className={s.stats}>
        {stats.map(([a, b]) => (
          <div key={a}>
            {a}
            <strong>{b}</strong>
          </div>
        ))}
      </div>
      {!done && !cps && <div className={s.rounds} aria-hidden>
        {[0,1,2,3,4].map(i => <span key={i} data-complete={i < values.length} />)}
      </div>}
      <button
        className={s.pad}
        data-state={state}
        aria-disabled={locked || done}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          if (!e.isPrimary) {
            interrupt("bad");
            return;
          }
          press(
            e.pointerType === "touch" ? 1 : e.pointerType === "pen" ? 3 : 0,
          );
        }}
        onPointerCancel={() => interrupt("bad")}
        onKeyDown={(e) => {
          if (!cps && [" ", "Enter"].includes(e.key)) {
            e.preventDefault();
            if (!e.repeat) press(2);
          }
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span aria-live={running ? "off" : "polite"}>{label[state]}</span>
        <small>
          {state === "between"
            ? t("Press for next round", "点击进入下一轮", "點按進入下一回合")
            : done
              ? (cps ? seconds + c.s : median) + " · " + c.input[input]
              : cps
                ? t(
                    "Use one finger or one mouse button",
                    "请用一根手指或鼠标左键",
                    "請用一根手指或滑鼠左鍵",
                  )
                : practice
                  ? t("Practice", "热身", "暖身")
                  : "● ● ●"}
        </small>
      </button>
      {running && (
        <>
          <Graph
            values={averages}
            second={recent}
            label={avg + " / 0.5" + c.s}
          />
          <small>
            {avg} {rate.toFixed(2)} · 0.5{c.s}{" "}
            {recent[recent.length - 1]?.toFixed(2)}
          </small>
        </>
      )}
      {done && (
        <>
          <div className={s.row}>
            <button onClick={reset}>{c.again}</button>
          </div>
          <h2>{lines[1]}</h2>
          <Report
            book={cps ? fast : volume}
            l={l}
            m={cps ? clicks(values, seconds) : reflex(values, falseStarts)}
            score={speedScore(l, r?.median ?? null, seconds, info.rate)}
            evidence={
              cps
                ? [lines[0], lines[2], lines[3]].filter(Boolean).join(" · ")
                : [lines[0], lines[2], lines[3], lines[4]].join(" · ")
            }
            again={
              cps && seconds === 1
                ? () => {
                    reset();
                    setSeconds(5);
                  }
                : undefined
            }
          />
          {lines.slice(2).map((v) => (
            <p key={v}>{v}</p>
          ))}
          <Graph values={series} base={r?.median} label={series.join(", ")} />
          {cps && (
            <p>
              {t("Clicks each second", "逐秒点击数", "每秒點擊次數")} ·{" "}
              {series.join(" / ")}
            </p>
          )}
          <Share
            tool={tool}
            l={l}
            lines={lines}
            values={series}
            refValue={r?.median}
          />
        </>
      )}
      {!running && !locked && (
        <details>
          <summary>
            {t("On this device · last 10", "本机最近十局", "此裝置最近十局")}
          </summary>
          <select
            value={filter}
            aria-label={t("Input", "输入方式", "輸入方式")}
            onChange={(e) => setFilter(+e.target.value)}
          >
            {c.input.map((v, i) =>
              cps && [2, 4].includes(i) ? null : (
                <option key={i} value={i}>
                  {v}
                </option>
              ),
            )}
          </select>
          {log.rows.map((v, i) => (
            <p key={i}>
              {new Date(v.date).toLocaleString(l)} ·{" "}
              {v.value.toFixed(cps ? 2 : 0)} {unit}
            </p>
          ))}
          <button
            onClick={() => {
              try {
                localStorage.removeItem(storage);
                setLog(empty);
              } catch {
                setStorageError(true);
              }
            }}
          >
            {t("Clear this group", "清除此组记录", "清除此組紀錄")}
          </button>
        </details>
      )}
      {error && (
        <p>{t("Storage unavailable", "本地存储不可用", "無法儲存紀錄")}</p>
      )}
    </section>
  );
}
