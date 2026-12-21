import { Chapters, ReadingHero } from "@/components/topics/reading/Reading";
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
  const [originalPrompt, story, warning, exercise, strength] =
    readings[id as keyof typeof readings][i];
  const prompt =
    id === "enfp"
      ? t(
          "Three ways to give vendors a voice",
          "先想形式，再听摊主怎么说",
          "先想形式，再聽攤商怎麼說",
        )
      : originalPrompt;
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
  const hub = "/" + l + "/learn/jung-cognitive-functions";
  const letter = first[0].toLowerCase();
  const context: Record<string, string> = {
    enfp: t(
      "The class was advertised as a single visit. Two proposals are on the table. Invite people to opt in for next week, or book everyone again automatically. Which keeps the promise?",
      "体验课承诺只参加一次也可以。两种邀请方案中，自愿回课或自动续报，哪项违背承诺？",
      "體驗課說好只來一次也可以。兩種邀請方式，一種讓學員自由回來上課，一種自動續報，哪個違背約定？",
    ),
    esfj: t(
      "Last term’s handout marked an optional meeting point. Ask whether newcomers want a partner before checking how often it was used.",
      "上期的纸课表标了自愿配对区。先问新人想不想找同伴，再查上期有多少人用过。",
      "上期紙本課表標了自由配對區。先問新同學想不想找搭檔，再查上期幾人用過。",
    ),
  };
  const examples: Record<string, string> = {
    esfp: t(
      "Move the booking desk away from the exit so leaving needs no explanation.",
      "把续报桌移出出口通道，离场不用说明。",
      "把續報桌移開，離場不用說明。",
    ),
    infj: t(
      "What did you do after the demonstration?",
      "示范结束后，你接下来做了什么？",
      "老師示範完，你接著做了什麼？",
    ),
    intp: t(
      "One visit could mean a scheduling clash or a goal already met.",
      "只来一次，可能是时间冲突，也可能已经学会。",
      "只來一次，可能撞期，也可能學會了。",
    ),
  };
  const check: Record<string, string> = {
    ne: t(
      "Of three uses for an empty table, which can you undo in ten minutes before closing?",
      "空桌有三种用途，只选能在收摊前十分钟复原的做法。",
      "空桌有三種用法。收攤前只剩十分鐘，哪一種還來得及收拾？",
    ),
    ni: t(
      "Date your prediction and choose a day to check it.",
      "给预测写上日期，约好哪天回看。",
      "把推測和日期記下來，約好哪一天回頭核對。",
    ),
    si: t(
      "Check what you remember against that day’s notes.",
      "把记忆同当天的记录核对。",
      "翻出當天的紀錄，看看哪些細節記得不一樣。",
    ),
    isfj: t(
      "Suppose the handover is due Friday at noon.",
      "假设交接要在周五中午前完成。",
      "假設週五中午前要完成交接。",
    ),
  };
  const url = canonicalUrl(path);
  return (
    <main><article className={s.page} data-cognitive-reading={id}>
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
          <ReadingHero family="jung">
          <small>
            FERMATMIND　/　
            {code
              ? t("FUNCTION", "认知功能", "認知功能")
              : t("REFERENCE STACK", "参考功能栈", "參考功能順序")}
          </small>
          <h1>{title}</h1>
          <p>{prompt}</p>
          {code && <p>{processCopy[code][3 + i]}</p>}
          </ReadingHero>
          {!code && (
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
      <div className={reading.shell}>
        <Chapters locale={l}>
          <section>
            <h2>{t("A moment to picture", "从一个情境读懂", "用情境來看")}</h2>
            <p>
              {check[id]} {story}
            </p>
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
                  <p>{workshop.moves[k][i].replace("回访", "再次到课")}</p>
                </div>
              ))}
            </div>
            {context[id] && <p>{context[id]}</p>}
            <p>
              <b>
                {stack
                  ? workshop.debrief[id as keyof typeof workshop.debrief][
                      i
                    ].replace("回访目标", "再次到课目标")
                  : t(
                      "Which observation would make you switch approaches?",
                      "出现什么新情况时，你会换用另一种做法？",
                      "看到什麼新線索，你會想換個做法？",
                    )}
              </b>
            </p>
            {examples[id] && (
              <p>
                {t("One example. ", "例如，", "例如，")}
                {examples[id]}
              </p>
            )}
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
            {code && (
              <p>
                <a href={hub + "/compare/" + letter + "i-vs-" + letter + "e"}>
                  {first[0]}i / {first[0]}e
                </a>
                　
                {t(
                  "Both directions can be familiar. Try the same decision under a different constraint.",
                  "同一类功能可向内或向外。换个条件再比较。",
                  "同類功能的兩種方向都可能常用。換個條件再比一次。",
                )}
              </p>
            )}
            {related.map(([key, v]) => (
              <a key={key} href={link(key)} className={s.related}>
                <b>
                  {key.toUpperCase()}　{v.join(" → ")}
                </b>
                <br />
                {resolve({ ...route, profile: key }).prompt} →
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
                    `${first} comes first in the ${id.toUpperCase()} reference stack. A top ${first} score alone cannot select this pattern. The model compares all 16 patterns. If all eight scores fall between 71.875 and 75, no candidate is shown. Positions describe the model, not ability. ${stack![2]} occupies the third position here even if another score ranks third. A close match can yield several candidates. A flat profile may yield none.`,
                    `这里的 ${first} 是 ${id.toUpperCase()} 参考顺序的第一位。就算 ${first} 单项最高，模型也要比较 16 种组合。若八项最高 75、最低 71.875，本次不列候选。劣势指模型中的位置，不代表能力低。这里的第三功能是 ${stack![2]}，即使实测排第三的是另一项。接近时保留多个候选，区分不足时不分型。`,
                    `${first} 在 ${id.toUpperCase()} 的參考順序排第一。即使 ${first} 自評最高，模型仍會比較 16 種組合。八項最高 75、最低 71.875 時，這次不列候選。劣勢指模型中的位置，跟能力高低無關。這裡的第三功能是 ${stack![2]}，即使實測第三名是另一項。相近時保留幾個候選，差距不足時暫不分型。`,
                  )}
            </p>
            <p>
              {t(
                "This public guide uses examples. It contains no personal answers and does not give an official MBTI® result.",
                "本页是公开示例，不含个人答卷，也不提供官方 MBTI 结果。",
                "這是公開範例，不含個人作答資料，也不提供官方 MBTI 結果。",
              )}
            </p>
            <p>
              <a href={hub}>
                {t(
                  "How to read all eight scores",
                  "八项读分示例",
                  "八項分數怎麼讀",
                )}
              </a>
            </p>
            <a className={s.cta} href={home + "/take"}>
              {t("Start 64 questions free", "免费开始 64 题", "免費開始 64 題")}{" "}
              →
            </a>
            <a href={home}>
              {t(
                "Browse all 8 functions and 16 stacks",
                "查看八维与 16 种功能栈",
                "查看八維與 16 種功能順序",
              )}
            </a>
          </section>
        </Chapters>
      </div>
    </article></main>
  );
}
