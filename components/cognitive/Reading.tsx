import {Chapters} from "@/components/topics/reading/Reading";
import reading from "@/components/topics/reading/reading.module.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import type { DisplayLocale } from "@/lib/i18n/locales";
import {
  cognitivePath,
  cognitiveIds,
  cognitiveSlug,
} from "@/lib/tests/cognitiveRoutes";
import workshop from "./workshop.json";
import stacks from "@/lib/tests/cognitiveStacks.json";
import { processCopy, pick } from "./Profile";
import { MbtiProfileEntryLink } from "./CognitiveTypeCrossLink";
import readings from "./readings.json";
import s from "./reading.module.css";

type Code = keyof typeof processCopy;
const functions = Object.keys(processCopy) as Code[];
const pairs = Object.entries(stacks);
export type Route = { locale: string; slug: string; profile: string };
function resolve({ locale, slug, profile: id }: Route) {
  if (
    !["zh", "en", "zh-TW"].includes(locale) ||
    slug !== cognitiveSlug ||
    !cognitiveIds.includes(id)
  )
    notFound();
  const l = locale as DisplayLocale,
    t = pick(l),
    i = l === "en" ? 0 : l === "zh" ? 1 : 2;
  const code = functions.find((k) => k.toLowerCase() === id);
  const stack = code ? null : (stacks[id as keyof typeof stacks] as Code[]);
  const [prompt, story, warning, exercise, strength] =
    readings[id as keyof typeof readings][i];
  const title = code
    ? code +
      " · " +
      processCopy[code][i] +
      t(" in daily life", "功能解读", "功能解析")
    : id.toUpperCase() +
      t(" cognitive functions", " 认知功能栈", " 認知功能順序") +
      " · " +
      stack?.join(" → ");
  const path = cognitivePath(l, id);
  const description = code
    ? prompt + " " + processCopy[code][i + 3] + " " + warning
    : prompt + " · " + story;
  return {
    l,
    i,
    t,
    id,
    code,
    stack,
    prompt,
    story,
    warning,
    exercise,
    strength,
    title,
    path,
    description,
  };
}
export function readingMeta(route: Route): Metadata {
  const { id, path, title, description } = resolve(route);
  const canonical = canonicalUrl(path),
    url = (l: string) => canonicalUrl(cognitivePath(l, id));
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: url("en"),
        "zh-CN": url("zh"),
        "zh-TW": url("zh-TW"),
        "x-default": url("en"),
      },
    },
    openGraph: { title, description, url: canonical, type: "article" },
  };
}
export function Reading({ route }: { route: Route }) {
  const {
    l,
    i,
    t,
    id,
    code,
    stack,
    prompt,
    story,
    warning,
    exercise,
    strength,
    title,
    path,
    description,
  } = resolve(route);
  const home = "/" + l + "/tests/" + cognitiveSlug;
  const test = t(
    "Jungian Cognitive Functions Test",
    "荣格八维测试",
    "榮格八維測驗",
  );
  const link = (key: string) => cognitivePath(l, key);
  const roles = [
    t("Dominant", "主导", "主導"),
    t("Auxiliary", "辅助", "輔助"),
    t("Tertiary", "第三", "第三"),
    t("Inferior", "劣势", "劣勢"),
  ];
  const contrast = code
    ? functions.find((k) => k[0] === code[0] && k !== code)!
    : null;
  const related = pairs.filter(([, v]) =>
    code ? v[0] === code : v[0] === stack?.[1] && v[1] === stack[0],
  );
  const next = code ? contrast! : stack![1];
  const first = code ?? stack![0];
  const question = (k: Code) =>
    readings[k.toLowerCase() as keyof typeof readings][i][0];
  const name = (k: Code) => k + " · " + processCopy[k][i];
  const url = canonicalUrl(path);
  return (
    <article className={s.page} data-cognitive-reading={id}>
      <JsonLd
        id="jcf-reading"
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          url,
          mainEntityOfPage: url,
          inLanguage: l === "zh" ? "zh-CN" : l,
          author: { "@type": "Organization", name: "FermatMind" },
        }}
      />
      <JsonLd
        id="jcf-path"
        data={buildBreadcrumbJsonLd([
          { name: t("Tests", "测评", "測驗"), path: "/" + l + "/tests" },
          { name: test, path: home },
          { name: title, path },
        ])}
      />
      <header>
        <div className={s.wrap}>
          <nav>
            <a href={home}>← {test}</a>
            <span>
              {(["zh", "zh-TW", "en"] as const).map((lang, n) => (
                <a
                  key={lang}
                  aria-current={lang === l ? "page" : undefined}
                  href={cognitivePath(lang, id)}
                >
                  {["简中", "繁中", "EN"][n]}
                </a>
              ))}
            </span>
          </nav>
          <small>
            FERMATMIND　/　
            {code
              ? t("FUNCTION", "认知功能", "認知功能")
              : t("REFERENCE STACK", "参考功能栈", "參考功能順序")}
          </small>
          <h1>{title}</h1>
          <p>{prompt}</p>
          {code ? (
            <p>{processCopy[code][3 + i]}</p>
          ) : (
            <ol className={s.sequence}>
              {stack?.map((k, n) => (
                <li key={k}>
                  <a href={link(k)}>
                    <small>
                      0{n + 1}　{roles[n]}
                    </small>
                    <strong>{k}</strong>
                    {processCopy[k][i]}
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>
      </header>
      {stack ? (
        <div className={s.typeCrossLink}>
          <MbtiProfileEntryLink locale={l} typeCode={id} />
        </div>
      ) : null}
      <div className={reading.shell}><Chapters locale={l}>
        <section>
          <h2>{t("A moment to picture", "从一个情境读懂", "用情境來看")}</h2>
          <p>{story}</p>
          {code && (
            <>
              <h3>
                {t(
                  "Where it can help",
                  "什么时候能派上用场",
                  "什麼時候能派上用場",
                )}
              </h3>
              <p>{strength}</p>
            </>
          )}
          {stack && (
            <>
              <h3>
                {t(
                  "Follow the first two decisions",
                  "拆开看前两步",
                  "拆開看前兩步",
                )}
              </h3>
              <p>{exercise}</p>
              <p>
                <b>{stack[0]}</b>　{question(stack[0])}
              </p>
              <p>
                <b>{stack[1]}</b>　{question(stack[1])}
              </p>
            </>
          )}
        </section>
        <section className={s.callout}>
          <h2>
            {t("What you might miss", "可能忽略的地方", "容易忽略的地方")}
          </h2>
          <p>{warning}</p>
          <h3>{t("Try this once", "试一次", "試一次")}</h3>
          <p>
            {code
              ? exercise
              : readings[stack![3].toLowerCase() as keyof typeof readings][
                  i
                ][3]}
          </p>
          {stack && (
            <p>
              {t(
                "Use the last two positions as additional questions.",
                "用后两个位置补问两句。",
                "用後兩個位置多問兩句。",
              )}
            </p>
          )}
          {stack?.slice(2).map((k) => (
            <p key={k}>
              <a href={link(k)}>{name(k)}</a>　{question(k)}
            </p>
          ))}
        </section>
        <section data-workshop={id}>
          <h2>
            {t(
              "A class is losing learners. What would you check first?",
              "社区课上，为什么有些人只来了一次？",
              "社區課程有人只來一次，會先查什麼？",
            )}
          </h2>
          <p>
            {t(
              "Imagine helping with a weekly class. The organizer wants a change before Friday. Read both approaches and choose one piece of evidence to collect.",
              "假设你在帮忙组织每周一次的体验课，周五前要给出调整建议。读完下面两种做法，挑一条最值得先查的线索。",
              "假設你協助籌辦每週一次的體驗課，週五前要提一個改進方式。看完兩種做法，挑一條最想先查的線索。",
            )}
          </p>
          <div className={s.compare}>
            {[first, next].map((k) => (
              <div key={k}>
                <h3>{name(k)}</h3>
                <p>{workshop.moves[k][i]}</p>
              </div>
            ))}
          </div>
          <p>
            <b>
              {stack
                ? workshop.debrief[id as keyof typeof workshop.debrief][i]
                : t(
                    "Which observation would make you switch approaches?",
                    "出现什么新情况时，你会换用另一种做法？",
                    "看到什麼新線索，你會想換個做法？",
                  )}
            </b>
          </p>
          <p>
            {t(
              "Write down the first question you would ask without a prompt. Repeat with a different problem. A role that required you to take attendance could explain why you reached for the records first.",
              "先记下没人提示时你想问的第一句话，再换一件事试试。如果你正好负责点名，先查签到表也可能只是分工使然。",
              "記下沒人提醒時你最先想問的話，再換件事試試。假如你剛好負責點名，先翻簽到表也可能只是工作分配的緣故。",
            )}
          </p>
        </section>
        <section>
          <h2>
            {code
              ? t(
                  "Compare the two orientations",
                  "同一功能的两种方向",
                  "同一功能的兩種方向",
                )
              : t(
                  "What if you reverse the first two?",
                  "如果前两步互换",
                  "如果前兩步對調",
                )}
          </h2>
          <div className={s.compare}>
            {[first, next].map((k) => (
              <div key={k}>
                <h3>
                  {k === code ? name(k) : <a href={link(k)}>{name(k)}</a>}
                </h3>
                <p>{processCopy[k][3 + i]}</p>
                <p>{question(k)}</p>
              </div>
            ))}
          </div>
          <p>
            {code
              ? t(
                  "Both can score high. In a recent decision, which came first without prompting?",
                  "两项都可以高。回想最近一次决定，哪一步是自己先做的？",
                  "兩項都可能高。回想最近一次決定，哪一步是你自己先做的？",
                )
              : t(
                  "Try starting with the second question in the same scene. What information would you collect first?",
                  "在同一个情境里从第二个问题开始。最先收集的信息会怎样变？",
                  "在同一個情境裡先問第二個問題。你會先收集什麼不同的資訊？",
                )}
          </p>
          {related.map(([key, v]) => (
            <a key={key} href={link(key)} className={s.related}>
              <b>
                {key.toUpperCase()}　{v.join(" → ")}
              </b>
              <br />
              {readings[key as keyof typeof readings][i][0]} →
            </a>
          ))}
        </section>
        <section>
          <h2>
            {t("Read your own scores", "对照自己的成绩", "對照自己的分數")}
          </h2>
          <p>
            {code
              ? t(
                  `Eight of the 64 items contribute to ${code}. An average response of 4 gives 75. The midpoint is 50. A higher score means you report using this process more often, not that you do it better.`,
                  `64 题中有 8 题计入 ${code}。平均选 4 对应 75 分，50 是量尺中点。高分表示自报更常用，不能据此判断能力。`,
                  `64 題中有 8 題計入 ${code}。平均選 4 換算為 75 分，50 是量尺中點。高分表示自己覺得較常用，跟做得好不好是兩回事。`,
                )
              : t(
                  `The model compares all 16 patterns. ${stack![2]} occupies the third position here even if another score ranks third. A close match can yield several candidates. A flat profile may yield none.`,
                  `模型比较 16 种组合。这里的第三功能是 ${stack![2]}，即使实测排第三的是另一项。接近时保留多个候选，区分不足时不分型。`,
                  `模型會比較 16 種組合。這裡的第三功能是 ${stack![2]}，即使實測第三名是另一項。相近時保留幾個候選，差距不足時暫不分型。`,
                )}
          </p>
          <p>
            {t(
              "This public guide uses examples. It contains no personal answers and does not give an official MBTI® result.",
              "本页是公开示例，不含个人答卷，也不提供官方 MBTI 结果。",
              "這是公開範例，不含個人作答資料，也不提供官方 MBTI 結果。",
            )}
          </p>
          <a className={s.cta} href={home + "/take"}>
            {t("Start 64 questions free", "免费开始 64 题", "免費開始 64 題")} →
          </a>
          <a href={home}>
            {t(
              "Browse all 8 functions and 16 stacks",
              "查看八维与 16 种功能栈",
              "查看八維與 16 種功能順序",
            )}
          </a>
        </section>
      </Chapters></div>
    </article>
  );
}
