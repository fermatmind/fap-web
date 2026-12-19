import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import {NativeLanding} from "@/components/entertainment/landing/foundation/Native";
import {GameExample} from "@/components/entertainment/landing/foundation/Representative";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reading } from "../rounds/Guide";
import { Fragment } from "react";
import { GuideAd } from "./GuideAd";
import { Transfer } from "./Share";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CANONICAL_SITE_URL as site } from "@/lib/site";
import tools from "@/lib/entertainment/quickTools.json";
import { copy, language, type L, type Tool } from "./copy";
import { Speed } from "./Speed";
import { Game, List } from "./Game";
import cards from "./cards.json";
import styles from "./tool.module.css";
function valid(l: string): L {
  if (l === "en" || l === "zh" || l === "zh-TW") return l;
  notFound();
}
export function toolMetadata(locale: string, i: Tool): Metadata {
  const l = valid(locale),
    c = copy(l),
    t = language(l),
    url = (v: L) => site + "/" + v + "/tests/explore/" + tools[i];
  const title =
    c.title[i] +
    " — " +
    [
      t("5-Round Reflex Test", "五轮视觉反应", "五回合視覺反應"),
      t("Click Speed in 1–60 Seconds", "1–60 秒点击挑战", "1–60 秒點擊挑戰"),
      t("120 Questions & Game", "120 道聚会问题", "120 道聚會問題"),
    ][i] +
    " | FermatMind";
  const description = c.description[i],
    images = [site + "/images/test-covers/" + tools[i] + ".webp"];
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url(l),
      languages: {
        en: url("en"),
        "zh-CN": url("zh"),
        "zh-TW": url("zh-TW"),
        "x-default": url("en"),
      },
    },
    openGraph: { title, description, url: url(l), images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export function ToolPage({ locale, tool: i, adSlot }: { locale: string; tool: Tool; adSlot?: string }) {
  const l = valid(locale),
    c = copy(l),
    t = language(l);
  const faq = [
    [
      [
        t("What counts as a round?", "怎样才算有效？", "怎樣才算有效？"),
        t(
          "React once the signal changes. Early presses, times below 100 ms and waits of 3 seconds or more need a retry. Practice does not count.",
          "信号变化后再按。抢跑、低于 100 毫秒或达到 3 秒需重试。热身不计分。",
          "請等訊號改變再按。搶先按、少於 100 毫秒或達 3 秒都要重試。暖身不計分。",
        ),
      ],
      [
        t("Why use the median?", "为什么看中位数？", "為什麼看中位數？"),
        t(
          "Sort five times and take the third. One slow round affects the mean more. Screens and input devices add delay. Compare on the same setup for fun only, never for medical or driving decisions.",
          "五次用时排序取第三个。单次走神更容易拉高均值。屏幕和输入设备有延迟，建议在同一设备上比较。仅供娱乐，不用于医疗或驾驶判断。",
          "五次時間排序取第三個。偶爾分心容易拉高平均值。螢幕與輸入裝置都有延遲，請用同一套設備比較。僅供娛樂，不用於醫療或駕駛判斷。",
        ),
      ],
    ],
    [
      [
        t(
          "How is CPS calculated?",
          "每秒点击次数怎么算？",
          "每秒點擊次數怎麼算？",
        ),
        t(
          "Divide clicks by seconds. Multiply the unrounded rate by 60 for a per-minute estimate. Try 5 seconds for a burst or 10 to check consistency.",
          "点击总数除以秒数，原值乘 60 估算每分钟次数。可用 5 秒看爆发，10 秒看稳定性。",
          "總點擊次數除以秒數，原值乘 60 估算每分鐘次數。用 5 秒看爆發力，10 秒看穩定度。",
        ),
      ],
      [
        t(
          "Can I compare devices?",
          "不同设备能直接比较吗？",
          "不同裝置能直接比較嗎？",
        ),
        t(
          "Compare like durations and inputs. Single clicks use one finger, butterfly clicks alternate fingers, jitter uses vibration and drag relies on friction. Devices register these differently. Avoid simultaneous touches and stop if uncomfortable.",
          "请比较同档位和同类输入。普通点击用单指，蝴蝶点击交替用指，抖动点击靠震动，拖动点击靠摩擦，设备识别会有差异，避免多指同时触屏，不适就停。",
          "建議比較相同秒數與輸入方式。一般點擊用單指，蝴蝶點擊交替用指，抖動點擊靠震動，拖曳點擊靠摩擦，裝置辨識方式不同，別同時用多指觸碰螢幕，若不舒服就停下來。",
        ),
      ],
    ],
    [
      [
        t("How do we play together?", "聚会怎么玩？", "聚會怎麼玩？"),
        t(
          "Read a question aloud and reveal together. On a road trip let a passenger host. At work use the icebreakers. On a date, ask what could change each answer.",
          "聚会时朗读题目，一起揭晓。自驾游由乘客主持，开会用破冰题，约会时聊聊什么条件会让彼此改选。",
          "聚會時唸出題目，一起公布答案。出遊由乘客主持，開會用破冰題，約會時聊聊什麼情況會讓彼此改選。",
        ),
      ],
      [
        t("Is there a correct answer?", "有标准答案吗？", "有標準答案嗎？"),
        t(
          "Pick what you prefer. The percentage counts shared choices in this round only. It cannot measure a relationship.",
          "按自己的偏好选。一致率只统计本局相同选择，不代表关系好坏。",
          "照自己的喜好選。一致率只計算這一局選得相同的比例，無法判斷感情好壞。",
        ),
      ],
    ],
  ][i];
  const deck =
    i === 2 ? cards.map((x) => ({ id: x.id, group: x.group, pair: x[l] })) : [];
  const home = site + "/" + l;
  const url = home + "/tests/explore/" + tools[i];
  const inLanguage = l === "zh" ? "zh-CN" : l;
  const breadcrumbs = [
    [t("Home", "首页", "首頁"), home],
    [t("Tests", "测试", "測驗"), home + "/tests"],
    [c.title[i], url],
  ];
  const schema = (items: string[][]) => (
      <JsonLd id={`quick-${tools[i]}-${l}`} data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map(([name, item], index) => ({
              "@type": "ListItem", position: index + 1, name, item,
            })),
          },
          {
            "@type": "WebApplication",
            url, name: c.title[i], description: c.description[i], inLanguage,
            applicationCategory: "EntertainmentApplication", operatingSystem: "Web", isAccessibleForFree: true,
          },
          {
            "@type": "FAQPage",
            inLanguage,
            mainEntity: items.map(([name, text]) => ({
              "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
            })),
          },
        ],
      }} />
  );
  const questions = i === 2 && <List l={l} deck={deck} />;
  if (foundationEnabled(tools[i], l) && l!=="zh")return <NativeLanding data={{slug:tools[i],lang:l,title:c.title[i],intro:c.description[i],engine:i===2?"party":"speed",faq:faq.map(([q,a])=>[q,a])}} supplement={i===2?<div className={styles.page}>{questions}</div>:undefined}><div className={styles.page} data-tool={tools[i]}>{i===2?<Game l={l} deck={deck}/>:<Speed l={l} tool={i}/>}</div></NativeLanding>;
  if (foundationEnabled(tools[i], l) && l === "zh") return <GameExample guideAd={adSlot && <GuideAd slot={adSlot} locale={l} />} schema={schema} slug={tools[i]} title={c.title[i]} intro={c.description[i]} faq={faq} supplement={i===2?<div className={styles.page}>{questions}</div>:undefined}><div className={styles.page} data-tool={tools[i]}>{i===2?<Game l={l} deck={deck}/>:<Speed l={l} tool={i}/>}</div></GameExample>;
  return (
    <main className={styles.page} data-tool={tools[i]}>
      <div className={styles.intro}>
      <a href={"/" + l + "/tests"}>FermatMind / {c.home}</a>
      <h1>{c.title[i]}</h1>
      <p>{c.description[i]}</p>
      <div className={styles.hint}>
        {i === 2 ? <a href="#questions">{t("Browse 120 Would You Rather questions", "浏览 6 类 120 道二选一问题", "瀏覽 6 類共 120 道二選一題目")} ↓</a> :
          t("Touchscreens and mice can add different delays. Compare runs on the same device.", "触屏和鼠标的延迟不同，建议用同一设备比较成绩。", "觸控螢幕和滑鼠的延遲不同，建議用同一台裝置比較成績。")}
      </div>
      <svg className={styles.trace} viewBox="0 0 200 100" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3">
        {i === 0 ? <>
          <circle cx="126" cy="50" r="44" opacity=".2"/><circle cx="126" cy="50" r="32" opacity=".4"/>
          <path d="M0 70h54l10 -17 8 17h34l20 -57 14 57h60"/><circle cx="126" cy="13" r="6" fill="currentColor"/>
        </> : i === 1 ? [28,44,41,60,72,65,88,78,69,60,54,44].map((v,n)=><rect key={n} x={n*16+5} y={94-v} width="10" height={v} rx="4" stroke="none" fill="currentColor" opacity={v/90}/>) :
          ["A","B"].map((letter,n)=><g key={letter} transform={n?"translate(105 4) rotate(12 30 43)":"translate(36 4) rotate(-12 30 43)"}>
            <rect width="62" height="86" rx="10"/><text x="31" y="57" fontSize="42" textAnchor="middle" fill="currentColor" stroke="none">{letter}</text>
          </g>)}
      </svg>
      </div>
      {i === 2 ? (
        <Game l={l} deck={deck} />
      ) : (
        <Speed l={l} tool={i} />
      )}
      {!adSlot && questions}
      <section>
        <h2>{t("Common questions", "常见问题", "常見問題")}</h2>
        {faq.map(([q, a], index) => (
          <Fragment key={q}>
            <article style={adSlot ? { minHeight: i === 2 ? 150 : 200 } : undefined}>
              <h3>{q}</h3>
              <p>{a}</p>
            </article>
            {index === 0 && adSlot && <GuideAd slot={adSlot} locale={l} />}
          </Fragment>
        ))}
      </section>
      {adSlot && questions}
      <Transfer
        tool={i}
        href={
          "/" +
          l +
          "/tests/explore/" +
          (i === 2 ? "friendship-quiz" : tools[1 - i])
        }
      >
        {i === 2
          ? t(
              "How well do friends know you?",
              "朋友有多了解你？",
              "朋友有多了解你？",
            )
          : c.title[1 - i]}{" "}
        →
      </Transfer>
      <Reading l={l} product={tools[i]} />
      {schema(faq)}
    </main>
  );
}
