import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import {NativeLanding} from "@/components/entertainment/landing/foundation/Native";
import {GameExample} from "@/components/entertainment/landing/foundation/Representative";
import { VisualFAQ, faqTitle, faqCaption } from "@/components/entertainment/landing/VisualSections";
import { CollectionFinish } from "@/components/entertainment/landing/CollectionFinish";
import { CollectionLayout } from "@/components/entertainment/landing/CollectionLayout";
import { Reading } from "../rounds/Guide";
import { GuideAd } from "@/components/quickplay/GuideAd";
import model from "./model.json";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CANONICAL_SITE_URL as site } from "@/lib/site";
import { language } from "@/components/quickplay/copy";
import { ids, slug } from "./logic";
import en from "./en.json";
import zh from "./zh.json";
import tw from "./zh-TW.json";
import { Arena } from "./Arena";
import s from "./board.module.css";

const packs = { en, zh, "zh-TW": tw };
function valid(locale: string) {
  if (locale === "en" || locale === "zh" || locale === "zh-TW") return locale;
  notFound();
}
const url = (l: string) => site + "/" + l + "/tests/explore/" + slug;
const image = site + "/images/test-covers/" + slug + ".webp";
export function toolMetadata(locale: string): Metadata {
  const l = valid(locale),
    { Title: title, Meta: description } = packs[l].meta;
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
    openGraph: { title, description, url: url(l), images: [image] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
export function ToolPage({ locale, adSlot }: { locale: string; adSlot?: string }) {
  const l = valid(locale),
    t = language(l),
    c = packs[l],
    m = c.meta,
    home = t("Tests", "测试", "測驗");
  const schema = (items: string[][]) => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: m.H1,
        url: url(l),
        image,
        inLanguage: l === "zh" ? "zh-CN" : l,
        isAccessibleForFree: true,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: items.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text: text.trim() },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [home, m.H1].map((name, i) => ({
          "@type": "ListItem",
          name,
          position: i + 1,
          item: i ? url(l) : site + "/" + l + "/tests",
        })),
      },
    ],
  });
  if (foundationEnabled(slug, l) && l!=="zh")return <NativeLanding schema={items => <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema(items)).replace(/</g,"\\u003c")}}/>} guideAd={adSlot && <GuideAd slot={adSlot} locale={l} />} data={{slug,lang:l,title:m.H1,intro:m.Meta,engine:"arena",count:18,profiles:c.profiles.map(x=>[x.name,x.line])}}><div data-board="" className={s.page}><Arena locale={l} embedded /></div></NativeLanding>;
  if (foundationEnabled(slug, l) && l === "zh") return <GameExample guideAd={adSlot && <GuideAd slot={adSlot} locale={l} />} slug={slug} title="自走棋打法人格测试" intro={m.Meta} faq={c.faq} profiles={c.profiles.map(x=>[x.name,x.line])} schema={items => <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema(items)).replace(/</g,"\\u003c")}}/>}><div data-board="" className={s.page}><Arena locale={l} embedded /></div></GameExample>;
  return (
    <CollectionLayout slug={slug} lang={l} attributes={{ className: s.page }}
    schema={
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema(c.faq)).replace(/</g, "\\u003c"),
        }}
      />
    }
    hero={
      <div className={s.wrap}>
        <div className={s.crumb}>
          <a href={"/" + l + "/tests"}>{home}</a>　/　{m.H1}
        </div>
        <div id="ent-arena"><Arena locale={l} /></div>
    </div>}
    sections={<div className={s.wrap}>        <article className={s.guide}>
          <h2>{m.H2}</h2>
          <p>{m.Summary}</p>
          <div className={s.insights}>
            <div>
              <b>{t("Your calls", "选择复盘", "本局選擇")}</b>
              <p>
                {t(
                  "How many losses can you take? An extra coin of interest may cost you the chance to upgrade before the next fight.",
                  "还够输几轮？多吃一块利息，代价可能是错过下一轮前的升星机会。",
                  "還能輸幾回合？多拿一塊利息，可能就錯過下一戰前的升星機會。",
                )}
              </p>
            </div>
            <div>
              <b>{t("Six habits", "六维图", "六軸圖")}</b>
              <p>
                {t(
                  "Compare flexibility with guide adherence. If two rivals contest you, check whether your bench can support a pivot before selling.",
                  "对照摇摆度和攻略纪律性。两家同行时，先数数备战席上有几张能用的替补，再决定要不要卖掉主力。",
                  "對照轉陣彈性與跟表紀律。遇到兩家搶牌，先看看備戰區能不能湊出替代陣容，再決定要不要賣主力。",
                )}
              </p>
            </div>
            <div>
              <b>{t("Duo comparison", "搭子对照", "搭檔對照")}</b>
              <p>
                {t(
                  "Both saving? Let the player with more pairs roll first while the other calls the next level timing.",
                  "两人都想再等一轮？对子多的人可以先搜，另一人报升人口还差几轮。",
                  "兩人都想等？對子多的先刷，另一位報還差幾回合升等。",
                )}
              </p>
            </div>
          </div>
          {adSlot && <GuideAd slot={adSlot} locale={l} />}
          <h3>
            {t(
              "What if two players contest your carry?",
              "两家同行抢主力，转不转？",
              "兩家搶主力，要轉陣嗎？",
            )}
          </h3>
          <p>
            {t(
              "If your items fit another team, pivoting can save gold. Keeping both lines buys time but costs bench space. Use the gold and timing in each question, even if your usual game works differently.",
              "换阵能用上现成装备，就有机会省下搜牌的钱。两套都留能晚点决定，却会挤占备战席。不同自走棋的回合和利息规则有差异，按题面给出的条件选就好。",
              "裝備能轉用，換陣就有機會省下刷牌的錢。兩套都留能晚點決定，卻會占用備戰區。各款自走棋規則不同，請照題目給的金額與回合選。",
            )}
          </p>
          <h3>{t("How scoring works", "称号怎么算", "稱號怎麼算")}</h3>
          <p>
            {t(
              "In round 2-1, selling the pair earns 2 economy points, holding one earns 1 and keeping both earns 0. Each habit adds three answers. For each title, add the six scores after subtracting 3 and multiplying by its signs below. The highest sum wins. Ties compare contributions from left to right, then letters.",
              "第 1 题卖掉对子、留一张、留对子分别得 2、1、0 点吃息分。每轴三题相加。把各轴分数减 3，按下方称号的正负号相加，和最高的称号最贴近你。并列时依轴顺序比较各项贡献，再按字母展示。",
              "第 1 題賣掉對子、留一隻、留對子各得 2、1、0 點吃息分。每軸三題相加。把各軸分數減 3，依稱號的正負號相加，總和最高的最接近你。同分時依序比較各軸貢獻，再按字母顯示。",
            )}
          </p>
          <h2>{t("Ten ways to play", "十种棋手图鉴", "十種棋手圖鑑")}</h2>
          <p>Σ ( {t("Score", "轴分", "軸分")} − 3 ) × (±1)</p>
          <p>{c.axes.join(" · ")}</p>
          <div className={s.row}>
            {c.profiles.map((profile, i) => (
              <a key={i} href={"#style-" + ids[i]}>
                {profile.name}
              </a>
            ))}
          </div>
          <div className={s.grid}>
            {c.profiles.map((p, i) => (
              <div key={i} id={"style-" + ids[i]}>
                <b>
                  {ids[i]}　{p.name}
                </b>
                <code>{model.directions[i]}</code>
                <p>“{p.line}”</p>
                <p>
                  ＋ {p.pro}　− {p.con}
                </p>
                <small>
                  {t("Exit", "出局", "出局")} · {p.out}
                </small>
              </div>
            ))}
          </div>
          <h2>
            {t(
              "Solo or together?",
              "一个人测，两个人对照",
              "一個人測，兩個人比",
            )}
          </h2>
          <table>
            <tbody>
              {c.compare.map((row, i) => (
                <tr key={i}>
                  {row.map((x, j) =>
                    i && j ? <td key={j}>{x}</td> : <th key={j}>{x}</th>,
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <VisualFAQ id="arena-faq" title={faqTitle(l,m.H1)} caption={faqCaption(l)}>
          {c.faq.map(([q, a], i) => (
            <details key={q} open={i < 3}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          </VisualFAQ>
          <p>
            {t(
              "Original unofficial quiz for fun. No publisher affiliation, rank prediction or psychological diagnosis.",
              "原创非官方趣味测试，与游戏发行方无关。结果仅描述本轮选择，不预测段位或用于心理诊断。",
              "原創非官方趣味測驗，與遊戲發行商無關。結果只描述本次選擇，不預測牌位或用於心理診斷。",
            )}
          </p>
        </article>
      </div>
    }
    closing={
      <><Reading l={l} product={slug} /><CollectionFinish slug={slug} lang={l}/></>
    }
    />
  );
}
