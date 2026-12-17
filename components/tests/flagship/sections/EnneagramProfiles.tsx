import {ReportGuide,SampleLink} from "../../master/ReportGuide";
import r from "../../master/reading.module.css";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import Link from "next/link";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import styles from "../../holland-flagship.module.css";
import { ScoreStroke } from "./EditorialSvg";
import css from "./profile-visuals.module.css";

export function EnneagramProfiles({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[4];
  const [{ cases }, , overall, links] = chapter.blocks;
  const names = enneagramLanding[locale].chapters[0].blocks[0].names;
  const followup = links.items[0];
  const en=locale==="en";
    const tw=locale==="zh-TW";
    function panel(example:typeof cases[number],index:number){
      return {label:example.title,question:en?["How do I compare two types just 1.45 points apart?","Does a 27-point lead settle my type?","Where do I start if all nine scores fall between 59 and 63?"][index]:tw?["前兩名只差 1.45 分，怎麼分辨？","二號領先 27 分，就能確定類型嗎？","九項都在 59～63 分，先看哪一項？"][index]:["只差 1.45 分，怎么分辨？","二号领先 27 分，就能确定了吗？","九项都在 59–63 分，先看哪一项？"][index],
        custom:<figure className={r.nine} data-flagship-chart="profile">
          <figcaption>{example.result}<span>{en?"Nine motivations · Dashed line at 50":tw?"九項動機 · 虛線標示 50 分中點":"九项动机 · 虚线为中立基线"}</span></figcaption>
          <header><span>{example.source}</span><strong>{example.signal}</strong></header>
            <div className={styles.zhCodeChart + " " + css.profileTracks}>
              <div className={styles.zhCodeAxis} aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
              <dl aria-label={example.title + t("的九项分数，量尺 0–100 分", "的九項分數，量尺 0–100 分", " on nine scales from 0 to 100")}>
                {example.scores.map((value, i) => (
                  <div key={names[i]}>
                    <dt><b>{i+1}</b>{names[i]}</dt>
                    <dd>
                      <ScoreStroke value={value} midpoint tone={index === 2 ? "teal" : value === Math.max(...example.scores) ? "forest" : index === 0 && i === 0 ? "amber" : "slate"} />
                      <strong>{index === 0 ? value.toFixed(2) : value}</strong>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <dl className={styles.zhCodeActions}>
              <div><dt>{t("怎么读", "怎麼讀", "How to read it")}</dt><dd>{example.reading}</dd></div>
              <div><dt>{t("下一步", "下一步", "Try this")}</dt><dd>{example.action}</dd></div>
            </dl>
            {index===0&&en?<aside>In the <Link href={example.link.href} prefetch={false}>public sample report</Link>, {overall.text}</aside>:index===0?<aside>在<Link href={example.link.href} prefetch={false}>{tw?"這份公開範例":"这份公开样张"}</Link>中，{overall.text}</aside>:example.link.href.startsWith("#")?<a href={example.link.href}>{example.link.label}</a>:<Link href={example.link.href} prefetch={false}>{example.link.label}</Link>}

        </figure>};
    }
    if(en)return <ReportGuide locale={locale} summary={[
      ["Free results","What kept you quiet in a meeting?","Type 5 · 58.30","Type 1 · 56.85",<>Did you need more time to understand the proposal (Type 5), or did you spot a flaw you couldn’t overlook (Type 1)? Check <a href="#trio-results">all nine scores</a>. Type 9 ranks third here. Were you worried that disagreeing might upset the group?</>],
      ["Close scores","When should I read two types together?","Gap: 1.45","Under 3.75",<span key="threshold" id="enneagram-close-scores">FermatMind compares the two highest raw intensity scores before rounding. A gap below 0.15 translates to less than 3.75 points on the report scale. This <a href="#why-choose">reading rule</a> suggests which motives to compare. It can’t tell you which fits better.</span>]
    ]} title="What should I check after the top score?" hint="Each chart lists Types 1 through 9 in order. Choose a pattern and look for a time you acted differently." scale="Motivation scores"
    pairs={[panel(cases[0],0),panel(cases[1],1),panel(cases[2],2)]}
    end={["Would you still hold back in private?",<>Consider <Link href={followup.href} prefetch={false}>{followup.label}</Link>. If you could talk privately, would you speak up right away or ask for more information first? Recall a time you challenged an idea in public. What made it easier then?</>]}
    sample={<SampleLink href={cases[0].link.href}>Explore the full Enneagram sample report</SampleLink>}/>;
    if(tw)return <ReportGuide locale={locale} summary={[
      ["免費結果","開會時沒表態，當時最在意什麼？","五號 58.30","一號 56.85",<>五號在意自己是否已經弄懂資料，一號在意提案是否符合標準。對照<a href="#trio-results">九項分數</a>，還可以看看排第三的九號。你當時擔心的是當眾反駁會讓人難堪嗎？</>],
      ["近分提醒","什麼時候要把兩項放在一起看？","相差 1.45","小於 3.75",<span key="threshold" id="enneagram-close-scores">費馬用四捨五入前的原始強度來比較前兩名。相差不到 0.15，換算後就是相差不到 3.75 分。這項<a href="#why-choose">分差規則</a>提醒你比較兩種動機，無法判定哪一種解釋更準確。</span>]
    ]} title="看完第一名，接下來怎麼讀？" hint="三張圖都按一號到九號排列。選一種分數分布，試著找一個反例。" scale="動機分數"
    pairs={[panel(cases[0],0),panel(cases[1],1),panel(cases[2],2)]}
    end={["換個場合，你還會保持沉默嗎？",<>比較<Link href={followup.href} prefetch={false}>{followup.label}</Link>。如果能私下提意見，你會馬上開口，還是想先拿到更多資料？再回想一次你主動提出不同意見的經驗，看看當時有什麼不同。</>]}
    sample={<SampleLink href={cases[0].link.href}>查看九型人格完整報告範例</SampleLink>}/>;
    return <ReportGuide summary={[
      ["免费结果","会议上没表态，哪种顾虑更强？","五号 58.30","一号 56.85",<>五号在意能否把资料弄懂，一号在意方案是否合乎标准。结合<a href="#trio-results">九项分数</a>，还可以考虑排第三的九号，想想当时是否担心反驳会破坏气氛。</>],
      ["近分提示","什么时候要把两项一起读？","相差 1.45","小于 3.75",<span key="threshold" id="enneagram-close-scores">费马用舍入前的原始强度差判断。差值小于 0.15，换算后相差不到 3.75 分。这个<a href="#why-choose">分差规则</a>提示你先比较两项，无法证明哪一种解释更准确。</span>]
    ]} title="同样看第一名，下一步有什么不同？" hint="每幅图都按一至九号排列。选一种分布，试着找一个反例。" scale="动机分数"
    pairs={[panel(cases[0],0),panel(cases[1],1),panel(cases[2],2)]}
    end={["如果换个场合，你还会沉默吗？",<>对照<Link href={followup.href} prefetch={false}>{followup.label}</Link>。假如可以私下表达意见，你会立刻开口，还是想先拿到更多材料？再找一次自己主动提出异议的经历，看看当时哪一点不同。</>]}
    sample={<SampleLink href={cases[0].link.href}>查看九型人格完整报告样张</SampleLink>}/>;
  }
