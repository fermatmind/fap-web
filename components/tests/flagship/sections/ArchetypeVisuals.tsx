import { ArrowUpRight, Check } from "lucide-react";
import iq from "../../trio/iq-an-landing.module.css";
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
export function archetypeVisuals(locale: DisplayLocale) {
  const t = wording(locale);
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
        <p>
          <b>{t("免注册免费查看", "免註冊即可免費查看", "Free without signup")}</b>　
          {t(
            "十二项独立分数、整体轮廓与领先排序。",
            "十二項分數分開計算，可查看整體分布及排名較前的原型。",
            " See all twelve scores, your overall profile and which roles rank highest. Each score is calculated separately.",
          )}
        </p>
        <p>
          <b>{t("可选完整报告", "可選完整報告", "Optional full report")}</b>　
          {t(
            "按次购买，无需订阅。对照领先角色、过度使用的代价和场景练习。",
            "完整報告按次購買，無須訂閱。比較分數較高的角色，了解長處用過頭的代價，再試試情境練習。",
            " Pay per report. No subscription required. Compare your leading roles, see what overusing a strength can cost you and try the exercises.",
          )}
        </p>
        <p>
          {t(
            "费马独立编写 48 题，非官方 PMAI。",
            "費馬自行編製 48 題，非官方 PMAI。",
            "FermatMind wrote these 48 items independently. This is separate from the official PMAI.",
          )}
        </p>
      </figure>
    );
  }
  function ArchetypeVisual({ view }: ArchetypePlot) {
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
          <div className={holland.zhHistory + " " + css.jungHistory}>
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
                "故事裡的英雄可能是遠行的少年，也可能是留下來保護村莊的人。人物的身份和經歷各不相同，面對危險、接受考驗的情節卻反覆出現。榮格在",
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
                "The familiar twelve came later. Carol Pearson described personal growth through six archetypes in 1986. In 1991, in ",
              )}
              <a href={sources[1].href}>
                {t("《唤醒内在的英雄》", "《喚醒內在的英雄》", "Awakening the Heroes Within")}
              </a>
              {t(
                "中扩展到十二个。2001 年，她和玛格丽特·马克又用这套思路分析品牌如何讲故事。用来理解自己时，值得问的是，哪些角色常在你的生活里出现？",
                "中擴展到十二個。2001 年，她和瑪格麗特·馬克又用這套思路分析品牌如何講故事。用來理解自己時，值得問的是，哪些角色常在你的生活裡出現？",
                ", she expanded the framework to twelve. In 2001 she and Margaret Mark applied it to brand storytelling. For self-reflection, ask which roles recur in your own life.",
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
                "客戶退回了方案，你主動接手，把對方的意見逐條查核了一遍。要理解你怎樣判斷問題出在哪裡，可以從榮格在 1921 年的",
                "A client returns a proposal. You volunteer to check each comment. To explore how you identify the problem, start with Jung’s 1921 book ",
              )}
              <a href="https://www.yorku.ca/pclassic/Jung/types.htm">
                {t("《心理类型》", "《心理型別》", "Psychological Types")}
              </a>
              {t(
                "中讨论的四种心理功能和内倾、外倾两种态度入手。换个问题，如果同事已经能处理好，你还想接手吗？这就问到了角色背后的动机。",
                "中討論的四種心理功能和內傾、外傾兩種態度入手。換個問題，如果同事已經能處理好，你還想接手嗎？這就問到了角色背後的動機。",
                ", which describes four functions and two attitudes, introversion and extraversion. Would you still step in if a colleague had it covered? That question gets at the motive behind a role.",
              )}
            </p>
            <figure className={css.roleDiagram}>
              <div className={css.rolePair}>
                <article>
                  <small>{t("荣格八维 · 认知功能", "榮格八維 · 認知功能", "Eight cognitive functions")}</small>
                  <h4>{t("我怎样理解反馈？", "我怎樣理解回饋？", "How do I interpret feedback?")}</h4>
                  <div>
                    <b>{t("感知", "感知", "Perceiving")}</b>
                    {t("感觉、直觉", "感覺、直覺", "Sensing, intuition")}
                  </div>
                  <div>
                    <b>{t("判断", "判斷", "Judging")}</b>
                    {t("思维、情感", "思考、情感", "Thinking, feeling")}
                  </div>
                  <p>
                    {t(
                      "每种功能都有内倾和外倾两种取向，合起来就是常说的「八维」。",
                      "感覺、直覺、思考與情感各有內傾和外傾兩種取向，合起來就是常說的「榮格八維」。",
                      "Each of the four functions can have an introverted or extraverted orientation. That gives eight combinations.",
                    )}
                  </p>
                </article>
                <span aria-hidden="true">↔</span>
                <article>
                  <small>
                    {t("十二原型 · 角色动机", "十二原型 · 角色動機", "Twelve archetypes · Motives")}
                  </small>
                  <h4>{t("我为什么主动接手？", "我為什麼主動接手？", "Why volunteer to take over?")}</h4>
                  <div>
                    <b>{t("智者", "智者", "Sage")}</b>
                    {t("想弄清误解出在哪儿", "想弄清誤解出在哪裡", "Find the misunderstanding")}
                  </div>
                  <div>
                    <b>{t("照顾者", "照顧者", "Caregiver")}</b>
                    {t("想替同事分担压力", "想替同事分擔壓力", "Ease a colleague’s burden")}
                  </div>
                  <p>
                    {t(
                      "两种动机可以并存。回想过去几次，哪一种更常促使你接手？",
                      "兩種動機可以並存。回想過去幾次，哪一種更常促使你接手？",
                      "Both motives can coexist. Which has prompted you to take over more often lately?",
                    )}
                  </p>
                </article>
              </div>
              <figcaption>
                {t(
                  "同样是核对反馈，八维关注你怎样处理信息，十二原型关注你为什么愿意做这件事。",
                  "同樣是查核回饋，榮格八維關注你怎樣處理資訊，十二原型關注你為什麼願意做這件事。",
                  "When you check feedback, the eight functions concern how you process information. The twelve roles concern why you volunteer.",
                )}
              </figcaption>
            </figure>
            <aside className={css.roleCaution}>
              <strong>
                {t(
                  "十二原型分数能换算成八维分数吗？",
                  "十二原型分數能換算成榮格八維分數嗎？",
                  "Can I convert archetype scores to cognitive function scores?",
                )}
              </strong>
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
                "如果每次都由你接手，同事可能渐渐认定「有事找你就行」。你习惯向大家展示的那一面，荣格称为「人格面具」（Persona）。如果你连对自己都很难承认「我也想有人帮我」，这份需要或许值得从",
                "如果每次都由你接手，同事可能漸漸認定「有事找你就行」。你習慣向大家展示的那一面，榮格稱為「人格面具」（Persona）。如果你連對自己都很難承認「我也想有人幫我」，這份需要或許值得從",
                "If you always step in, colleagues may decide you’re the one to call. Jung called the side you show others the persona. If it’s hard even to admit to yourself that you want help too, consider that need through the lens of the ",
              )}
              <a href="https://www.thesap.org.uk/articles-on-jungian-psychology-2/about-analysis-and-therapy/the-shadow/">
                {t("「阴影」（Shadow）", "「陰影」（Shadow）", "shadow")}
              </a>
              {t(
                "的角度去理解。问卷无法直接测出这两者。读",
                "的角度來理解。這份問卷無法判定你的人格面具或陰影。閱讀",
                ". Your scores can’t identify your persona or shadow. As you read the ",
              )}
              <a href={guide}>{t("十二原型指南", "十二原型指南", "archetype guide")}</a>
              {t(
                "时，不妨想想，上次有人主动分担，你能安心把事情交出去吗？",
                "時，不妨想想，上次有人主動分擔，你能安心把事情交出去嗎？",
                ", ask yourself whether you could comfortably let go the last time someone offered to help.",
              )}
            </p>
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
      case "caseComparison":
        return (
          <>
            <p className={css.scoreReadingGuide}>
              {t("可以打开", "可以開啟", "Open the ")}
              <a href={sample}>{t("十二原型公开样张", "十二原型公開範例", "public sample")}</a>
              {t("查看完整分布，或按", "查看完整分布，或按", " to see all scores, or use the ")}
              <a href="#trio-method">{t("四题计分示例", "四題計分示例", "four-item example")}</a>
              {t(
                "核对分数。读自己的报告时，先看最高分和最低分相隔多远，再比较前两项。",
                "查核分數。讀自己的報告時，先看最高分和最低分相隔多遠，再比較前兩項。",
                " to check the math. Start with the distance between your highest and lowest scores, then compare the top two.",
              )}
            </p>
            <h3 className={css.scoreComparisonTitle}>
              {t(
                "前两项并列，和十二项都接近，有什么区别？",
                "前兩項並列，和十二項都接近，有什麼區別？",
                "How does a tie at the top differ from twelve close scores?",
              )}
            </h3>
            <div className={css.roleGrid}>
              {jung.examples.map((example, i) => (
                <article key={example.title}>
                  <small>{example.source}</small>
                  <h3>
                    {
                      [
                        t("前两项相差 12.5 分", "前兩項相差 12.5 分", "Top two 12.5 points apart"),
                        t("两项同为 75 分", "兩項同為 75 分", "Both score 75"),
                        t("十二项只差一档", "十二項只差一格", "One step across all twelve"),
                      ][i]
                    }
                  </h3>
                  <Tracks example={example} compact />
                  <p>
                    <strong>{t("怎么读", "怎麼讀", "How to read it")}</strong>
                    {
                      [
                        t(
                          "智者 87.5 分，探索者 75 分，最低的英雄为 6.25 分。先比较前两项，再回头看最低项。",
                          "智者 87.5 分，探索者 75 分，最低的英雄為 6.25 分。先比較前兩項，再回頭看最低項。",
                          "Sage 87.5, Explorer 75 and Hero lowest at 6.25. Compare the top two, then revisit the lowest.",
                        ),
                        t(
                          "探索者和创造者并列第一，魔术师 68.75 分，只低一档。可以把三项放在一起读。",
                          "探索者和創造者並列第一，魔術師 68.75 分，只低一格。可以把三項放在一起讀。",
                          "Explorer and Creator tie for first. Magician at 68.75 is just one step behind. Read all three together.",
                        ),
                        t(
                          "最低 50 分，最高 56.25 分。全图的差距只相当于一道题改变一档。",
                          "最低 50 分，最高 56.25 分。全圖的差距只相當於一道題改變一格。",
                          "Lowest 50, highest 56.25. The entire spread equals moving one answer by one step.",
                        ),
                      ][i]
                    }
                  </p>
                  <p>
                    <strong>{t("容易误读", "容易誤讀", "Common misreading")}</strong>
                    {
                      [
                        t(
                          "领先两档无法证明每次查资料都是为了求知，也可能是出发前做准备。",
                          "領先兩格無法證明每次查資料都是為了求知，也可能是出發前做準備。",
                          "A two-step lead can’t prove that every search reflects curiosity. You might be preparing for a trip.",
                        ),
                        t(
                          "图上谁排在前面由原型顺序决定。并列时无需硬选一个主导角色。",
                          "同分時，圖表依預設的原型順序排列。兩個角色仍然並列，不必硬選一個當作主原型。",
                          "Tied scores stay tied. The chart uses a preset order to decide which role appears first. You don’t have to choose a single leader.",
                        ),
                        t(
                          "分数集中可能和常选中间档有关，不能推断十二种能力一样强。",
                          "分數集中可能和常選中間選項有關，不能推斷十二種能力一樣強。",
                          "Clustering may reflect frequent middle responses. It doesn’t imply twelve equal abilities.",
                        ),
                      ][i]
                    }
                  </p>
                  <p>
                    <strong>{t("试着问自己", "試著問自己", "Ask yourself")}</strong>
                    {example.action}
                  </p>
                </article>
              ))}
            </div>
          </>
        );
      case "fourItemRange":
        return (
          <div className={css.scoreMethod}>
            <h3>
              {t(
                "为什么每提高一档，报告就多 6.25 分？",
                "為什麼每提高一格，報告就多 6.25 分？",
                "Why does one response step add 6.25 points?",
              )}
            </h3>
            <p>
              {t(
                "每题最低记 1 分，最高记 5 分。四题合计从 4 到 20，一共有 17 个可能的整数，相邻两点之间共有 16 个间隔。把 100 分均分成 16 格，每格就是 6.25 分。",
                "每題最低記 1 分，最高記 5 分。四題合計從 4 到 20，共有 17 種可能的整數總分，從最低到最高分之間有 16 個等距區間。把 100 分均分成 16 格，每格就是 6.25 分。",
                "Each item scores 1 to 5. Four items total 4 to 20, giving 17 possible totals separated by 16 equal steps. Divide 100 points into 16 equal parts and each is worth 6.25.",
              )}
            </p>
            <figure className={css.roleScale}>
              <figcaption>
                {t(
                  "原型得分 =（四题合计 − 4）× 6.25",
                  "原型得分 =（四題合計 − 4）× 6.25",
                  "Archetype score = (four-item total − 4) × 6.25",
                )}
              </figcaption>
              <svg
                className={css.slope}
                viewBox="0 0 390 234"
                role="img"
                aria-label={t(
                  "四题合计 4 到 20 分，线性换算至 0 到 100 分。12 对应 50，18 对应 87.5。",
                  "四題合計 4 到 20 分，線性換算至 0 到 100 分。12 對應 50，18 對應 87.5。",
                  "Totals from 4 to 20 map linearly to 0 to 100. A 12 maps to 50 and 18 to 87.5.",
                )}
              >
                <g fill="currentColor" fontSize="14">
                  <text x="8" y="16">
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
            </figure>
            <p>
              {t(
                "从横轴的 12 向上找，正好落在 50 分。这里的 50 表示四道题平均选到第 3 档。即使没有其他人参加测试，你也能算出自己的分数。",
                "從橫軸的 12 向上找，正好落在 50 分。這裡的 50 表示四道題的平均得分為 3。即使沒有其他人參加測驗，你也能算出自己的分數。",
                "Trace up from 12 on the horizontal axis to 50. Here 50 means an average response of 3. You can calculate your score even if nobody else takes the test.",
              )}
            </p>
            <h3>
              {t("从四次选择到智者 87.5 分", "從四次選擇到智者 87.5 分", "From four answers to Sage 87.5")}
            </h3>
            <p>
              {t(
                "以智者为例，假设四次选择依次是「非常符合」「比较符合」「比较符合」「非常符合」。沿着下面三步，就能把文字选项换成图上的一个点。",
                "以智者為例，假設四次選擇依次是「非常符合」「比較符合」「比較符合」「非常符合」。沿著下面三步，就能把文字選項換成圖上的一個點。",
                "Suppose your Sage answers are “Very much like me,” “Mostly like me,” “Mostly like me” and “Very much like me.” These three steps turn the words into a point on the chart.",
              )}
            </p>
            <ol>
              {[
                [
                  t("把五档选项记成数字", "把五個選項記成數字", "Number the five options"),
                  t(
                    "从「完全不符合」「不太符合」「一般符合」「比较符合」到「非常符合」，依次记 1 到 5 分。示例中的四次选择对应 5、4、4、5。",
                    "從「完全不符合」「不太符合」「一般符合」「比較符合」到「非常符合」，依次記 1 到 5 分。其中一種可能的作答組合是 5、4、4、5。",
                    "“Not at all like me,” “A little like me,” “Somewhat like me,” “Mostly like me” and “Very much like me” score 1 through 5. One possible set of answers is 5, 4, 4, 5.",
                  ),
                ],
                [
                  t(
                    "只加总同一个原型的四题",
                    "只加總同一個原型的四題",
                    "Add only the four items for that archetype",
                  ),
                  t(
                    "5 + 4 + 4 + 5 = 18。每道题只计入一个原型。即使同一份答卷里探索者也得了高分，智者的合计仍是 18。",
                    "5 + 4 + 4 + 5 = 18。每道題只計入一個原型。即使同一份答卷裡探索者也得了高分，智者的合計仍是 18。",
                    "5 + 4 + 4 + 5 = 18. Each item counts toward one archetype. Even if Explorer scores high on the same questionnaire, the Sage total stays at 18.",
                  ),
                ],
                [
                  t("换算到 0–100 线性量尺", "換算到 0–100 線性量尺", "Convert to a linear 0–100 scale"),
                  t(
                    "四题全选最低档也有 4 分，所以先减去 4。智者比起点多出 14 格，换算后得到（18 − 4）× 6.25 = 87.5 分。",
                    "四題全選最低選項也有 4 分，所以先減去 4。智者比起點多出 14 格，換算後得到（18 − 4）× 6.25 = 87.5 分。",
                    "Four minimum answers still total 4, so subtract 4 first. Sage is 14 steps above the starting point, giving (18 − 4) × 6.25 = 87.5.",
                  ),
                ],
              ].map(([title, body], index) => (
                <li key={title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p>
              {t(
                "探索者四题合计 16 分，换算后是 75 分。两项都减去相同的起点，比较时可以直接用合计之差来算，得到（18 − 16）× 6.25 = 12.5 分。",
                "探索者四題合計 16 分，換算後是 75 分。兩項都減去相同的起點，比較時可以直接用合計之差來算，得到（18 − 16）× 6.25 = 12.5 分。",
                "Explorer totals 16 and scores 75. Both totals have the same starting point, so the gap is (18 − 16) × 6.25 = 12.5 points.",
              )}
            </p>
            <h3>
              {t(
                "知道分数，能还原每道题的答案吗？",
                "知道分數，能還原每道題的答案嗎？",
                "Can you recover individual answers from a score?",
              )}
            </h3>
            <p>
              {t(
                "用报告分数除以 6.25，再加 4，可以还原四题合计。比如 87.5 分对应 18，但 5、5、5、3 也能合计为 18。下表每行只展示一种答法。",
                "用報告分數除以 6.25，再加 4，可以還原四題合計。比如 87.5 分對應 18，但 5、5、5、3 也能合計為 18。下表每行只展示一種答法。",
                "Divide the report score by 6.25 and add 4 to recover the total. For instance, 87.5 corresponds to 18, but 5, 5, 5, 3 also total 18. Each row below gives one possibility.",
              )}
            </p>
          </div>
        );
      case "roleShift":
        return (
          <div className={css.retestEssay}>
            <p>
              {t(
                "假设第一次统治者得了 75 分，探索者得了 62.5 分。第二次，只要统治者有一题低一档，探索者有一题高两档，第一名就会互换。按",
                "只比較圖中的三個原型。假設第一次統治者得 75 分，探索者得 62.5 分。第二次，統治者有一題低一格，探索者有一題高兩格，其他答案不變，兩者的排名就會互換。依",
                "Consider just the three roles in the chart. Suppose Ruler starts at 75 and Explorer at 62.5. Lower one Ruler response by one step and raise one Explorer response by two. If all other answers stay the same, the lead changes hands. Under the ",
              )}
              <a href="#trio-method">{t("四题计分规则", "四題計分規則", "four-item scoring rule")}</a>
              {t(
                "，这两处变化分别相当于 6.25 分和 12.5 分。",
                "，這兩處變化分別相當於 6.25 分和 12.5 分。",
                ", those shifts equal 6.25 and 12.5 points respectively.",
              )}
            </p>
            <aside>
              <strong>
                {t(
                  "第一名换了，能证明性格变了吗？",
                  "第一名換了，能證明性格變了嗎？",
                  "Does a new leader prove your personality changed?",
                )}
              </strong>
              <p>
                {t(
                  "仅凭两次排序还无法判断。分数告诉你这两次怎样评价自己，却无法单独区分近期经历、题意理解和长期习惯各起了多大作用。",
                  "僅憑兩次排序還無法判斷。分數告訴你這兩次怎樣評價自己，卻無法單獨區分近期經歷、題意理解和長期習慣各起了多大作用。",
                  "Two rankings alone can’t tell. Scores capture how you rated yourself each time but can’t separate the effects of recent experiences, interpretations of the items and lasting habits.",
                )}
              </p>
            </aside>
            <h3>
              {t(
                "刚换角色时，哪些经历最容易被想起？",
                "剛換角色時，哪些經歷最容易被想起？",
                "What comes to mind first after a role change?",
              )}
            </h3>
            <p>
              {t(
                "刚开始带团队，你每天都在分配任务、确认进度。回想过去三个月，最近几周的会议可能先跳出来，盖过此前独自摸索新工具的日子。试着各写下一件上任前后的事，看看答题时有没有漏掉其中一段。",
                "剛開始帶領團隊，你每天都在分配任務、確認進度。回想過去三個月，最近幾週的會議可能先跳出來，蓋過此前獨自摸索新工具的日子。試著各寫下一件上任前後的事，看看作答時有沒有漏掉其中一段。",
                "As a new team lead, you assign tasks and check progress daily. Thinking back three months, recent meetings might overshadow earlier days learning a tool alone. Write down one event before and one after the change. Did either get overlooked?",
              )}
            </p>
            <h3>
              {t(
                "等新职责变成日常，怎样看出习惯是否延续？",
                "等新職責變成日常，怎樣看出習慣是否延續？",
                "Once duties become routine, what shows a habit persists?",
              )}
            </h3>
            <p>
              {t("皮尔逊的", "皮爾森的", "Pearson’s ")}
              <a href={sources[1].href}>{t("原型框架", "原型框架", "archetype framework")}</a>
              {t(
                "把角色放在人生不同阶段的任务里理解。要判断一种做法是否已经成为习惯，可以留意职责以外的选择。比如工作日排班是你的任务，到了周末，朋友已经订好车票，你还会主动查好备用路线吗？",
                "把角色放在人生不同階段的任務裡理解。要判斷一種做法是否已經成為習慣，可以留意職責以外的選擇。比如工作日排班是你的任務，到了週末，朋友已經訂好車票，你還會主動查好備用路線嗎？",
                " interprets roles through the tasks of different life stages. Look beyond your duties for signs of habit. If scheduling is your weekday job, do you still check backup routes on weekends when friends have already booked the tickets?",
              )}
            </p>
            <h3>
              {t(
                "同样是出门，为什么有时想安排，有时想探索？",
                "同樣是出門，為什麼有時想安排，有時想探索？",
                "Why plan one trip and explore on another?",
              )}
            </h3>
            <p>
              {t(
                "两次出行都可能很符合你。把同行的人、需要承担的后果和自己能做主的部分放在一起看，更容易分清你当时看重什么。",
                "這兩趟旅行都可能很符合你。把同行的人、需要承擔的後果和自己能作主的部分放在一起看，更容易分清你當時看重什麼。",
                "Both trips may reflect you. Consider who came along, which consequences you faced and what you could decide to see what mattered then.",
              )}
            </p>
            <div className={css.travelPair}>
              <article>
                <h4>
                  <b>{t("和同事出差", "和同事出差", "Traveling with colleagues")}</b>
                  {t("统治者", "統治者", "Ruler")}
                </h4>
                <p>
                  {t(
                    "你把路线发到群里，逐一确认到达时间。若已经有人负责接站，你还会检查每段行程，还是只想确认没人落单？后一个顾虑也能从照顾者的角度理解。",
                    "你把路線發到群組裡，逐一確認到達時間。若已經有人負責接站，你還會檢查每段行程，還是只想確認沒人落單？後一個顧慮也能從照顧者的角度理解。",
                    "You share the route and check each arrival time. If someone is already meeting the group, do you still check every connection or just want nobody left alone? The latter also fits a Caregiver perspective.",
                  )}
                </p>
              </article>
              <article>
                <h4>
                  <b>{t("独自去旅行", "獨自去旅行", "Traveling alone")}</b>
                  {t("探索者", "探索者", "Explorer")}
                </h4>
                <p>
                  {t(
                    "你留出半天，沿陌生小街走到一座老建筑前。若事先知道街道尽头有什么，你还想绕这一趟吗？如果最吸引你的是查清建筑的来历，也可以看看智者。",
                    "你留出半天，沿陌生小街走到一座老建築前。若事先知道街道盡頭有什麼，你還想繞這一趟嗎？如果最吸引你的是查清建築的來歷，也可以看看智者。",
                    "You leave half a day open and follow a side street to an old building. Would you still detour if you knew what awaited you? If tracing the building’s history appeals most, consider the Sage too.",
                  )}
                </p>
              </article>
            </div>
            <figure className={css.roleChange}>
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
            </figure>
            <p>
              {t(
                "第一次，统治者领先探索者 12.5 分。第二次，探索者反过来领先 6.25 分。智者两次都是 68.75 分，第二次却多了一个并列第二的角色。只读第一名，就会漏掉这条稳定的线索。",
                "第一次，統治者領先探索者 12.5 分。第二次，探索者反過來領先 6.25 分。智者兩次都得 68.75 分，卻從單獨第二變成並列第二。只看第一名，就會忽略這項分數沒有改變。",
                "Ruler initially leads Explorer by 12.5 points. Next time Explorer leads by 6.25. Sage stays at 68.75 but moves from second place alone to a tie for second. Looking only at first place would hide that unchanged score.",
              )}
            </p>
            <h3>
              {t("下次复测前，先核对三件事", "再測前，先確認三件事", "Three checks before retesting")}
            </h3>
            <ul>
              <li>
                {t(
                  "两次都用费马 48 题。其他问卷即使有同名原型，分数也未必能直接相减。",
                  "兩次都用費馬 48 題。其他問卷即使有同名原型，分數也未必能直接相減。",
                  "Use FermatMind’s 48 items both times. Scores from other tests may not be directly comparable even when the role names match.",
                )}
              </li>
              <li>
                {t(
                  "两次都回想各自作答前的三个月。除了印象最深的一天，也找一个普通的工作日或周末。",
                  "兩次都回想各自作答前的三個月。除了印象最深的一天，也找一個普通的工作日或週末。",
                  "Recall the three months before each attempt. Include an ordinary workday or weekend alongside the most memorable day.",
                )}
              </li>
              <li>
                {t(
                  "把同一原型的两次得分并排写下，标出期间换岗、搬家或开始照顾家人等变化，再看名次。",
                  "把同一原型的兩次得分並排寫下，標出期間換崗、搬家或開始照顧家人等變化，再看名次。",
                  "Write both scores for each role side by side. Note changes such as switching jobs, moving or caring for family before comparing ranks.",
                )}
              </li>
            </ul>
            <p>
              {t(
                "如果刚结束一段密集出差，可以等生活恢复平常，观察几次自己能自由安排的出行再决定是否复测。想知道一档的变化能说明多少，可以对照",
                "如果剛結束一段密集出差，可以等生活恢復平常，觀察幾次自己能自行規劃的行程再決定是否再測。想知道一格的變化能說明多少，可以對照",
                "After intensive business travel, consider waiting for normal routines to return and observing a few trips you plan freely before retesting. To interpret a one-step change, see ",
              )}
              <a href="#why-choose">
                {t("分差与测量边界", "分差與衡量邊界", "score gaps and measurement limits")}
              </a>
              {locale === "en" ? "." : "。"}
            </p>
          </div>
        );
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
                "一句话是否合适，要看对方怎么回应。比如你提出一起算第一条数据，同事却说他已经算完，只想请你核对结论。听到这里，先把原来准备接手的工作放下。",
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
                "假设这周你已经替同事调整了三次排期。你想帮他赶上进度，也想留出自己的写作时间。把事实、需要和下一步分开说，比一句「你怎么总让我收拾残局」更容易让人听清你希望改变什么。",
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
                "如果对方说周四太晚，就接着问哪一步今天必须定下来。下面三个场景可以展开对照，看看同一个动作背后还有哪些可能。",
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
        return (
          <div className={holland.zhEditorialBody + " " + css.jungEvidence}>
            <h3>
              {t(
                "一项职业调查和一本技术手册，各自发现了什么？",
                "一項職業調查和一本技術手冊，各自發現了什麼？",
                "What did a career survey and a technical manual each find?",
              )}
            </h3>
            <p>
              {t("荣格的", "榮格的", "Jung’s ")}
              <a href={sources[0].href}>{t("原型理论", "原型理論", "archetype theory")}</a>
              {t(
                "讨论故事中反复出现的心理模式。皮尔逊后来用",
                "討論故事中反覆出現的心理模式。皮爾森後來用",
                " addresses recurring psychological patterns in stories. Pearson later used ",
              )}
              <a href={sources[1].href}>{t("十二个原型", "十二個原型", "twelve archetypes")}</a>
              {t(
                "描述个人成长。要看这些角色和现实经历有什么联系，可以从皮尔逊与马尔原型指标（PMAI）的研究入手。",
                "描述個人成長。要看這些角色和現實經歷有什麼關聯，可以從皮爾森與馬爾原型指標（PMAI）的研究入手。",
                " to describe personal growth. Research on the Pearson-Marr Archetype Indicator (PMAI) offers a starting point for exploring connections with real experiences.",
              )}
            </p>
            <div className={iq.equations + " " + holland.slotResearch + " " + css.jungStudies}>
              <article className={holland.evidence}>
                <p className={holland.overline}>Coetzee · 2012</p>
                <strong>{t("270 人", "270 人", "270 people")}</strong>
                <h3>
                  {t(
                    "原型主题与就业能力满意度",
                    "原型主題與受訪者對自身就業能力的滿意程度",
                    "Archetypal themes and how people rate their own employability",
                  )}
                </h3>
                <p>
                  {t(
                    "南非 270 名在服务业工作、通过远程教育读本科的学生参加了调查。原型主题、职业取向和对自身就业能力的满意程度之间存在关联。调查没有用录用记录或绩效评分来检验预测能力。",
                    "南非 270 名在服務業工作、透過遠距教育攻讀學士學位的學生參加了調查。原型主題、職業取向和對自身就業能力的滿意程度之間存在關聯。調查沒有用錄用記錄或績效評分來檢驗預測能力。",
                    "The survey involved 270 distance-learning undergraduates in South Africa who worked in the service sector. Archetypal themes, career orientations and satisfaction with personal employability were associated. The study didn’t test prediction using hiring records or performance ratings.",
                  )}
                </p>
                <a href="https://ir.unisa.ac.za/handle/10500/12047">
                  {t("阅读研究摘要", "閱讀研究摘要", "Read the abstract")}{" "}
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              </article>
              <article className={holland.evidence}>
                <p className={holland.overline}>
                  {t(
                    "Blandin、Marr 与 Pearson · 2021",
                    "Blandin、Marr 與 Pearson · 2021",
                    "Blandin, Marr and Pearson · 2021",
                  )}
                </p>
                <strong>{t("5,000 条记录", "5,000 筆紀錄", "5,000 records")}</strong>
                <h3>
                  {t(
                    "PMAI 十二个分量表的内部一致性",
                    "PMAI 十二個分量表的內部一致性",
                    "Internal consistency of the twelve PMAI subscales",
                  )}
                </h3>
                <p>
                  {t(
                    "手册分析了 5,000 条作答记录。现实者和变革者两个分量表的内部一致性系数低于手册采用的 0.70 参考值。作者没有计算重测相关，无法据此判断个人排名多久会变。",
                    "手冊分析了 5,000 筆作答紀錄。部分分量表的內部一致性係數低於作者採用的 0.70 參考值，例如 PMAI 的現實者與變革者。作者未估算再測相關，無法據此判斷個人排名多久會改變。",
                    "The manual analyzed 5,000 response records. Some PMAI subscales, including Realist and Revolutionary, had internal consistency coefficients below the authors’ reference value of 0.70. The authors did not estimate test–retest correlations, so these data can’t tell us how often an individual’s rankings change.",
                  )}
                </p>
                <a href={pmaiManual}>
                  {t("查看技术手册第 4 章", "查看技術手冊第 4 章", "Read chapter 4 of the manual")}{" "}
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              </article>
            </div>
            <p className={holland.note}>
              {t(
                "两份资料研究的是 PMAI，涉及的版本也有差异。样本量说明研究覆盖了多少人或记录，两项数字都不能用作费马 48 题的准确率。",
                "兩份資料研究的是 PMAI，涉及的版本也有差異。樣本量說明研究覆蓋了多少人或記錄，兩項數字都不能用作費馬 48 題的準確率。",
                "Both sources study the PMAI, in different versions. Sample sizes count people or records. Neither number is an accuracy rate for FermatMind’s 48 items.",
              )}
            </p>
            <h3>
              {t(
                "选工作时，怎样核对自己喜欢的角色？",
                "選工作時，怎樣查核自己喜歡的角色？",
                "How can you check which roles you enjoy when choosing work?",
              )}
            </h3>
            <p>
              {t(
                "比如你喜欢把混乱的事情理清楚。做用户研究时，你可能享受追查原因，却不喜欢连续访谈。做项目协调时，你可能喜欢安排进度，却不愿每天催交。比较岗位时，先问从业者上周在哪些任务上花的时间最多，再挑一项亲手做。",
                "比如你喜歡把混亂的事情理清楚。做使用者研究時，你可能享受追查原因，卻不喜歡連續訪談。做專案協調時，你可能喜歡安排進度，卻不願每天催交。比較職務時，先問從業者上週在哪些任務上花的時間最多，再挑一項親手做。",
                "Suppose you enjoy bringing order to confusion. In user research you might love tracing causes but dislike back-to-back interviews. In project coordination you might enjoy scheduling but dislike daily reminders. Ask practitioners where most time went last week, then try one task yourself.",
              )}
            </p>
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
            <aside className={css.jungNext}>
              <strong>
                {t(
                  "想把课堂里的发现带回日常？",
                  "想把課堂裡的發現帶回日常？",
                  "Want to take the classroom exercise into everyday life?",
                )}
              </strong>
              <p>
                {t(
                  "接下来一周，每次想再查一份资料时，写下什么信息会改变你的决定。周末找出一次求证帮了忙的经历，再找一次继续查资料反而耽误行动的经历。",
                  "接下來一週，每次想再查一份資料時，寫下什麼資訊會改變你的決定。週末找出一次求證幫了忙的經歷，再找一次繼續查資料反而耽誤行動的經歷。",
                  "For a week, whenever you want another source, write down what would change your decision. At the weekend find one time checking helped and one when more research delayed action.",
                )}
              </p>
              <div>
                <Link href={`/${locale}/tests/holland-career-interest-test-riasec`}>
                  {t(
                    "霍兰德职业兴趣测试 · 60 题",
                    "霍蘭德職業興趣測驗 · 60 題",
                    "Holland career interests · 60 items",
                  )}
                </Link>
                <a href="#contexts">
                  {t("复测前核对生活变化", "再測前查核生活變化", "Review life changes before retesting")}
                </a>
                <a href="#profiles">{t("比较三种分布", "比較三種分布", "Compare three patterns")}</a>
              </div>
            </aside>
          </div>
        );
    }
  }

  return { RoleHero, ArchetypeVisual };
}
