import { useState, useRef } from "react";
import { hydrateRoot } from "react-dom/client";
import {
  EntertainmentLanding,
  type EntertainmentPage,
} from "@/components/entertainment/landing/EntertainmentLanding";
import { SampleDeck } from "@/components/entertainment/landing/SampleDeck";
import { score } from "@/components/questionnaires/mental122/score";
import catalog from "@/components/questionnaires/mental122/catalog.json";
import {
  scoreArchetypeQuestionnaire,
  scoreLikertQuestionnaire,
} from "@/lib/questionnaires/basicScoring";
import type { Questionnaire } from "@/lib/questionnaires/types";
import flower from "@/lib/questionnaires/data/flower.json";
import difficult from "@/lib/questionnaires/data/difficult-person-test.json";
import flowerCopy from "@/lib/entertainment/flagship/flower.json";
import difficultCopy from "@/lib/entertainment/flagship/difficult-person-test.json";
import styles from "./preview.module.css";

declare const PREVIEW: {
  gaps: [string, string, string][];
  faq: [string, string][];
  bands: [number, string, string, string][];
  logo: string;
  art: Record<string, string>;
  tw: Record<string, Record<string, string>>;
};
const locales = ["zh", "zh-TW", "en"] as const;
const products = ["mental-age", "flower", "difficult-person-test"] as const;
type Locale = (typeof locales)[number];
type Product = (typeof products)[number];
type Choice = { id: string; text: string };
type Question = { id: string; prompt: string; options: Choice[] };
type Pair = [string, string];
const tr = (lang: Locale) => (z: string, t: string, e: string) =>
  [z, t, e][locales.indexOf(lang)];
