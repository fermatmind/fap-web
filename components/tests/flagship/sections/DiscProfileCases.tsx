import {ReportGuide,SampleLink} from "../../master/ReportGuide";
import r from "../../master/reading.module.css";
import iq from "../../trio/iq-an-landing.module.css";
import { samples } from "@/components/disc60/samples";
import { discCaseGuide } from "@/content/tests/flagship/disc/caseGuide";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { ProfileColumns } from "./EditorialSvg";

const axes = ["D", "I", "S", "C"] as const;

export function DiscProfileCases({ chapter, copy }: { chapter: DiscChapter; copy: DiscFlagshipContent }) {
  const cases = chapter.blocks.find(b => b.type === "profileCases");
  const legacy = chapter.blocks.find(b => b.type === "note");
  const guides = chapter.blocks.find(b => b.type === "links");
  if (!cases || !legacy || !guides) throw new Error("Incomplete DISC report examples");
  const { locale } = copy;
  const words = discCaseGuide[locale];
  const [highest, reading] = locale === "en" ? ["Highest", "Reading"] : locale === "zh-TW" ? ["最高項", "解讀組合"] : ["最高项", "解读组合"];
  const space = locale === "en" ? " " : "";
  const en=locale==="en";
    const tw=locale==="zh-TW";
    const example=(index:number)=>{
      const {sample}=cases.items[index],{scores_100:scores,interpretation_leaders:group}=samples[sample];
      const scene=words.scenes[index];
      return {label:words.captions[index],question:scene.title,anchor:"disc-case-"+sample,
        custom:<figure data-disc-example={sample} data-flagship-chart="profile" className={r.case}>
          <figcaption>{reading} · {group.join(" / ")}<span>{en?"Sample · Self-reported frequency, 0–100":tw?"模擬答卷 · 自評頻率 0～100 分":"模拟答卷 · 自评频率 0–100 分"}</span></figcaption>
                <ProfileColumns baseline={{label:highest+" D", labelY:locale==="zh"?13:16, value:Number(scores.D.toFixed(1))}}
                  points={axes.slice(1).map(axis => ({axis, value:Number(scores[axis].toFixed(1)), tone:group.includes(axis) ? "forest" : "mist"}))}/>

          <div className={iq.pairNote}><p>{scene.observation}{space}<strong>{scene.key}</strong>{space}{scene.story}</p><strong>{scene.question}</strong></div>
        </figure>};
    };
    const legacyNav=<nav aria-label={legacy.title} className={r.legacy}><strong>{legacy.title}</strong>
        <p>{legacy.text} {en?"The dots represent D, I, S and C from left to right. Filled dots show which scores were tied.":tw?"圓點由左至右代表 D、I、S、C，實心圓點表示這個組合包含該項。":"圆点从左到右代表 D、I、S、C，实心表示纳入组合。"}</p>
        {words.groups.map((title, i) => <div key={title}>
          <strong>{title}</strong>
          {guides.items.filter(item => item.href.split("/").pop()?.split("-").slice(1).length === i+2).map(item =>
            <a key={item.href} href={item.href}>
              <svg viewBox="0 0 44 12" width="44" height="12" aria-hidden="true">
                {axes.map((axis,n)=><circle key={axis} cx={5+11*n} cy="6" r="4" stroke="currentColor" fill={item.label.includes(axis)?"currentColor":"none"}/>)}
              </svg>{item.label}</a>)}
        </div>)}
    </nav>;
    if(en)return <ReportGuide locale={locale} summary={[
      ["One clear lead","Why does the first profile highlight only D?","D 83.3","I 63.3",<>Drive leads Influence by 20 points. Steadiness and Careful checking are further behind. Each score comes from <a href="#questionnaire-method">15 separate questions</a>. Someone who moves decisions forward may still consult the team first.</>],
      ["Two close scores","Why does the second profile include I?","D 83.3","I 78.3",<>Influence is 15 points higher in the second profile. It trails Drive by just five points, <a href="#questionnaire-reading-scope">within 6.25 points of the highest score</a>. These examples use separate sets of answers. They don’t track a change in one person.</>]
    ]} title={words.chart} hint="The dashed line marks D. Dark green bars show which other scores to read with it. In the third profile, compare C with D, even though S is closer to C." scale="Self-reported frequency"
    pairs={[example(0),example(1),example(2)]} extra={legacyNav}
    end={[words.review,<>{words.prompt} <a href="#disc-context">{words.context}</a> to see what shaped your first move.</>]}
    sample={<SampleLink href={copy.hero.secondaryCta.href}>Open the full DISC sample report</SampleLink>}/>;
    if(tw)return <ReportGuide locale={locale} summary={[
      ["單項突出","第一份答卷為什麼只標 D？","D 83.3","I 63.3",<>D 比 I 高 20 分，S 和 C 跟 D 的差距更大。四個向度各自依<a href="#questionnaire-method">15 道題的作答</a>換算分數。習慣主動做決定的人，也可能事先問過大家的意見。</>],
      ["兩項接近","第二份為什麼要把 I 一起看？","D 83.3","I 78.3",<>第二份的 I 比第一份高 15 分，只比 D 低 5 分，符合<a href="#questionnaire-reading-scope">與最高分相差 6.25 分以內</a>的條件。這是兩份不同的模擬答卷，無法據此推論同一個人前後有何變化。</>]
    ]} title="三份 DISC 答卷，三種讀法" hint="虛線代表最高分 D，深綠色柱子代表一起解讀的向度。第三份的 C 和 D 相差 5 分。即使 C 排在 S 旁邊，仍然要跟 D 比。" scale="自評頻率"
    pairs={[example(0),example(1),example(2)]} extra={legacyNav}
    end={[words.review,<>{words.prompt} <a href="#disc-context">{words.context}</a>，看看什麼因素改變了你的第一個反應。</>]}
    sample={<SampleLink href={copy.hero.secondaryCta.href}>查看 DISC 完整報告範例</SampleLink>}/>;
    return <ReportGuide summary={[
      ["单项突出","第一份答卷为什么只标 D？","D 83.3","I 63.3",<>两项相差 20 分，S 和 C 离 D 更远。每个方向都由<a href="#questionnaire-method">各自的 15 道题</a>换算得分。即使常推动决定，也有可能先征求意见。</>],
      ["两项接近","第二份为什么还要看 I？","D 83.3","I 78.3",<>第二份的 I 比第一份高 15 分，距 D 只差 5 分，落入<a href="#questionnaire-reading-scope">距最高分 6.25 分以内</a>的范围。两份答卷来自不同的模拟作答，不能用来推断一个人的变化。</>]
    ]} title="三份 DISC 答卷，三种读法" hint="虚线标出最高项 D，深绿色柱表示一起解读的方向。第三份的 C 也要和 D 比，不能只看它与 S 的距离。" scale="自评频率"
    pairs={[example(0),example(1),example(2)]}
    extra={legacyNav}
    end={[words.review,<>挑一个最意外的分数，找一次符合描述的经历，再找一次例外。<a href="#disc-context">对照不同场合的表现</a>，看看时间压力、分工和合作对象怎样影响了你最先采取的行动。</>]}
    sample={<SampleLink href={copy.hero.secondaryCta.href}>查看 DISC 完整报告样张</SampleLink>}/>;
  }
