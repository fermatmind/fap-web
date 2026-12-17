import {ReportGuide,SampleLink} from "../../master/ReportGuide";
import r from "../../master/reading.module.css";
import {Science} from "../../master/Science";
import {RoleEvidence} from "../../master/RoleEvidence";
import layout from "../../master/opening.module.css";
import concept from "../../master/concept.module.css";
import { ConceptPair } from "../../master/ConceptFigures";
import { Check } from "lucide-react";
import Link from "next/link";
import type { ArchetypeExample, ArchetypePlot } from "@/content/tests/flagship/schema";
import { archetypeContent } from "@/content/tests/flagship/jung-test";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";

import { ArchetypeSwitcher } from "../ArchetypeInteraction";
import holland from "../../holland-flagship.module.css";
import css from "./profile-visuals.module.css";

const pmaiManual =
  "https://assets.website-files.com/5fc7fbb375805cc285353295/65d8ffa286160b97014347f7_PMAI_Manual_2021-1.pdf#page=22";
const traditionalOrigins = {
  situation:"先保留客戶的意見，只改一個條件。假如同事有足夠的時間自己修改，你還會主動接手嗎？如果你仍想找出雙方從哪裡開始理解不同，可以先看智者。如果知道同事不再需要幫忙，你就放心了，可以先看照顧者。",
  label:"同一份退回的提案，兩個不同的問題", caption:"情境範例 · 我們看得到一個人逐條核對意見。光憑這個動作，還看不出他最在意什麼。",
  functions:["榮格八維 · 認知功能","我怎麼理解客戶的回饋？","回想收到信的第一分鐘，你先注意到什麼？","讀到「方向不太對」","感覺","逐句比對原始需求和批註","直覺","從幾則批註推想目標有什麼變化","再看你怎麼判斷 · 思考與情感"],
  roles:["十二原型 · 角色動機","我為什麼主動接手？","交件後，哪件事解決了才讓你鬆一口氣？","接手修改提案","智者","終於弄懂誤會從哪裡開始","照顧者","同事終於能準時下班","兩種動機可能同時出現"],
};

const englishOrigins = {
  situation:"Now keep the feedback the same and change one thing. Your colleague has plenty of time to revise the proposal. Would you still step in? If you still want to trace the misunderstanding, explore the Sage. If you’re relieved your colleague has the support they need and happy to step back, consider the Caregiver.",
  label:"Two questions about a returned proposal", caption:"Illustration · You can see someone checking the feedback. That alone won’t tell you what matters most to them.",
  functions:["Eight cognitive functions","How do I interpret feedback?","What caught your attention in the first minute after you opened the email?","“This isn’t quite the direction we had in mind.”","Sensing","Check each comment against the original brief.","Intuition","Look for a shift in the client’s goals across several comments.","Next, consider how you judge the options using thinking and feeling."],
  roles:["Twelve archetypes","Why did I volunteer?","When you sent back the proposal, what gave you the greatest sense of relief?","Taking over the revisions","Sage","I finally understood where the misunderstanding began.","Caregiver","My colleague could go home on time.","Both motives can play a part."],
};