function Runner({
  questions,
  finish,
  locale,
}: {
  questions: Question[];
  finish: (answers: string[]) => Pair[];
  locale: Locale;
}) {
  const [answers, set] = useState<string[]>([]);
  const area = useRef<HTMLDivElement>(null);
  const i = answers.length;
  const q = questions[i],
    t = tr(locale);
  function move(next: string[]) {
    set(next);
    requestAnimationFrame(() => {
      area.current?.focus({ preventScroll: true });
      area.current?.scrollIntoView({ block: "nearest" });
    });
  }
  return (
    <div ref={area} tabIndex={-1} className={styles.runner}>
      <div className={styles.count}>
        <b>
          {q
            ? t(
                "第 " + (i + 1) + " 题",
                "第 " + (i + 1) + " 題",
                "Question " + (i + 1),
              )
            : t("已完成", "已完成", "Complete")}{" "}
          / {questions.length}
        </b>
        <progress value={i} max={questions.length} />
        {Math.round((i * 100) / questions.length)}%
      </div>
      {q ? (
        <>
          <h2 aria-live="polite">{q.prompt}</h2>
          <div className={styles.options} data-long={q.options.length === 4}>
            {q.options.map((o, n) => (
              <button
                key={q.id + o.id}
                onClick={() => move([...answers, o.id])}
              >
                <b>{String.fromCharCode(n + 65)}</b>
                {o.text}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <h2>{t("这次的结果", "這次的結果", "Your result")}</h2>
          {finish(answers).map(([label, value]) => (
            <p key={label}>
              <b>{label}</b>　{value}
            </p>
          ))}
          <button onClick={() => move([])}>
            {t("重新测试", "重新測驗", "Try again")}
          </button>
        </>
      )}
      <div className={styles.note}>
        {i > 0 && (
          <button onClick={() => move(answers.slice(0, -1))}>
            ← {t("上一题", "上一題", "Back")}
          </button>
        )}
        {t(
          "本地体验 · 切换测试或语言会清空答案",
          "本機體驗 · 切換測驗或語言會清除答案",
          "Local preview · Switching tests or languages resets answers",
        )}
      </div>
    </div>
  );
}

function Guess({ locale }: { locale: Locale }) {
  const t = tr(locale);
  const [open, reveal] = useState(false);
  return (
    <div className={styles.guess}>
      <p>
        {t(
          "示例 · 奶茶一口，枸杞一口。猜猜这是几岁？",
          "範例 · 一手珍奶，一手枸杞。猜猜這是幾歲？",
          "Sample · Tea for my health. Boba for my soul. Guess my age?",
        )}
      </p>
      <button aria-pressed={open} onClick={() => reveal(!open)}>
        {open
          ? t("30 岁 · 再藏起来", "30 歲 · 再藏起來", "30 years · Hide")
          : t("揭晓答案", "揭曉答案", "Reveal")}
      </button>
    </div>
  );
}
function makePage(slug: Product, locale: Locale): EntertainmentPage {
  const l = locales.indexOf(locale),
    t = tr(locale),
    age = slug === "mental-age",
    flowers = slug === "flower";
  const quiz = (flowers ? flower : difficult) as Questionnaire;
  const copy = (flowers ? flowerCopy : difficultCopy)[locale];
  const local = (key: string, labels: { zh: string; en: string }) => {
    if (locale !== "zh-TW") return labels[locale];
    const value = PREVIEW.tw[slug][key];
    if (!value) throw Error("Missing translation " + key);
    return value;
  };
  const pick = (x: string) => x.split("|")[l];
  const names = age
    ? []
    : quiz.profiles.map((p, i) => local("profiles/" + i + "/title", p.title));
  const profiles: Record<string, string[]> = copy.profiles;
  const scale = [
    t("非常不同意", "非常不同意", "Strongly disagree"),
    t("不同意", "不同意", "Disagree"),
    t("中立", "中立", "Neutral"),
    t("同意", "同意", "Agree"),
    t("非常同意", "非常同意", "Strongly agree"),
  ];
  const questions = age
    ? catalog.qs.map((q, i) => ({
        id: String(i),
        prompt: String(q[l]),
        options: scale.map((text, j) => ({ id: String(j), text })),
      }))
    : quiz.questions.map((q, i) => ({
        id: q.id,
        prompt: local("questions/" + i + "/prompt", q.prompt),
        options: q.options.map((o, j) => ({
          id: o.id,
          text: local("questions/" + i + "/options/" + j + "/label", o.label),
        })),
      }));
  function finish(values: string[]): Pair[] {
    if (age) {
      const n = score(values).age;
      return [[n + t(" 岁", " 歲", " years"), catalog.rows[n - 1][l][0]]];
    }
    const map = Object.fromEntries(questions.map((q, i) => [q.id, values[i]]));
    if (flowers) {
      const r = scoreArchetypeQuestionnaire(quiz, map);
      if (r.status !== "complete") throw Error(r.status);
      return quiz.profiles.map((p, i) => [
        (r.profileIds.includes(p.id) ? "★ " : "") + names[i],
        String(r.counts[p.id]),
      ]);
    }
    const r = scoreLikertQuestionnaire(quiz, map);
    if (r.status !== "complete") throw Error(r.status);
    return quiz.profiles.map((p, i) => [
      names[i],
      String(
        r.facets[p.id].mean ??
          t("有效题数不足", "有效題數不足", "Insufficient responses"),
      ),
    ]);
  }
  const sample = (i: number) => {
    const id = age ? String([8, 30, 58, 122][i]) : quiz.profiles[i].id;
    const label = age ? id : flowers ? names[i] : ["A", "B", "C"][i];
    const values = [
      [2, 3, 4, 1.5, 2.5, 1, 3],
      [1, 1.5, 2, 2.5, 4, 2, 1.5],
      [2, 2.5, 2, 2, 2.5, 2, 2],
    ][i];
    return {
      id,
      label,
      body:
        age || flowers ? (
          <div className={styles.poster} data-art={age ? "age" : "flower"}>
            <span>{age ? id + t(" 岁", " 歲", " yrs") : names[i]}</span>
            {/* Local single-file preview embeds the existing illustrations. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src={PREVIEW.art[id]} width="220" height="198" />
            <strong>
              {age ? catalog.rows[+id - 1][l][0] : profiles[id][0]}
            </strong>
            <small>
              {age
                ? catalog.rows[+id - 1][l][1].replace("|", " ")
                : profiles[id][1]}
            </small>
          </div>
        ) : (
          <div className={styles.bars}>
            <strong>
              {t("七项行为均分", "七項行為平均", "Seven behavior scores")}
            </strong>
            {names.map((n, j) => (
              <div key={n}>
                <span>{n}</span>
                <meter aria-label={n} min={0} max={5} value={values[j]} />
                <b>{values[j].toFixed(1)}</b>
              </div>
            ))}
          </div>
        ),
    };
  };
  const title = age
    ? t("心理年龄测试", "心理年齡測驗", "Mental Age Test")
    : local("title", quiz.title);
  const min = age ? 4 : quiz.minutes;
  const ageUnit = t(" 岁", " 歲", " yrs");
  const heading = t("免费结果", "免費結果", "Free results");
  const intro = t(
    "选出最像你的日常反应，看看 1–122 岁中，哪张动物卡属于你。也可以先藏起数字，让朋友猜猜你几岁。",
    "選出最像你的生活反應，看看 1–122 歲中，哪張動物圖卡屬於你。也可以先藏起數字，讓朋友猜你幾歲。",
    "Which of 122 animal cards fits your everyday choices? Hide the number and let friends guess your mental age.",
  );
  const summary = age
    ? t(
        "30 道题都会计分。你会得到一个趣味年龄和对应的动物称号，实际年龄不影响分数。",
        "30 道題都會計分。你會得到一個趣味年齡和對應的動物稱號，實際年齡不影響分數。",
        "All 30 answers count. Get a playful age and animal title. Your real age has no effect.",
      )
    : copy.facts;
  const method = age
    ? t(
        "每题 0–4 分。全选中立，12 道节奏题共 24 分，其他 18 题共 36 分。",
        "每題 0–4 分。全部選中立，12 道步調題共 24 分，其他 18 題共 36 分。",
        "Each choice scores 0–4. Neutral answers give 24 points for the 12 pace items and 36 for the other 18.",
      )
    : copy.formula;
  const faq: Pair[] = age
    ? PREVIEW.faq.map(([a, b]) => [pick(a), pick(b)])
    : copy.faq.map(([q, a]) => [q, a]);
  return {
    slug,
    lang: locale === "zh" ? "zh-CN" : locale,
    theme: age ? "midnight" : flowers ? "garden" : "ocean",
    hero: {
      title,
      hook: age
        ? t(
            "你心里住着几岁的自己？",
            "你心裡住著幾歲的自己？",
            "How old do you feel inside?",
          )
        : flowers
          ? t(
              "你的心意，像哪朵花？",
              "你的心意，像哪朵花？",
              "Which bloom feels like you?",
            )
          : t(
              "对话卡住时，你会怎么做？",
              "對話卡住時，你會怎麼做？",
              "What happens when you disagree?",
            ),
      description: age ? intro : copy.intro,
      facts: [
        questions.length + t(" 道题", " 題", " questions"),
        min + t(" 分钟", " 分鐘", " min"),
        t("免注册", "免註冊", "No sign-up"),
        heading,
      ],
      primary: {
        href: "#play",
        label: t("开始答题", "開始作答", "Start test"),
      },
    },
    sample: (
      <SampleDeck
        label={t("样张", "範例", "Sample")}
        samples={[sample(0), sample(1), sample(2), ...(age ? [sample(3)] : [])]}
      />
    ),
    entry: {
      kind: "quiz",
      firstQuestion: (
        <Runner locale={locale} questions={questions} finish={finish} />
      ),
    },
    contentsLabel: t("本页目录", "本頁目錄", "Contents"),
    summary: { title: heading, body: <p>{summary}</p> },
    method: {
      title: t("计分方法", "計分方式", "Scoring"),
      body: (
        <>
          <p>{method}</p>
          {age ? (
            <strong>(24 × 33 + 36 × 28) ÷ 30 = 60 → 40{ageUnit}</strong>
          ) : (
            <p>{copy.boundary}</p>
          )}
        </>
      ),
    },
    profiles: {
      kind: age ? "bands" : flowers ? "types" : "dimensions",
      title: age
        ? t("年龄图鉴", "年齡圖鑑", "Age chart")
        : flowers
          ? t("六种花图鉴", "六種花圖鑑", "Flower guide")
          : t("七项行为", "七項行為", "Seven behaviors"),
      columns: [
        t("结果", "結果", "Result"),
        t("生活场景", "生活情境", "Everyday example"),
      ],
      rows: age
        ? PREVIEW.bands.map(([, range, name, detail]) => ({
            id: range,
            name: range + ageUnit + " · " + pick(name),
            detail: pick(detail),
          }))
        : quiz.profiles.map((p, i) => ({
            id: p.id,
            name: names[i],
            detail: profiles[p.id][2],
          })),
    },
    related: age
      ? {
          title: t("好友互猜", "好友互猜", "Guess with friends"),
          body: <Guess locale={locale} />,
        }
      : undefined,
    comparison: age
      ? {
          title: t("测什么", "測什麼", "Compare tests"),
          columns: [
            t("测试", "測驗", "Quiz"),
            t("想了解什么", "想了解什麼", "What you explore"),
          ],
          rows: [
            {
              id: "age",
              name: title,
              detail: t(
                "日常偏好和生活节奏",
                "生活偏好與步調",
                "Daily preferences and routines",
              ),
            },
            {
              id: "flower",
              name: t("花朵人格", "花朵人格", "Flower"),
              detail: t(
                "向朋友表达心意的方式",
                "向朋友表達心意的方式",
                "How you show you care",
              ),
            },
            {
              id: "difficult",
              name: t("难相处人格", "相處摩擦行為", "Difficult person"),
              detail: t(
                "近四周的互动摩擦",
                "近四週的互動摩擦",
                "Friction in recent conversations",
              ),
            },
          ],
        }
      : undefined,
    interpretation: {
      title: age
        ? t("年龄差", "年齡差", "Age gap")
        : t("读懂结果", "讀懂結果", "Reading the result"),
      body: age ? (
        <>
          <p>
            {t(
              "假设实际年龄为 30 岁。",
              "假設實際年齡為 30 歲。",
              "Imagine you are 30 years old.",
            )}
          </p>
          {PREVIEW.gaps.map(([n, a, b]) => (
            <p key={n}>
              <b>
                {n}
                {ageUnit} · {pick(a)}
              </b>
              　{pick(b)}
            </p>
          ))}
        </>
      ) : (
        copy.interpretations.map(([a, b]) => (
          <p key={a}>
            <b>{a}</b>　{b}
          </p>
        ))
      ),
    },
    faq: { title: t("常见问题", "常見問題", "FAQ"), items: faq },
  };
}
export function Preview() {
  const [locale, lang] = useState<Locale>("zh");
  const [slug, choose] = useState<Product>("mental-age");
  const t = tr(locale);
  return (
    <>
      <header className={styles.bar}>
        <strong>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width={32} height={32} src={PREVIEW.logo} alt="" />
          FermatMind
        </strong>
        <div>
          {products.map((s, i) => (
            <button key={s} aria-pressed={slug === s} onClick={() => choose(s)}>
              {
                [
                  t("心理年龄", "心理年齡", "Mental age"),
                  t("花语人格", "花朵人格", "Flower"),
                  t("难相处人格", "難相處人格", "Difficult person"),
                ][i]
              }
            </button>
          ))}
        </div>
        <select
          aria-label="Language"
          value={locale}
          onChange={(e) => lang(e.target.value as Locale)}
        >
          <option value="zh">简体中文</option>
          <option value="zh-TW">繁體中文</option>
          <option value="en">English</option>
        </select>
      </header>
      <EntertainmentLanding key={slug + locale} page={makePage(slug, locale)} />
    </>
  );
}
if (typeof document !== "undefined")
  hydrateRoot(document.getElementById("app")!, <Preview />);
