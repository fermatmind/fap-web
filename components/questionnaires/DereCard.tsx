"use client";

import { useEffect, useRef, useState } from "react";
import type { DereResult } from "@/lib/questionnaires/derePoster";
import { archetypeCardUrl } from "@/lib/questionnaires/archetypeResultCard";
import {
  names,
  ids,
  colors,
  dereProfile,
  localeIndex,
  type DereLocale,
  type CardMode,
} from "@/lib/questionnaires/dereProfiles";
import { DereScene } from "./DereScene";

const button = "min-h-11 rounded-xl border px-3 py-2 font-semibold";
export function DereCard({
  result,
  onRetake,
  locale,
}: {
  result: DereResult;
  onRetake: () => void;
  locale: DereLocale;
}) {
  const [mode, setMode] = useState<CardMode>("simple");
  const [attempt, setAttempt] = useState(0);
  const [image, setImage] = useState("");
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState("");
  const sharing = useRef(false);
  const entry = archetypeCardUrl(locale, "tsundere-dere-type");
  const local = (en: string, zh: string, tw: string) =>
    [en, zh, tw][localeIndex(locale)];
  const p = dereProfile(result, locale);
  const full = mode === "full";
  const highest = p.top.map((i) => names[locale][i]).join(" + ");
  const caption = p.labels.join(p.close ? " / " : " + ");
  useEffect(() => {
    let live = true,
      url = "";
    import("@/lib/questionnaires/derePoster")
      .then((m) => m.derePoster(result, mode, entry, locale))
      .then((blob) => {
        if (live) {
          url = URL.createObjectURL(blob);
          setImage(url);
        }
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [result, mode, entry, locale, attempt]);

  async function share(guess: boolean) {
    if (sharing.current) return;
    sharing.current = true;
    setStatus("");
    setManual("");
    const text = guess
      ? local(
          "Guess my dere type before you take the quiz!",
          "先猜猜我是哪型，再来测测你自己！",
          "先猜猜我是哪一型，再來測測看！",
        )
      : local(
          p.tie ? "My dere type (tie) — " : "My dere type — ",
          p.tie ? "我的并列结果：" : "我的结果：",
          p.tie ? "我的並列結果：" : "我的結果：",
        ) + highest;
    const url =
      !guess && locale !== "en" && !p.tie
        ? entry + "/results/" + ids[p.top[0]]
        : entry;
    const message = text + "\n" + url;
    try {
      if (navigator.share) {
        try {
          await navigator.share({
            title: local("Dere Type Test", "傲娇类型测试", "傲嬌類型測驗"),
            text,
            url,
          });
          return;
        } catch (e) {
          if (e instanceof Error && e.name === "AbortError") return;
        }
      }
      await navigator.clipboard.writeText(message);
      setStatus(
        local(
          "Message and link copied.",
          "已复制文字和链接。",
          "已複製文字和連結。",
        ),
      );
    } catch {
      setManual(message);
    } finally {
      sharing.current = false;
    }
  }

  return (
    <section
      data-archetype-honor-group=""
      aria-label={local("Your PNG card", "你的结果卡", "你的結果卡")}
      className="grid min-w-0 gap-5"
    >
      <div className="grid min-w-0 items-center gap-4 md:grid-cols-2">
        <div
          className={
            "mx-auto grid w-full place-items-center overflow-hidden rounded-2xl bg-slate-100 shadow-md " +
            (mode === "story"
              ? "aspect-[9/16] max-w-[270px]"
              : "aspect-[3/4] max-w-[355px]")
          }
        >
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              width={1080}
              height={mode === "story" ? 1920 : 1440}
              alt={
                caption +
                " · " +
                p.title +
                (full
                  ? local(
                      " with all four counts",
                      "，含四项次数",
                      "，含四項次數",
                    )
                  : local(" without counts", "，不含次数", "，不含次數"))
              }
            />
          ) : failed ? (
            <button
              type="button"
              className={button}
              onClick={() => {
                setFailed(false);
                setAttempt((a) => a + 1);
              }}
            >
              {local(
                "Card unavailable. Try again",
                "卡片生成失败，点击重试",
                "無法產生卡片，點此重試",
              )}
            </button>
          ) : (
            <span role="status">
              {local("Preparing your card…", "正在生成卡片…", "正在製作卡片…")}
            </span>
          )}
        </div>
        <div className="grid min-w-0 gap-3">
          <div className={image ? "hidden md:block" : "block"}>
            <p className="text-sm font-bold text-emerald-800">{p.badge}</p>
            <p className="text-2xl font-bold">{caption}</p>
            <p>{p.title}</p>
          </div>
          <fieldset className="grid min-w-0 grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 text-slate-900">
            <legend className="sr-only">
              {local("Card style", "卡片样式", "卡片樣式")}
            </legend>
            {(["simple", "full", "story"] as const).map((v, i) => (
              <button
                key={v}
                type="button"
                aria-pressed={v === mode}
                className="min-h-11 rounded-lg px-1 text-sm font-semibold aria-pressed:bg-slate-900 aria-pressed:text-white"
                onClick={() => {
                  if (v !== mode) {
                    setImage("");
                    setFailed(false);
                    setMode(v);
                  }
                }}
              >
                {
                  [
                    local("Simple Card", "精简卡", "精簡卡"),
                    local("Full Breakdown", "完整分布卡", "完整分布卡"),
                    local("Story", "竖屏卡", "直式卡"),
                  ][i]
                }
              </button>
            ))}
          </fieldset>
          <p aria-live="polite" className="text-sm">
            {full
              ? local(
                  "Anyone who sees this image can read your four counts.",
                  "图片会显示四项次数，发出前请确认。",
                  "圖片會顯示四項次數，分享前請確認。",
                )
              : local(
                  "This image leaves out your counts.",
                  "这张图不含次数。",
                  "這張圖不含次數。",
                )}{" "}
            {local(
              "Save before leaving or refreshing. Results aren’t stored.",
              "离开或刷新前请保存，结果不会保留。",
              "離開或重新整理前請先儲存，結果不會保留。",
            )}
          </p>
          {image ? (
            <>
              <a
                className={button + " bg-emerald-900 text-center !text-white"}
                href={image}
                download={"FermatMind-Dere-" + mode + ".png"}
              >
                {local("Save PNG Card", "保存 PNG 卡片", "儲存 PNG 卡片")}
              </a>
              <a
                className="min-h-11 py-2 text-center underline"
                href={image}
                target="_blank"
                rel="noopener"
              >
                {local("Open image to save", "打开图片保存", "開啟圖片儲存")}
              </a>
            </>
          ) : (
            <button type="button" disabled className={button}>
              {local("Save PNG Card", "保存 PNG 卡片", "儲存 PNG 卡片")}
            </button>
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={button}
              onClick={() => share(false)}
            >
              {local("Share Result", "一键分享给朋友", "一鍵分享給朋友")}
            </button>
            <button type="button" className={button} onClick={onRetake}>
              {local("Retake", "再测一次", "再測一次")}
            </button>
          </div>
          <small>
            {local(
              "Share Result sends or copies type names and the quiz link only.",
              "只分享最高类型名称和公开链接，不附图片、答案或次数。",
              "只分享最高類型名稱與公開連結，不附圖片、作答或次數。",
            )}
          </small>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-900">
        <p className="text-sm font-bold text-emerald-800">{p.badge}</p>
        <h3 className="mt-1 text-xl font-bold">
          {caption} · {p.title}
        </h3>
        <p className="my-3 font-serif text-lg italic">{p.quote}</p>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] items-center gap-3">
          <svg
            viewBox="-110 -110 220 220"
            aria-hidden="true"
            className="mx-auto w-full max-w-52"
          >
            {[20, 40, 60, 80].map((r) => (
              <polygon
                key={r}
                points={`0,-${r} ${r},0 0,${r} -${r},0`}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="2"
              />
            ))}
            <polygon
              points={ids
                .map((id, i) => {
                  const r = result.counts[id] * 5;
                  return [
                    [0, -r],
                    [r, 0],
                    [0, r],
                    [-r, 0],
                  ][i].join(",");
                })
                .join(" ")}
              fill="#04785744"
              stroke="#047857"
              strokeWidth="3"
            />
            {ids.map((id, i) => (
              <text
                key={id}
                x={[0, 96, 0, -96][i]}
                y={[-88, 7, 104, 7][i]}
                fontSize="21"
                fontWeight="bold"
                textAnchor="middle"
                fill={colors[i]}
              >
                {i + 1}
              </text>
            ))}
          </svg>
          <dl className="grid gap-2 text-sm">
            {ids.map((id, i) => (
              <div className="flex flex-wrap justify-between gap-1" key={id}>
                <dt className="font-semibold" style={{ color: colors[i] }}>
                  {i + 1} {names[locale][i]}
                </dt>
                <dd>
                  {result.counts[id]} / 16 · {result.counts[id] * 6.25}%
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="text-sm">
          {local(
            "Each ring adds 4 choices, up to 16. Percentages show your share of choices, not personality strength.",
            "每圈代表4次，最外圈16次。百分比是选择占比，不是性格强度。",
            "每圈代表4次，最外圈16次。百分比是選項占比，不是個性強度。",
          )}
        </p>
        {p.close && (
          <p className="mt-3">
            {local(
              "The first style leads. The second is a close runner-up with at least four choices and a gap of one or two. Only the leader counts as your top match.",
              "前一项最高。后一项单独排第二，至少选了4次，只差1或2次。只有第一项是最高匹配。",
              "前一項最高。後一項單獨排第二，至少選了4次，只差1或2次。只有第一項是最高配對。",
            )}
          </p>
        )}
        {p.cast.length === 4 && (
          <p>
            {local(
              "Always picking the first option also gives four equal counts. Check which lines you’d actually say.",
              "每题都选第一项也会四项同分。不妨回想哪些话真的像你。",
              "每題都選第一項也會四項同分。想想哪些話真的像你。",
            )}
          </p>
        )}
      </div>
      <DereScene locale={locale} profile={p} />
      <div className="grid gap-2">
        <button type="button" className={button} onClick={() => share(true)}>
          {local(
            "Ask a friend to guess my type",
            "请朋友猜猜我的类型",
            "請朋友猜猜我的類型",
          )}
        </button>
        <small>
          {local(
            "Only an invitation and the quiz link. Your result stays hidden.",
            "仅发送邀请语和测试入口，不透露你的结果。",
            "只分享邀請文字和測驗連結，不透露你的結果。",
          )}
        </small>
        <span role="status">{status}</span>
        {manual && (
          <textarea
            className="w-full rounded-xl border p-3"
            rows={4}
            aria-label={local("Copy message", "复制文字", "複製文字")}
            readOnly
            value={manual}
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
      </div>
    </section>
  );
}