export function archetypeVisuals(locale: DisplayLocale) {
  const t = wording(locale);
  const origin = locale==="zh-TW" ? traditionalOrigins : locale==="en" ? englishOrigins : undefined;
  const { applications, families, guide, jung, sample, names, sources, retest } = archetypeContent[locale];
  const changes: Record<string, readonly [number, number, string]> = retest;
  const workshop = [
    [
      4,
      t("读一份公开样张", "讀一份公開範例", "Read a public sample"),
      t(
        "找出智者 87.5 分和探索者 75 分。各写一句猜想，说明这个人遇到陌生任务时可能先做什么。",
        "找出智者 87.5 分和探索者 75 分。分別寫下一種可能，想想這個人遇到陌生任務時會先做什麼，再用實際選擇核對。",
        "Find Sage at 87.5 and Explorer at 75. For each role, jot down one thing the person might do first on an unfamiliar task. Check your ideas against their actual choices.",
      ),
    ],
    [
      6,
      t("给同一个动作找两种理由", "給同一個動作找兩種理由", "Find two reasons for one action"),
      t(
        "店员反映退货操作太慢。有人想先去店里看看。他想核对哪一步最费时，还是想亲手试试另一种做法？",
        "店員反映退貨流程太慢。有人想先去店裡看看。他想查核哪一步最費時，還是想親手試試另一種做法？",
        "Staff say returns take too long. Someone suggests visiting the store. Do they want to verify which step takes longest or try another method firsthand?",
      ),
    ],
    [
      8,
      t("两人试走一次流程", "兩人試走一次流程", "Walk through the process in pairs"),
      t(
        "一人扮店员，一人扮顾客。用纸笔走一遍「查订单、选商品、确认退款」，再试着改一步。记下哪一步让人犹豫。",
        "一人扮店員，一人扮顧客。用紙筆走一遍「查詢訂單、選商品、確認退款」，再試著改一步。記下哪一步讓人猶豫。",
        "Work in pairs. One person plays the clerk and the other the customer. On paper, look up the order, select an item and confirm the refund. Change one step and note where someone hesitates.",
      ),
    ],
    [
      2,
      t("留下一条待核对的问题", "留下一條待查核的問題", "Leave a question to check"),
      t(
        "写下哪条观察改变了最初的猜想。下次换一位店员来试，什么结果会让你收回这次修改？",
        "寫下哪條觀察改變了最初的猜想。下次換一位店員來試，什麼結果會讓你收回這次修改？",
        "Write down which observation changed your first guess. With another clerk next time, what outcome would make you reverse the change?",
      ),
    ],
  ] as const;

  function Tracks({ example, compact = false }: { example: ArchetypeExample; compact?: boolean }) {
    const rows = names.map((name, i) => ({ name, value: example.scores[i] }));
    const sorted = [...rows].sort((a, b) => b.value - a.value);
    const max = sorted[0].value;
    const flat = max - Math.min(...example.scores) <= 6.25;

    return (
      <figure className={css.roleTracks}>
        <figcaption>
          {t(
            "0–100 分　·　虚线为量尺中点 50",
            "0–100 分　·　虛線為量尺中點 50",
            "0–100 · Dashed line at midpoint 50",
          )}
        </figcaption>
        <ol>
          {rows.map((row) => {
            const { name, value } = row;
            const rank = sorted.indexOf(row);
            return (
              <li
                key={name}
                data-top={!flat && value === max}
                data-muted={compact && !flat && rank >= 3 && rank < 11}
                title={name + " " + value + t(" 分", " 分", " points")}
              >
                <span>{name}</span>
                <span aria-hidden>
                  <i style={{ width: value + "%" }} />
                </span>
                <strong>{value}</strong>
              </li>
            );
          })}
        </ol>
      </figure>
    );
  }
  function RoleHero() {
    return (
      <ArchetypeSwitcher
        hero
        label={t("切换十二原型报告示例", "切換十二原型報告範例", "Switch sample archetype reports")}
        className={css.skyline + " " + css.roleHero}
        items={jung.examples.map((example, i) => {
          const sorted = [...example.scores].sort((a, b) => b - a);
          const flat = sorted[0] - sorted[sorted.length - 1] <= 6.25;
          const [first, second] = flat ? [sorted[sorted.length - 1], sorted[0]] : sorted;
          return {
            title: example.title,
            panel: (
              <>
                <header>
                  <div>
                    {
                      [
                        t("智者 / 探索者", "智者 / 探索者", "Sage / Explorer"),
                        t("探索者 / 创造者", "探索者 / 創造者", "Explorer / Creator"),
                        t("最低 / 最高", "最低 / 最高", "Low / High"),
                      ][i]
                    }
                    <strong>
                      <b>{first}</b>
                      <i> / </i>
                      {second}
                    </strong>
                  </div>
                  <div>
                    {i === 2 ? t("全距", "全距", "Range") : t("前二分差", "前兩名分差", "Gap at the top")}
                    <strong>
                      <em>{Math.abs(first - second)}</em> {t("分", "分", "pts")}
                    </strong>
                  </div>
                  <span>{example.source}</span>
                </header>
                <Tracks example={example} />
                <article>
                  <dl>
                    <dt>
                      {
                        [
                          t("先读哪两项？", "先讀哪兩項？", "Which two first?"),
                          t("并列时保留两项", "並列時保留兩項", "Keep both in a tie"),
                          t("先放下排名", "先放下排名", "Set ranks aside"),
                        ][i]
                      }
                    </dt>
                    <dd>{example.reading}</dd>
                  </dl>
                </article>
                <footer>
                  <span>
                    {i === 0
                      ? t("最低项 · 英雄 6.25", "最低項 · 英雄 6.25", "Lowest score · Hero 6.25")
                      : t("完整结果含十二项", "完整結果含十二項", "All twelve in full results")}
                  </span>
                  <a href="#profiles">{t("看分布拆解 ↓", "看分布拆解 ↓", "Read the chart ↓")}</a>
                </footer>
              </>
            ),
          };
        })}
      />
    );
  }
  function Wheel() {
    const scores = jung.examples[0].scores;
    const point = (i: number, r: number) => [
      200 + r * Math.sin((i * Math.PI) / 6),
      178 - r * Math.cos((i * Math.PI) / 6),
    ];
    const polygon = (values: readonly number[]) => values.map((v, i) => point(i, v * 1.23).join(",")).join(" ");
    return (
      <figure className={css.roleWheel}>
        <figcaption>
          {t("公开样张 · 十二原型轮廓", "公開範例 · 十二原型輪廓", "Public sample · Twelve archetypes")}
        </figcaption>
        <svg
          viewBox="0 0 400 357"
          role="img"
          aria-label={names
            .map((name, i) => name + (locale === "en" ? " " : "") + scores[i] + t("分", "分", " points"))
            .join(locale === "en" ? ", " : "，")}
        >
          {[25, 50, 75, 100].map((v) => (
            <polygon
              key={v}
              points={polygon(names.map(() => v))}
              fill="none"
              stroke={v === 50 ? "#bbdace" : "#52766a"}
              strokeDasharray={v === 50 ? "4 3" : undefined}
            />
          ))}
          {names.map((name, i) => {
            const [x, y] = point(i, 123),
              [tx, ty] = point(i, 153);
            return (
              <g key={name}>
                <line x1="200" y1="178" x2={x} y2={y} stroke="#52766a" />
                <text
                  x={tx}
                  y={ty + 4}
                  textAnchor="middle"
                  fill={scores[i] >= 75 ? "#ffcc86" : "#fff"}
                  fontSize="13"
                >
                  {name}
                </text>
              </g>
            );
          })}
          <polygon points={polygon(scores)} stroke="#64dab0" fill="#64dab03d" strokeWidth="2.5" />
          {scores.map((v, i) => {
            const [x, y] = point(i, v * 1.23);
            return <circle key={i} cx={x} cy={y} r={v >= 75 ? 5 : 3} fill={v >= 75 ? "#ffcc86" : "#64dab0"} />;
          })}
        </svg>
        <p>
          {t(
            "中心 0 分，虚线 50 分，外圈 100 分。相邻位置只表示排列顺序。",
            "中心 0 分，虛線 50 分，外圈 100 分。相鄰位置只表示排列順序。",
            "Center 0, dashed line 50, outer ring 100. Adjacent positions reflect display order only.",
          )}
        </p>
        <p><b>{t("这份样张中得分最高的三项", "範例中得分最高的三項", "Highest scores in this sample")}</b>{locale==="en" ? " " : "　"}{scores.map((score, index) => ({score, name: names[index]}))
          .sort((a, b) => b.score - a.score).slice(0, 3)
          .map(({name, score}) => name + " " + score + (locale==="en" ? "" : " 分")).join(locale==="en" ? ", " : "、")}{locale==="en" ? "." : "。"}</p>
      </figure>
    );
  }
  function ArchetypeVisual({ view,readings }: ArchetypePlot & {readings?:React.ReactNode}) {
    switch (view) {
      case "rolePreview":
        return (
          <div className={css.roleSplit}>
            <div>
              <ol>
                {[
                  [
                    t(
                      "僵局出现时，你最先做什么？",
                      "僵局出現時，你最先做什麼？",
                      "When things stall, what do you do first?",
                    ),
                    t(
                      "同事说「来不及了」，你是立刻接下最难的一段，先查清哪一步卡住，还是重新排好分工？同样是救场，英雄、智者和统治者注意到的难题各不相同。",
                      "同事說「快來不及了」，你會先接手最難的部分、找出卡在哪個環節，還是重新分工？同樣是幫忙解圍，英雄、智者和統治者各自看到了不同的問題。",
                      "A teammate says, “We’re running out of time.” Do you take on the hardest part, find out what’s holding things up or reassign tasks? The Hero, Sage and Ruler each see a different problem to solve.",
                    ),
                  ],
                  [
                    t(
                      "哪种长处开始让你为难？",
                      "哪種長處開始讓你為難？",
                      "When does a strength get in your way?",
                    ),
                    t(
                      "智者多查一份资料，可能避免误判，也可能错过试用的时机。照顾者主动替人顶班，若总不肯开口说累，久了也会觉得委屈。",
                      "智者多查一份資料，可能避免誤判，也可能錯過試用的時機。照顧者主動替人代班，若總不肯開口說累，久了也會覺得委屈。",
                      "Checking one more source can save the Sage from a mistake or cost a chance to try. A Caregiver who covers shifts without admitting exhaustion may grow resentful.",
                    ),
                  ],
                  [
                    t(
                      "从最熟悉的角色看到很少用的选择",
                      "從最熟悉的角色看到很少用的選擇",
                      "From familiar roles to options you rarely use",
                    ),
                    t(
                      "样张中智者 87.5 分，探索者 75 分，英雄只有 6.25 分。把问题研究透以后，哪一次你愿意在还没把握时先站出来试试？",
                      "公開範例中智者 87.5 分，探索者 75 分，英雄只有 6.25 分。把問題研究透以後，哪一次你願意在還沒把握時先站出來試試？",
                      "The sample shows Sage 87.5, Explorer 75 and Hero just 6.25. After thorough research, when did you step forward to try despite lingering uncertainty?",
                    ),
                  ],
                  [
                    t(
                      "给团队一个听得懂的请求",
                      "給團隊一個聽得懂的請求",
                      "Make a request your team can act on",
                    ),
                    t(
                      "把「我习惯求证」说得更具体些。下次开会时试试「给我十分钟核对这两个数字，剩下的疑问留到试用后再谈」。",
                      "把「我習慣求證」說得更具體些。下次開會時試試「給我十分鐘查核這兩個數字，剩下的疑問留到試用後再談」。",
                      "Make “I like to verify things” specific. At your next meeting try “Give me ten minutes to check these two figures. Let’s revisit the other questions after the trial.”",
                    ),
                  ],
                ].map(([title, text]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
              <a className={css.sampleLink} href={sample}>
                {t(
                  "打开十二原型完整公开样张 ↗",
                  "開啟十二原型完整公開範例 ↗",
                  "Open the full sample report ↗",
                )}
              </a>
            </div>
            <Wheel />
          </div>
        );
      case "origins":
        return (
          <div data-role-definition={locale} className={layout.history + " " + css.jungHistory}>
            <h3>
              {t(
                "从荣格的原型理论到皮尔逊的十二个角色",
                "從榮格的原型理論到皮爾森的十二個角色",
                "From Jung’s archetypes to Pearson’s twelve roles",
              )}
            </h3>
            <p>
              {t(
                "故事里的英雄可能是远行的少年，也可能是留下来保护村庄的人。人物的身份和经历各不相同，面对危险、接受考验的情节却反复出现。荣格在",
                "故事裡的英雄可能是遠行的少年，也可能是留下來保護村莊的人。人物的身分和經歷各不相同，面對危險、接受考驗的情節卻反覆出現。榮格在",
                "A hero might be a young traveler or someone who stays to protect a village. Identities and experiences vary, yet danger and trials recur. In ",
              )}
              <a href={sources[0].href}>
                {t(
                  "《原型与集体无意识》",
                  "《原型與集體無意識》",
                  "The Archetypes and the Collective Unconscious",
                )}
              </a>
              {t(
                "中用原型来解释这类反复出现的心理模式。他没有把人划分成固定的十二类。",
                "中用原型來解釋這類反覆出現的心理模式。他沒有把人劃分成固定的十二類。",
                ", Jung used archetypes to explain recurring psychological patterns. He never sorted people into twelve fixed types.",
              )}
            </p>
            <p>
              {t(
                "今天常说的「十二」来自后来的整理。卡罗尔·皮尔逊在 1986 年用六个原型描述个人成长，1991 年在",
                "今天常說的「十二」來自後來的整理。卡羅爾·皮爾森在 1986 年用六個原型描述個人成長，1991 年在",
                "The familiar twelve came later. Carol Pearson described personal growth through six archetypes in 1986. In ",
              )}
              <a href={sources[1].href}>
                {t("《唤醒内在的英雄》", "《喚醒內在的英雄》", "Awakening the Heroes Within")}
              </a>
              {t(
                "中扩展到十二个。2001 年，她和玛格丽特·马克又用这套思路分析品牌如何讲故事。用来理解自己时，值得问的是，哪些角色常在你的生活里出现？",
                "中擴展到十二個。2001 年，她和瑪格麗特·馬克又用這套思路分析品牌如何講故事。用來理解自己時，值得問的是，哪些角色常在你的生活裡出現？",
                ", published in 1991, she expanded the framework to twelve. In 2001 she and Margaret Mark applied it to brand storytelling. For self-reflection, ask which roles recur in your own life.",
              )}
            </p>
            <figure>
              <ol className={css.roleOrigins}>
                {[
                  [
                    "1919",
                    t("荣格", "榮格", "Jung"),
                    t("本能与无意识", "本能與無意識", "Instinct and the Unconscious"),
                    "https://assets.cambridge.org/97805218/65999/frontmatter/9780521865999_frontmatter.pdf#page=27",
                  ],
                  [
                    "1936",
                    t("荣格", "榮格", "Jung"),
                    t("集体无意识讲座", "集體無意識講座", "Collective unconscious lecture"),
                    "https://iaap.org/jung-analytical-psychology/short-articles-on-analytical-psychology/the-collective-unconscious-2/",
                  ],
                  [
                    "1986",
                    t("皮尔逊", "皮爾森", "Pearson"),
                    t("六种成长原型", "六種成長原型", "Six growth archetypes"),
                    "https://openlibrary.org/books/OL2554137M/The_hero_within",
                  ],
                  [
                    "1991",
                    t("皮尔逊", "皮爾森", "Pearson"),
                    t("扩展至十二原型", "擴展至十二原型", "Expanded to twelve"),
                    sources[1].href,
                  ],
                  [
                    "2001",
                    t("马克与皮尔逊", "馬克與皮爾森", "Mark and Pearson"),
                    t("品牌叙事应用", "品牌敘事應用", "Brand storytelling"),
                    sources[2].href,
                  ],
                  [
                    t("今天", "今天", "Today"),
                    t("费马测试", "費馬測試", "FermatMind"),
                    t("48 题个人自评", "48 題個人自評", "48-item self-report"),
                    "#trio-method",
                  ],
                ].map(([year, author, text, href]) => (
                  <li key={year}>
                    <a href={href}>
                      <b>{year}</b>
                      <strong>{author}</strong>
                      <span>{text}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <figcaption>
                {t(
                  "从原型理论、个人成长到品牌叙事与自评问卷。点击节点可查阅出处。",
                  "從原型理論、個人成長到品牌敘事與自評問卷。點選節點可查閱出處。",
                  "From archetype theory and personal growth to brand stories and self-report. Select a milestone to see the source.",
                )}
              </figcaption>
            </figure>
            <h3>
              {t(
                "荣格八维和十二原型有什么区别？",
                "榮格八維（認知功能）和十二原型有什麼不同？",
                "How do Jung’s cognitive functions differ from the twelve archetypes?",
              )}
            </h3>
            <p>
              {t(
                "客户退回了方案，你主动接手，把对方的意见逐条核对了一遍。要理解你怎样判断问题出在哪儿，可以从荣格在 1921 年的",
                "客戶退回提案，你主動接手，逐條核對對方的意見。要了解你怎麼判斷問題出在哪裡，可以從榮格在 1921 年的",
                "A client returns a proposal. You volunteer to check each comment. To explore how you identify the problem, start with Jung’s 1921 book ",
              )}
              <a href="https://www.yorku.ca/pclassic/Jung/types.htm">
                {t("《心理类型》", "《心理類型》", "Psychological Types")}
              </a>
              {t(
                "中讨论的四种心理功能和内倾、外倾两种态度入手。你先找出客户改动过的字句，还是先猜测他对整份方案的期待变了？",
                "談到的四種心理功能和內傾、外傾兩種態度看起。每種功能各有兩個取向，合起來就是八維。你會先找出客戶改了哪些字句，還是先猜想對方對整份提案的期待變了？",
                ", which describes four functions. Each can have an introverted or extraverted orientation, giving eight combinations. Do you first notice the exact words the client changed, or do you sense a shift in the project’s goals?",
              )}
            </p>
              <p>{origin?.situation ?? "现在把客户的意见保持不变，只换一个条件。假如同事有充足时间自己修改，你还会主动接手吗？如果你仍想查出双方从哪里开始理解不同，可以先看智者。如果同事不再需要帮忙，你也就放心离开了，可以先看照顾者。"}</p>
              <ConceptPair label={origin?.label ?? "同一次退稿，两个不同的问题"} caption={origin?.caption ?? "教学示例 · 核对反馈是看得见的行为。只看这一步，还分不清当事人最在意什么。"}>
                <article><small>{origin?.functions[0] ?? "荣格八维 · 认知功能"}</small><h4>{origin?.functions[1] ?? "我怎样理解反馈？"}</h4>
                  <p>{origin?.functions[2] ?? "回想收到邮件后的第一分钟，自己先注意到什么？"}</p>
                  <dl className={concept.branches}>
                    <dt>{origin?.functions[3] ?? "读到“方向不太对”"}</dt>
                    <dd><b>{origin?.functions[4] ?? "感觉"}</b>{origin?.functions[5] ?? "逐句对照原始需求和批注"}</dd>
                    <dd><b>{origin?.functions[6] ?? "直觉"}</b>{origin?.functions[7] ?? "从几条批注推想目标的变化"}</dd>
                  </dl>
                  <footer>{origin?.functions[8] ?? "再看怎样判断 · 思维与情感"}</footer>
                </article>
                <article><small>{origin?.roles[0] ?? "十二原型 · 角色动机"}</small><h4>{origin?.roles[1] ?? "我为什么主动接手？"}</h4>
                  <p>{origin?.roles[2] ?? "回想交稿后，哪件事解决了才让自己松一口气？"}</p>
                  <dl className={concept.branches}>
                    <dt>{origin?.roles[3] ?? "接手修改方案"}</dt>
                    <dd><b>{origin?.roles[4] ?? "智者"}</b>{origin?.roles[5] ?? "终于弄懂误解从哪里开始"}</dd>
                    <dd><b>{origin?.roles[6] ?? "照顾者"}</b>{origin?.roles[7] ?? "同事终于能按时下班"}</dd>
                  </dl>
                  <footer>{origin?.roles[8] ?? "两种动机可以同时出现"}</footer>
                </article>
              </ConceptPair>
            <aside className={layout.note}>
              <h4>
                {t(
                  "十二原型分数能换算成八维分数吗？",
                  "十二原型分數能換算成榮格八維分數嗎？",
                  "Can I convert archetype scores to cognitive function scores?",
                )}
              </h4>
              <p>
                {t(
                  "不能。费马 48 题只评估你对十二种角色描述的认同程度，",
                  "不能。費馬 48 題只評估你對十二種角色描述的認同程度，",
                  "No. FermatMind’s 48 items measure how closely you identify with twelve role descriptions. You get ",
                )}
                <a href="#trio-method">
                  {t(
                    "每个原型用 4 道题独立计分",
                    "每個原型的 4 題合計後換算成一項分數",
                    "one score per archetype based on 4 items",
                  )}
                </a>
                {t(
                  "。即使智者排在第一，也无法据此判断你更常用内倾思维还是外倾思维。",
                  "。即使智者排在第一，也無法據此判斷你更常用內傾思考還是外傾思考。",
                  ". Even a top Sage score can’t tell whether you use introverted or extraverted thinking more often.",
                )}
              </p>
            </aside>
            <h3>
              {t(
                "常扮演的角色，和人格面具、阴影有什么关系？",
                "常扮演的角色，和人格面具、陰影有什麼關係？",
                "How do familiar roles relate to the persona and shadow?",
              )}
            </h3>
            <p>
              {t(
                "如果每次都由你接手，同事可能渐渐认定「有事找你就行」。你为适应团队期待而展示的那一面，荣格称为「人格面具」（Persona）。如果你连对自己都很难承认「我也想有人帮我」，这份需要或许值得从",
                "如果每次都由你接手，同事可能漸漸認定「有事找你就行」。你為了回應團隊期待而展現的那一面，榮格稱為「人格面具」（Persona）。如果你連對自己都很難承認「我也想有人幫我」，這份需要或許值得從",
                "If you always step in, colleagues may decide you’re the one to call. Jung called the public face you adopt to meet social expectations the persona. If it’s hard even to admit to yourself that you want help too, consider that need through the lens of the ",
              )}
              <a href="https://www.thesap.org.uk/articles-on-jungian-psychology-2/about-analysis-and-therapy/the-shadow/">
                {t("「阴影」（Shadow）", "「陰影」（Shadow）", "shadow")}
              </a>
              {t(
                "的角度去理解。这两个概念用来讨论人怎样适应外界期待、又可能忽略自己哪些感受。读",
                "的角度來理解。這兩個概念讓你思考自己如何適應外界的期待，又可能忽略了哪些感受。閱讀",
                ". These concepts invite you to reflect on how you meet others’ expectations and which feelings you might overlook. As you read the ",
              )}
              <a href={guide}>{t("十二原型指南", "十二原型指南", "archetype guide")}</a>
              {t(
                "时，不妨想想，上次有人主动分担，你能安心把事情交出去吗？",
                "時，不妨想想，上次有人主動分擔，你能安心把事情交出去嗎？",
                ", ask yourself whether you could comfortably let go the last time someone offered to help.",
              )}
            </p>
            {locale === "en" && <p>FermatMind’s 48 items ask how closely you identify with each role. They can’t identify your persona or shadow. Take the Sage score of 87.5 in the <a href="#profiles">sample report</a>. Ask the respondent about a time they pressed for an explanation and another time they felt just as curious but stayed quiet. What changed about the deadline or who was responsible for the decision?</p>}
            {locale === "zh-TW" && <p>費馬的 48 題只記錄你對角色描述的認同程度，無法直接測出人格面具或陰影。以<a href="#profiles">公開報告範例</a>中智者的 87.5 分為例，可以請填答者回想兩次經驗。哪一次主動追問了原因？哪一次明明很好奇，卻沒開口？比較當時的時間壓力和分工，會比直接認定自己就是智者更有收穫。</p>}
            {locale === "zh" && <p>费马的 48 道题只记录你对角色描述的认同程度，无法直接测出人格面具或阴影。比如<a href="#profiles">公开样张</a>里智者得了 87.5 分，你可以请答题者讲一次主动追问原因的经历，再讲一次明明好奇却没有追问的经历。比较两次的时间压力和分工，往往比给人贴上一个固定称呼更有用。</p>}
          </div>
        );
      case "classificationMatrix":
        return (
          <figure className={css.compass}>
            <figcaption>
              {t(
                "四组动机之间的两对张力",
                "四組動機之間的兩對張力",
                "Two tensions across four groups of motives",
              )}
            </figcaption>
            {[
              [0, 2],
              [3, 1],
            ].map((pair) => (
              <div key={pair[0]}>
                {pair.map((index) => {
                  const [title, , ...members] = families[index];
                  return (
                    <article key={title}>
                      <strong>{title}</strong>
                      <span>{members.join(" · ")}</span>
                    </article>
                  );
                })}
              </div>
            ))}
            <p>
              {t(
                "同一人可以同时看重两端。比如你既想打破借阅限制，也希望新办法能长期实行。读下面四个场景时，试着找出哪一种结果最让你满意。",
                "同一人可以同時看重兩端。比如你既想打破借閱限制，也希望新辦法能長期實行。閱讀以下四個情境時，試著找出哪一種結果最讓你滿意。",
                "You can value both ends at once. You might want to challenge borrowing restrictions and still want a lasting solution. In the four scenes below, which outcome would satisfy you most?",
              )}
            </p>
          </figure>
        );
      case "caseComparison": {
          const panel=(i:number,question:string,note:string,ask:string)=>{
            const example=jung.examples[i];
            return {label:example.source,question,custom:<div className={r.roles}>
              <Tracks example={example} compact/>
              <p><strong>{t("怎么读","怎麼讀","How to read it")}</strong>{locale==="en"?" ":null}{note}</p><p><strong>{t("试着问自己","試著問自己","Ask yourself")}</strong>{locale==="en"?" ":null}{ask}</p>
            </div>};
          };
          if(locale==="zh-TW")return <ReportGuide locale={locale} extra={readings} summary={[
            ["免費結果","智者 87.5 分代表什麼？","智者 87.5","探索者 75",<>智者的四題合計 18 分，比探索者多 2 分。依照<a href="#trio-method">四題的計分方式</a>換算後，兩者相差 12.5 分。光看 87.5 分，無法知道你在所有受測者中的排名，也不能說智者占了你性格的 87.5%。</>],
            ["情境練習","選課時，你願意多花時間做哪件事？","查證資料","親自試做",<>你可能會先查課程大綱、看學長姐的心得，也想親自試試另一種解題方式。兩種動機可以並存。可另購的完整報告提供情境練習，幫你回想自己在哪個環節最投入。</>]
          ]} title="前兩名並列，跟十二項分數都很接近有什麼不同？" hint="三張圖的原型順序相同。比較長條的長度，回想一次你做過的選擇。" scale="認同分數"
          pairs={[
            panel(0,"前兩名相差 12.5 分，只看智者就夠了嗎？","探索者也有 75 分。你查資料可能是想弄懂原因，也可能是為了出發前做好準備。",jung.examples[0].action),
            panel(1,"兩項同為 75 分，還要看第三名嗎？","探索者與創造者並列，魔術師有 68.75 分，只差一個刻度。接下新專案時，這三種動機都值得想一想。",jung.examples[1].action),
            panel(2,"十二項只差一個刻度，排名還重要嗎？","最低 50 分，最高 56.25 分，差距相當於一題改選相鄰選項。常選中間選項也會讓分數集中，無法據此判定十二種能力一樣強。",jung.examples[2].action)
          ]} end={["最低分能提供什麼線索？",<>範例中的英雄只有 6.25 分。假如你一直查資料，卻遲遲沒動手，先寫下還缺哪項資訊，再挑一件十分鐘內能試完的事。做完後回想一下，當初讓你猶豫的是證據不足，還是怕第一次就做錯？光憑低分無法判斷你有沒有勇氣。</>]}
          sample={<SampleLink href={sample}>查看十二原型公開報告範例</SampleLink>}/>;
          if(locale==="en")return <ReportGuide locale={locale} extra={readings} summary={[
            ["Free profile","What does a Sage score of 87.5 mean?","Sage 87.5","Explorer 75",<>The four Sage answers total 18, two points more than Explorer. The <a href="#trio-method">four-item scoring formula</a> turns that gap into 12.5 points on a 0–100 scale. The score tells you neither your percentile nor what percentage of you is a Sage.</>],
            ["Practice scenario","How would you choose a course?","Check the evidence","Try it yourself",<>You might look up the syllabus and read student reviews, then try a new way to solve a sample problem. Both motives can play a part. The optional paid report includes exercises to help you notice which step held your attention.</>]
          ]} title="How does a tie at the top differ from a cluster of twelve scores?" hint="The roles appear in the same order in each chart. Compare the bars and recall a choice you made." scale="Agreement"
          pairs={[
            panel(0,"With a 12.5-point lead, is Sage the whole story?","Explorer also scores 75. You might enjoy the research itself or see it as preparation for a field visit.",jung.examples[0].action),
            panel(1,"If two roles tie at 75, does third place matter?","Explorer and Creator share the lead. Magician scores 68.75, just one step behind. Think about all three when you recall why you took on a project.",jung.examples[1].action),
            panel(2,"How much does rank tell you when all twelve scores are close?","The range from 50 to 56.25 is just one response step on one item. Frequently choosing the middle option can produce a cluster. It tells you little about how your abilities compare.",jung.examples[2].action)
          ]} end={["What can your lowest score tell you?",<>Hero scores 6.25 in the sample. Next time research keeps you from starting, write down the key fact you still need. Pick a small step you can try in ten minutes. Looking back, did you lack evidence or worry about getting it right the first time? A low score alone proves neither a lack of courage nor a suppressed need.</>]}
          sample={<SampleLink href={sample}>View the full sample archetype report</SampleLink>}/>;
          return <ReportGuide extra={readings} summary={[
            ["免费轮廓","智者 87.5 分代表什么？","智者 87.5","探索者 75",<>智者的四题合计 18 分，比探索者多 2 分。按<a href="#trio-method">四题计分方法</a>换算后相差 12.5 分。这个读数无法说明你在人群中的排名，也不能说性格里有 87.5% 是智者。</>],
            ["场景练习","选课时，你愿意在哪一步多花时间？","查证依据","亲手尝试",<>一边查课程依据和往届反馈，一边想换种方法解题，两种动机可以同时出现。可选购的完整报告提供场景练习，帮助你回想自己在哪一步最投入。</>]
          ]} title="前两项并列，和十二项都接近有什么区别？" hint="每张图都按同一顺序列出角色。比较柱长，再回忆一次具体选择。" scale="认同分数"
          pairs={[
            panel(0,"前两项相差 12.5 分，要只看智者吗？","探索者也有 75 分。查资料可能是享受求知，也可能只为出发做准备。","上次调研找到可靠答案后，你还有多想去现场？"),
            panel(1,"两项同为 75 分，第三项还重要吗？","探索者和创造者并列，魔术师 68.75 分，只低一档。可以把三项放在一起比较。","如果目的地由你选，但必须沿用旧方法，你最舍不得放弃什么？"),
            panel(2,"十二项只差一档，还要按名次读吗？","最低 50 分，最高 56.25 分，差距只相当于一题改变一档。分数集中不能证明十二种能力一样强。","哪件事没人要求，你也愿意主动投入时间？")
          ]} end={["最低分能给你什么线索？",<>样张里英雄得了 6.25 分。查资料迟迟没动手时，写下还缺哪条信息，再选一件十分钟就能试完的事。试过以后再看，卡住你的是缺少证据，还是担心第一次就得做对？低分本身不能证明你缺乏勇气。</>]}
          sample={<SampleLink href={sample}>查看十二原型公开样张</SampleLink>}/>;
        }
      case "fourItemRange": {
        const rangePlot = <figure className={css.roleScale}>
              <figcaption>
                {t(
                  "原型得分 =（四题合计 − 4）× 6.25",
                  "原型得分 =（四題合計 − 4）× 6.25",
                  "Archetype score = (four-item total − 4) × 6.25",
                )}
              </figcaption>
              <svg
                className={css.slope}
                viewBox={locale==="zh" ? "0 0 390 234" : "0 -14 390 260"}
                role="img"
                aria-label={t(
                  "四题合计 4 到 20 分，线性换算至 0 到 100 分。12 对应 50，18 对应 87.5。",
                  "四題合計 4 到 20 分，線性換算至 0 到 100 分。12 對應 50，18 對應 87.5。",
                  "Totals from 4 to 20 map linearly to 0 to 100. A 12 maps to 50 and 18 to 87.5.",
                )}
              >
                <g fill="currentColor" fontSize="14">
                  <text x="8" y={locale==="zh" ? 16 : 7}>
                    {t("报告分数", "報告分數", "Report score")}
                  </text>
                  {[0, 25, 50, 75, 100].map((v) => (
                    <g key={v}>
                      <text x="35" y={195 - v * 1.6} textAnchor="end">
                        {v}
                      </text>
                      <path
                        d={"M44 " + (190 - v * 1.6) + "H364"}
                        stroke={v === 50 ? "#c6e8d7" : "#ffffff35"}
                        strokeDasharray={v === 50 ? "4 3" : "0"}
                      />
                    </g>
                  ))}
                  <path d="M44 30V190H364" fill="none" stroke="#adc9bc" />
                  <path d="M204 190V110M324 190V50" stroke="#c6e8d7" strokeDasharray="4 3" />
                  <path d="M44 190L364 30" stroke="#ffca86" strokeWidth="2.5" />
                  {Array.from({ length: 17 }, (_, i) => (
                    <circle
                      key={i}
                      cx={44 + 20 * i}
                      cy={190 - 10 * i}
                      r={i === 8 || i === 14 ? 5 : 2.2}
                      fill={i === 8 ? "white" : "#ffca86"}
                    />
                  ))}
                  {[4, 8, 12, 16, 18, 20].map((v) => (
                    <text key={v} x={44 + 20 * (v - 4)} y="209" textAnchor="middle">
                      {v}
                    </text>
                  ))}
                  <text x="204" y="230" textAnchor="middle">
                    {t("四题合计", "四題合計", "Four-item total")}
                  </text>
                  <text x="193" y="96" textAnchor="end">
                    {t("中点 12 → 50", "中點 12 → 50", "Midpoint 12 → 50")}
                  </text>
                  <text x="307" y="47" textAnchor="end" fill="#ffcf93">
                    {t("智者 18 → 87.5", "智者 18 → 87.5", "Sage 18 → 87.5")}
                  </text>
                </g>
              </svg>
              <p>
                {t(
                  "横轴是四题合计，纵轴是报告分数。圆点标出所有可能的得分，虚线标出中点和智者示例。",
                  "橫軸是四題合計，縱軸是報告分數。圓點標出所有可能的得分，虛線標出中點和智者示例。",
                  "The horizontal axis shows the four-item total and the vertical axis the report score. Dots mark every possible score. Dashed lines show the midpoint and Sage example.",
                )}
              </p>
            </figure>;
        return rangePlot;
      }
      case "roleShift":
      {
        const shift = <figure className={css.roleChange}>
              <figcaption>
                <span>{t("三项分数怎样换位", "三項分數怎樣換位", "How three scores change rank")}</span>
                <small>
                  {t(
                    "教学示意（非真实复测记录）",
                    "教學示意（非真實再測記錄）",
                    "Illustration only · Fictional retest",
                  )}
                </small>
              </figcaption>
              <div className={css.shiftPlot}>
                <div>
                  <strong>{t("第一次", "第一次", "First")}</strong>
                  <strong>{t("第二次", "第二次", "Second")}</strong>
                </div>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  {(
                    [
                      t("统治者", "統治者", "Ruler"),
                      t("探索者", "探索者", "Explorer"),
                      t("智者", "智者", "Sage"),
                    ] as const
                  ).map((name) => (
                    <line
                      key={name}
                      x1="0"
                      x2="100"
                      y1={(75 - changes[name][0]) * 8}
                      y2={(75 - changes[name][1]) * 8}
                      stroke={
                        name === t("统治者", "統治者", "Ruler")
                          ? "#8edbc4"
                          : name === t("探索者", "探索者", "Explorer")
                            ? "#ffca89"
                            : "#e3ece8"
                      }
                      strokeWidth="3"
                      strokeDasharray={name === t("智者", "智者", "Sage") ? "5 5" : undefined}
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </svg>
                <div>
                  <span>
                    {t("统治者", "統治者", "Ruler")} <b>{changes[names[4]][0]}</b>
                  </span>
                  <span>
                    <b>{changes[names[2]][1]}</b> {t("探索者", "探索者", "Explorer")}
                  </span>
                </div>
                <div>
                  <span>
                    {t("智者", "智者", "Sage")} <b>{changes[names[1]][0]}</b>
                  </span>
                  <span>
                    <b>{changes[names[1]][1]}</b> {t("并列", "並列", "Tie")}
                    <br />
                    {t("统治者、智者", "統治者、智者", "Ruler, Sage")}
                  </span>
                </div>
                <div>
                  <span>
                    {t("探索者", "探索者", "Explorer")} <b>{changes[names[2]][0]}</b>
                  </span>
                </div>
              </div>
              <p>
                {t(
                  "图中只展示 62.5 至 75 分。连线连接两次作答，虚线表示智者的分数保持不变。",
                  "圖中只展示 62.5 至 75 分。線條連接兩次作答的分數，虛線表示智者的分數保持不變。",
                  "Only 62.5 to 75 is shown. Lines connect the two attempts. The dashed line shows the unchanged Sage score.",
                )}
              </p>
            </figure>;
        return shift;
      }
      case "roleApplications":
        return (
          <div className={css.practice}>
            <div className={css.applicationGrid}>
              {applications.map(([role, context, heading, body, quote]) => (
                <article key={role} data-application-role={role}>
                  <strong>{role}</strong>
                  <small>{context}</small>
                  <h3>{heading}</h3>
                  <p>{body}</p>
                  <span>
                    {locale === "en" ? "“" : "「"}
                    {quote}
                    {locale === "en" ? "”" : "」"}
                  </span>
                </article>
              ))}
            </div>
            <p>
              {t(
                "同事只想请你看结论，就把准备接手的计算留给他。",
                "一句話是否合適，要看對方怎麼回應。比如你提出一起算第一條資料，同事卻說他已經算完，只想請你查核結論。聽到這裡，先把原來準備接手的工作放下。",
                "The other person’s response tells you whether the words fit. You offer to work out the first entry together. Your colleague has finished and wants only a check of the conclusion. Set aside the work you planned to take over.",
              )}
            </p>
            <h3>
              {t(
                "同一个请求，怎样说得更容易回应？",
                "同一個請求，怎樣說得更容易回應？",
                "How can you make the same request easier to answer?",
              )}
            </h3>
            <p>
              {t(
                "比起「你怎么总让我收拾残局」，试着说清事实、需要和下一步。",
                "假設這週你已經替同事調整了三次時程。你想幫他趕上進度，也想留出自己的寫作時間。把事實、需要和下一步分開說，比一句「你怎麼總讓我收拾殘局」更容易讓人聽清你希望改變什麼。",
                "You’ve adjusted a colleague’s schedule three times this week. You want to help them catch up and protect your writing time. Separate the facts, your needs and the next step. That makes the change you want clearer than asking “Why am I always cleaning up after you?”",
              )}
            </p>
            <figure>
              <ol>
                <li>
                  <b>{t("说清发生的事", "說清發生的事", "Describe what happened")}</b>
                  <span>
                    {t(
                      "这周我帮你改了三次排期。",
                      "這週我幫你改了三次時程。",
                      "I’ve helped change your schedule three times this week.",
                    )}
                  </span>
                </li>
                <li>
                  <b>{t("说出自己的需要", "說出自己的需要", "State your need")}</b>
                  <span>
                    {t(
                      "我想留出下午写完自己的稿子。",
                      "我想留出下午寫完自己的稿件。",
                      "I’d like the afternoon to finish my own draft.",
                    )}
                  </span>
                </li>
                <li>
                  <b>{t("约定下一步", "約定下一步", "Agree on a next step")}</b>
                  <span>
                    {t(
                      "周四一起看进度，之前你先排，好吗？",
                      "週四一起看進度，之前你先排，好嗎？",
                      "Could you plan it yourself until we check progress together Thursday?",
                    )}
                  </span>
                </li>
              </ol>
              <figcaption>
                {t(
                  "对话示例 · 把「我总在替人负责」换成一件能一起商量的事。",
                  "對話示例 · 把「我總在替人負責」換成一件能一起討論的事。",
                  "Sample conversation · Turn “I always take responsibility for others” into something you can discuss together.",
                )}
              </figcaption>
            </figure>
            <p>
              {t(
                "如果周四太晚，问问哪一步今天必须定。展开下表换个场景练习。",
                "如果對方說週四太晚，就接著問哪一步今天必須定下來。下面三個場景可以展開對照，看看同一個動作背後還有哪些可能。",
                "If Thursday sounds too late, ask which step needs a decision today. Expand the next three situations to compare possible reasons for the same action.",
              )}
            </p>
          </div>
        );
      case "toolChoice":
        return (
          <div className={css.practice}>
            <h3>
              {t(
                "想了解自己的角色，还是想选一份工作？",
                "想了解自己的角色，還是想選一份工作？",
                "Are you exploring your roles or choosing a job?",
              )}
            </h3>
            <p>
              {t(
                "喜欢替团队解围，可能是你常扮演的角色。是否愿意每天处理客户投诉、能否接受轮班，还需要分别看工作兴趣和现实条件。选择下一份测评时，先想清楚哪个问题还没有答案。",
                "喜歡替團隊解圍，可能是你常扮演的角色。是否願意每天處理客戶投訴、能否接受輪班，還需要分別看工作興趣和現實條件。選擇下一份測驗時，先想清楚哪個問題還沒有答案。",
                "Helping a team out of trouble may be a familiar role. Enjoying the work of handling customer complaints every day and accepting shift work are separate questions about interests and practical constraints. Before choosing another test, identify the question you still need answered.",
              )}
            </p>
          </div>
        );
      case "careerPractice":
        return (
          <div className={css.practice}>
            <p>
              {t(
                "题量对应本站各测评版本。不同问卷使用各自的量尺，分数不能直接换算。",
                "題量對應本站各測驗版本。不同問卷使用各自的量尺，分數不能直接換算。",
                "Item counts refer to the versions offered here. The questionnaires use different scales and scores can’t be converted directly.",
              )}
            </p>
            <nav aria-label={t("原型与职业探索", "原型與職業探索", "Archetypes and career exploration")}>
              <Link href={sample}>
                {t("查看十二原型样张", "查看十二原型報告範例", "View the archetype sample")}
              </Link>
              <Link href={`/${locale}/tests/holland-career-interest-test-riasec`}>
                {t(
                  "了解霍兰德职业兴趣测试",
                  "了解霍蘭德職業興趣測驗",
                  "Explore the Holland career interest test",
                )}
              </Link>
            </nav>
            <h3>
              {t(
                "能用原型名称介绍自己吗？",
                "能用原型名稱介紹自己嗎？",
                "Can I use an archetype to introduce myself?",
              )}
            </h3>
            <p>
              {t(
                "比起「我是创造者」，面试官更容易理解「我把新人要查的三份说明合成一页，拿给两位新同事试用，再按他们卡住的地方改了两次」。只写自己确实做过的事，分清个人贡献和团队成果。没有统计节省了多少时间，就把改动和反馈讲清楚。",
                "比起「我是創造者」，面試主管更容易理解「我把新人要查的三份說明合成一頁，拿給兩位新同事試用，再按他們卡住的地方改了兩次」。只寫自己確實做過的事，分清個人貢獻和團隊成果。沒有統計節省了多少時間，就把改動和回饋講清楚。",
                "An interviewer learns more from “I combined three guides into one page, tested it with two new hires and revised it twice where they got stuck” than from “I’m a Creator.” Stick to what you did and distinguish your contribution from team results. If you didn’t measure time saved, describe the changes and feedback.",
              )}
            </p>
          </div>
        );
      case "discreteSteps":
        return (
          <div className={holland.zhEditorialBody + " " + css.jungEvidence}>
            <h3>
              {t(
                "信度和效度分别看什么？",
                "信度和效度分別看什麼？",
                "What do reliability and validity tell us?",
              )}
            </h3>
            <p>
              {t(
                "信度关注测量结果的一致性，效度关注证据能否支持你对分数的解释。假如四道题都问「你是否主持会议」，答案可能很一致，却很难分清你喜欢统筹，还是工作要求你主持。",
                "信度看的是測量結果是否一致，效度看的是證據能否支持你對分數的解釋。假如四道題都問「你是否主持會議」，答案可能很一致，卻很難分清你喜歡統籌，還是工作要求你主持。",
                "Reliability concerns consistency. Validity concerns the evidence supporting an interpretation. Four items asking whether you chair meetings might agree closely yet fail to distinguish enjoying coordination from having to chair meetings for work.",
              )}
            </p>
            <ul className={holland.zhEditorialChecks}>
              <li>
                <Check size={17} aria-hidden />
                <span>
                  <strong>{t("内部一致性。", "內部一致性。", "Internal consistency. ")}</strong>
                  {t(
                    "在一组受测者中，同一原型的四道题得分是否相关？一个人四题都选了同一档，算不出这个指标。",
                    "比較一群受測者的作答時，同一原型的四道題得分是否相關？單憑一個人的四個答案，即使全選同一項，也無法估算內部一致性。",
                    "Across respondents, do answers to the four items for a given archetype tend to vary together? One person’s four answers can’t establish internal consistency, even if all four are identical.",
                  )}
                </span>
              </li>
              <li>
                <Check size={17} aria-hidden />
                <span>
                  <strong>{t("重测信度。", "再測信度。", "Test–retest reliability. ")}</strong>
                  {t(
                    "同一批人在相近条件下再次作答，十二项分数有多稳定？比较时还要考虑两次间隔多久、这期间生活角色有没有变化。",
                    "同一批人在相近條件下再次作答，十二項分數有多穩定？比較時還要考慮兩次間隔多久、這期間生活角色有沒有變化。",
                    "How stable are the twelve scores when the same people repeat the test under similar conditions? Consider the interval and any changes in life roles.",
                  )}
                </span>
              </li>
              <li>
                <Check size={17} aria-hidden />
                <span>
                  <strong>{t("构念效度。", "構念效度。", "Construct validity. ")}</strong>
                  {t(
                    "智者和探索者都可能喜欢新知识。要把分数解释成求知与探索两种倾向，需要检验题目能否区分追问原理和亲身尝试。",
                    "智者和探索者都可能喜歡新知識。要把分數解釋成求知與探索兩種傾向，需要檢驗題目能否區分追問原理和親身嘗試。",
                    "Sages and Explorers may both enjoy new knowledge. Interpreting scores as distinct tendencies requires testing whether items distinguish seeking principles from trying something firsthand.",
                  )}
                </span>
              </li>
            </ul>
            <p>
              <a href={pmaiManual}>{t("PMAI 技术手册", "PMAI 技術手冊", "The PMAI technical manual")}</a>
              {t(
                "提供了该量表的研究数据。费马 48 题独立编写，题目和计分规则不同，不能沿用 PMAI 的信效度结论。",
                "提供了該量表的研究資料。費馬 48 題自行編製，題目和計分規則不同，不能沿用 PMAI 的信效度結論。",
                " reports research on that instrument. FermatMind developed its 48 items independently. Different questions and scoring prevent transferring PMAI reliability and validity findings. ",
              )}
              <a href="https://www.testingstandards.net/open-access-files.html">
                {t(
                  "查阅《教育与心理测量标准》",
                  "查閱《教育與心理測量標準》",
                  "Read the Standards for Educational and Psychological Testing",
                )}
              </a>
            </p>
            <h3>
              {t(
                "报告上相差 6.25 分，意味着什么？",
                "報告上相差 6.25 分，意味著什麼？",
                "What does a gap of 6.25 points mean?",
              )}
            </h3>
            <p>
              {t(
                "每个原型由四道题计分，四题合计从 4 分到 20 分。按",
                "每個原型由四道題計分，四題合計從 4 分到 20 分。按",
                "Each archetype has four items totaling 4 to 20. Under the ",
              )}
              <a href="#trio-method">{t("计分规则", "計分規則", "scoring rules")}</a>
              {t(
                "，合计每增加 1 分，报告分就增加 6.25 分。下面用公开样张中的探索者得分演示一次假设变化。",
                "，合計每增加 1 分，報告分就增加 6.25 分。下面用公開範例中的探索者得分示範一次假設變化。",
                ", each additional 1 point adds 6.25 to the report score. The public sample’s Explorer score illustrates a hypothetical change below.",
              )}
            </p>
            <figure className={holland.zhAccuracyFigure}>
              <strong>
                {t(
                  "一题提高一档，探索者分数怎样变？",
                  "一題提高一格，探索者分數怎樣變？",
                  "How does raising one answer one step affect Explorer?",
                )}
              </strong>
              <div className={holland.zhAccuracyPlot} aria-hidden="true">
                <div className={holland.zhAccuracyChange}>
                  <span>
                    {t("一题提高一档　+6.25 分", "一題提高一格　+6.25 分", "One step up · +6.25 points")}
                  </span>
                </div>
                <div className={holland.zhAccuracyScale}>
                  {[62.5, 68.75, 75, 81.25, 87.5].map((score) => (
                    <div key={score} data-point={score === 75 ? "from" : score === 81.25 ? "to" : undefined}>
                      <i />
                      <span>{score}</span>
                    </div>
                  ))}
                </div>
              </div>
              <figcaption>
                {t(
                  "其余三题不变，四题合计从 16 增至 17，报告分从 75 升至 81.25。6.25 分是换算步长，不能用来估计测量误差或划定置信区间。",
                  "其餘三題不變，四題合計從 16 增至 17，報告分從 75 升至 81.25。6.25 分是換算步長，不能用來估計測量誤差或劃定信賴區間。",
                  "With the other three unchanged, the total rises from 16 to 17 and the score from 75 to 81.25. The 6.25-point step can’t estimate measurement error or establish a confidence interval.",
                )}
              </figcaption>
            </figure>
            <p>
              {t(
                "如果最高分和最低分相差不超过一档，先看",
                "只有最高分與最低分相差不超過一格時，報告才不指定主原型。這時請先看",
                "The report names no primary archetype only when the highest and lowest scores are within one step of each other. Start with the ",
              )}
              <a href="#profiles">{t("整张分布", "整張分布", "overall pattern")}</a>
              {t(
                "。如果只有前两项接近，把两个角色放在同一件事里比较。遇到名次互换，可以对照",
                "。如果只有前兩項分數接近，請用同一件事比較這兩種角色。若再測時名次互換，先看同一個角色前後相差多少，再對照",
                ". If only the top two scores are close, compare those roles in one situation. If their ranks switch, check how much each score changed and compare the ",
              )}
              <a href="#contexts">{t("两次作答的情境", "兩次作答的情境", "circumstances of both attempts")}</a>
              {locale === "en" ? "." : "。"}
            </p>
            <h3>
              {t(
                "什么时候值得找别人一起看报告？",
                "什麼時候值得找別人一起看報告？",
                "When is it worth reviewing a report with someone else?",
              )}
            </h3>
            <p>
              {t(
                "如果你在考虑要不要带团队，可以带上报告和一次真实的分工记录，请同事指出哪些安排帮到了他、哪些决定让他没机会参与。统治者得分高，说明你认同这组描述。判断带队能力还需要看团队反馈和任务结果。",
                "如果你在考慮要不要帶領團隊，可以帶上報告和一次真實的分工記錄，請同事指出哪些安排幫到了他、哪些決定讓他沒機會參與。統治者得分高，說明你認同這組描述。判斷領導能力還需要看團隊回饋和任務結果。",
                "Considering team leadership? Bring the report and a real task assignment record to a colleague. Ask which arrangements helped and which decisions left them out. A high Ruler score reflects agreement with those descriptions. Assessing leadership also requires team feedback and task outcomes.",
              )}
            </p>
            <p>
              {t(
                "各项分数独立计算，既非人格占比，也不代表人群百分位。报告适合自我观察和沟通练习，不能用于临床诊断、招聘筛选、岗位分配或判定伴侣是否合适。",
                "各項分數獨立計算，既非人格佔比，也不代表群體中的百分等級。報告適合自我觀察和溝通練習，不能用於臨床診斷、招募篩選、職務分配或判定伴侶是否合適。",
                "Each score is calculated separately. They measure neither shares of personality nor population percentiles. Use the report for self-observation and communication practice, never clinical diagnosis, screening job applicants, assigning people to jobs or judging partner compatibility.",
              )}
            </p>
          </div>
        );
      case "sourceScope":
        if(locale==="zh")return <>
          <Science intro={["从一个动作能看出角色动机吗？",
            "店员说处理退货太慢，你想去门店看一次。你可能想找到拖慢流程的原因，也可能想试试另一条路径。别人看到的都是你出发去了门店。",
            <>荣格的<a href={sources[0].href}>原型理论</a>讨论反复出现的心理模式。皮尔逊后来用<strong>十二个原型</strong>描述个人成长。借用智者和探索者这两个角色，可以为同一个动作提出两种解释。</>,
            "要区分这两种解释，可以换个条件再问。假如已经有一份详尽的调查报告，哪件事还会吸引你去现场？",
            <a key="pearson" href={sources[1].href}>皮尔逊 · 十二原型与个人成长</a>
          ]} diagram={<RoleEvidence/>} comparison={[
            ["怎样了解一个人喜欢的角色？","问他上周最想再做一次的工作。喜欢理清混乱的人，可能享受追查原因，却不喜欢连续访谈。做项目协调时，他可能喜欢安排进度，却不愿每天催交。",
            "把喜欢和回避的任务各列一项，再向从业者打听它们各占多少时间。角色描述帮你找到要问的问题。",null],
            ["怎样判断一项工作做得好不好？","改进退货流程时，可以事先约定观察两件事，顾客等了多久，店员有没有选错订单。即使一个人很喜欢尝试新方法，效果也要靠实际记录来判断。",
            "问卷收集自我描述，现场记录反映任务表现。两者能否相互预测，需要用同一批人的数据检验。",null]
          ]} heading="皮尔逊与马尔原型指标（PMAI）有哪些证据？" studies={[
            ["调查问的是哪种满意度？","270 人","南非服务业在职远程教育本科生","Coetzee 发现原型主题、职业取向和对自身就业能力的满意程度存在关联。受访者评价的是自己找到工作的能力。调查没有用实际录用记录或绩效评分验证预测能力。",<a key="coetzee" href="https://ir.unisa.ac.za/handle/10500/12047">Coetzee（2012）· 职业调查</a>],
            ["同组题目的一致性怎样？","5,000 条","PMAI 技术手册分析的作答记录","现实者和变革者两个分量表的内部一致性系数低于手册采用的 0.70 参考值。作者没有计算重测相关，因此单看这些记录，无法判断同一个人的排序多久会变化。",<a key="manual" href={pmaiManual}>Blandin 等（2021）· 技术手册第 4 章</a>]
          ]} note={["费马 48 题能用这些数字解释吗？",<>两份资料涉及不同版本的 PMAI，样本量不能换算成费马的准确率。读自己的结果时，可以用下面的练习分清自己愿意做什么，以及实际做得如何。</>]}/>
          {classroom()}
          <p>这一周，每次想再查一份资料时，写下什么信息会改变决定。周末各找一次求证帮了忙和耽误行动的经历。想进一步比较喜欢的工作任务，可以试试<Link prefetch={false} href="/zh/tests/holland-career-interest-test-riasec">霍兰德职业兴趣测试</Link>。如果准备复测，先<a href="#contexts">核对近期经历的变化</a>，再<a href="#profiles">比较三种分布</a>。</p>
        </>;
        if(locale==="zh-TW")return <>
          <Science intro={["從一個動作就能看出背後的動機嗎？",
            "店員說退貨流程太慢，你想去門市看一看。你可能想找出卡在哪一步，也可能想試試別的做法。旁人看到的，都是你跑了一趟門市。",
            <>榮格的<a href={sources[0].href}>原型理論</a>探討反覆出現的心理模式。皮爾森後來用<strong>十二個原型</strong>描述個人成長。借用智者和探索者這兩個角色，就能為同一個動作提出兩種解釋。</>,
            "想分辨這兩種動機，可以換個條件想想。假如手邊已經有一份詳盡的調查報告，還有什麼會吸引你到現場？",
            <a key="pearson" href={sources[1].href}>皮爾森談十二原型與個人成長</a>
          ]} diagram={<RoleEvidence locale={locale}/>} comparison={[
            ["怎麼看出自己喜歡哪種角色？","想想上週做過的工作，哪一件你最想再做一次？你可能喜歡抽絲剝繭找出原因，卻不想接連訪談好幾個人。擔任專案協調人時，你也許喜歡排進度，卻不喜歡每天催件。",
            "列出一件喜歡的任務和一件想避開的任務，再請教做這份工作的人，兩者各占多少時間。角色描述能幫你找出值得追問的細節。",null],
            ["怎麼判斷工作做得好不好？","改善退貨流程前，先約好要記錄兩件事。顧客等了多久？店員有沒有選錯訂單？即使你很喜歡嘗試新方法，成效仍要靠紀錄來判斷。",
            "問卷記錄你怎麼看自己，現場紀錄反映你實際做得如何。要了解前者能否預測後者，得蒐集同一批人的兩種資料來檢驗。",null]
          ]} heading="皮爾森與馬爾原型指標（PMAI）有哪些研究證據？" studies={[
            ["研究問的是哪一種滿意度？","270 人","在南非服務業任職、透過遠距教學攻讀學士學位的學生","Coetzee 發現，原型主題、職涯取向和受訪者對自身就業能力的滿意程度有關。受訪者評估的是自己找工作的能力。研究並未用實際錄取紀錄或績效評分檢驗預測能力。",<a key="coetzee" href="https://ir.unisa.ac.za/handle/10500/12047">Coetzee（2012）的職涯調查</a>],
            ["同一組題目的一致性如何？","5,000 筆","PMAI 技術手冊分析的作答紀錄","現實者和變革者兩個分量表的內部一致性係數低於手冊採用的 0.70 參考值。作者沒有計算重測相關，光看這些紀錄無法判斷同一個人的排序多久會改變。",<a key="manual" href={pmaiManual}>Blandin 等人（2021）技術手冊第 4 章</a>]
          ]} note={["能用這些數字說明費馬 48 題的準確度嗎？","兩份資料探討的是不同版本的 PMAI。樣本數無法換算成費馬測驗的準確率。試試下面的練習，分開觀察自己想做什麼、實際做得如何。"]}/>
          {classroom()}
          <p>接下來一週，每次想多查一份資料時，寫下什麼資訊會改變你的決定。週末各找一次查證幫上忙和耽誤行動的經驗。想比較自己喜歡的工作任務，可以試試<Link prefetch={false} href="/zh-TW/tests/holland-career-interest-test-riasec">霍蘭德職業興趣測驗</Link>。想再測一次，先<a href="#contexts">回顧最近的生活變化</a>，再<a href="#profiles">比較三種分布</a>。</p>
        </>;
        return <>
          <Science intro={["Can you infer a motive from one action?",
            "A store clerk says returns take too long. You offer to visit the store. You might want to find the cause of the delay or try a different process. All your colleagues see is the visit.",
            <>Jung’s <a href={sources[0].href}>theory of archetypes</a> explores recurring psychological patterns. Carol Pearson later used <strong>twelve archetypes</strong> to describe personal growth. The Sage and the Explorer offer two possible explanations for the same visit.</>,
            "To tell those explanations apart, change one detail. If you already had a thorough report on the delay, what would still make you want to go?",
            <a key="pearson" href={sources[1].href}>Pearson on the twelve archetypes and personal growth</a>
          ]} diagram={<RoleEvidence locale={locale}/>} comparison={[
            ["Which roles do you enjoy?","Think of a task from last week that you’d gladly do again. You might enjoy tracing a problem to its source but dread back-to-back interviews. As a project coordinator, you might love planning a schedule and hate sending daily reminders.",
            "Name one task you seek out and one you avoid. Ask someone in the role how much time each takes. An archetype can help you decide what to ask.",null],
            ["How well did the work go?","Before changing the returns process, agree on what to record. How long did customers wait? Did staff ever select the wrong order? Even if you love experimenting, you need those records to judge the outcome.",
            "A questionnaire captures how you describe yourself. Direct observations show how you performed. To test whether one predicts the other, researchers need both kinds of data from the same people.",null]
          ]} heading="What evidence supports the Pearson-Marr Archetype Indicator (PMAI)?" studies={[
            ["What kind of satisfaction did the survey measure?","270 students","Distance-learning undergraduates working in South Africa’s service sector","Coetzee found associations among archetypal themes, career orientations and satisfaction with one’s own employability. Students rated how satisfied they were with their ability to find work. The study didn’t test predictions against hiring records or performance ratings.",<a key="coetzee" href="https://ir.unisa.ac.za/handle/10500/12047">Coetzee’s career survey (2012)</a>],
            ["How consistent were items within each scale?","5,000 records","Responses analyzed in the PMAI technical manual","The Realist and Revolutionary subscales had internal consistency coefficients below the authors’ benchmark of 0.70. The authors didn’t estimate test–retest correlations, so these data can’t tell us how long someone’s ranking will hold.",<a key="manual" href={pmaiManual}>Blandin et al. (2021), technical manual, chapter 4</a>]
          ]} note={["What do these numbers tell us about FermatMind’s 48 questions?","The two sources cover different versions of the PMAI. Neither sample size tells us how accurate FermatMind’s test is. Try the exercise below to separate what you enjoy from how well you do it."]}/>
          {classroom()}
          <p>This week, whenever you want to check one more source, write down what information would change your decision. At the end of the week, find one time checking helped and one time it delayed action. To compare tasks you enjoy, try the <Link prefetch={false} href="/en/tests/holland-career-interest-test-riasec">Holland career interest test</Link>. Before retesting, <a href="#contexts">review recent changes in your life</a> and <a href="#profiles">compare three score patterns</a>.</p>
        </>;
    }
  }

  function classroom(){return (
            <article
              className={holland.slotSubsection + " " + css.jungWorkshop}
              aria-labelledby="jung-workshop-title"
            >
              <h3 id="jung-workshop-title">
                {t(
                  "教师与生涯顾问的 20 分钟课堂活动",
                  "教師與生涯顧問的 20 分鐘課堂活動",
                  "A 20-minute activity for teachers and career counselors",
                )}
              </h3>
              <p>
                {t(
                  "全班共用一份公开样张，模拟一次门店退货流程改进。两人一组，只讨论能观察到的动作和结果，无需提交个人分数或给同伴判型。",
                  "全班共用一份公開範例，模擬一次門市退貨流程改進。兩人一組，只討論能觀察到的動作和結果，無需提交個人分數或給夥伴判型。",
                  "Use one public sample to simulate improving a store’s returns process. In pairs, discuss only observable actions and results. Nobody needs to share personal scores or type a classmate.",
                )}
              </p>
              <div className={holland.classroom}>
                <div className={holland.timebar} aria-hidden="true">
                  {workshop.map(([minutes]) => (
                    <span key={minutes} style={{ flex: minutes }}>
                      {minutes}
                    </span>
                  ))}
                </div>
                <ol>
                  {workshop.map(([minutes, title, body]) => (
                    <li key={title}>
                      <span>
                        {minutes} {t("分钟", "分鐘", "min")}
                      </span>
                      <h4>{title}</h4>
                      <p>{body}</p>
                    </li>
                  ))}
                </ol>
                <div className={holland.links}>
                  <Link href={sample}>{t("打开公开样张", "開啟公開範例", "Open the public sample")}</Link>
                  <a href="#trio-exploration">{t("对照十二原型", "對照十二原型", "Compare twelve roles")}</a>
                  <a href="#jung-application">
                    {t("查看团队分工示例", "查看團隊分工示例", "See team role examples")}
                  </a>
                  <a href="#why-choose">{t("核对分差读法", "查核分差讀法", "Check how to read gaps")}</a>
                </div>
              </div>
            </article>
  );}
  return { RoleHero, ArchetypeVisual, Wheel };
}
