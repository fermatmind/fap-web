import {Journey,SampleLink} from "../../master/Journey";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import { FlagshipPrimaryLink } from "../FlagshipHero";

export function EnneagramTakingFlow({ primaryCta, locale }: { locale: DisplayLocale; primaryCta: FlagshipPrimaryCta }) {
  const sample = enneagramLanding[locale].chapters[4].blocks[0].cases[0].link;
  if(locale==="zh-TW")return <Journey label="從作答到讀懂九項分數的三個步驟"
    action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"free-assessment-start-mid"}}/>}
    facts={["105 題","約 12 分鐘","免註冊、免填電子信箱"]}
    titles={["回想平常的反應","看九項分數怎麼算","比較兩種可能的動機"]}
    paragraphs={[
      "回想最近幾次交稿。就算沒人要求，你也常會再檢查一次嗎？遇到類似的題目，盡量回想同一段時間的經驗。",
      "每道題對不同動機的權重各有不同。系統先算出九項動機各自的原始強度，再換算成 0–100 分。好幾項可以同時高於 50 分。",
      "範例中，五號和一號只差 1.45 分。回到交稿的那一刻，你再看一遍，是想弄懂推論的每個環節，還是擔心漏掉錯誤、影響品質？"
    ]}
    practice={{prompt:"模擬作答 · 我做事時通常會追求盡善盡美。",hint:"試選一項，看看哪個例子比較像你。練習不計分。",choices:[
      ["比較不同意","如果平常做到符合要求就交稿，只有特別重要的稿件才反覆檢查，可以考慮這個選項。"],
      ["比較同意","就算別人覺得已經夠好了，你還是常會主動修改細節，這句話可能比較符合你。"]
    ]}}
    handoff="正式測驗有五個選項，從「非常不同意」到「非常同意」，請依認同程度選答。"
    calculation={{title:"從原始強度換算報告分數",rows:[["原始強度 0","50 分"],["原始強度 +1","75 分"]],note:"原始強度先加 2，再乘以 25。50 分是中立線，無法用來判斷你在人群中的排名。",link:["查看完整計分規則","#trio-method"]}}
    sample={{precision:2,title:"虛構範例 · 排名前兩項",detail:"每項動機分開計分，滿分 100 分",rows:[["五號 · 理解",58.30,100],["一號 · 改進",56.85,100]],note:"交卷後可免費查看九項分數、候選類型和分數接近時的解讀建議。完整報告可另購。",link:<SampleLink href={sample.href} label="查看範例報告"/>}}/>;
  if(locale==="zh")return <Journey label="从作答到读懂九项分数的三个步骤"
    action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"free-assessment-start-mid"}}/>}
    facts={["105 题","约 12 分钟","免注册、免邮箱"]}
    titles={["回想平时怎样做","把回答换成九项分数","比较两种领先动机"]}
    paragraphs={[
      "回想近半年到一年里的几次交稿。即使没人要求，你也常常会再检查一遍吗？遇到相似描述时，尽量参照同一段时间。",
      "每道题对不同动机的权重各有差别。系统先分别算出九项动机的原始强度，再换成 0–100 分，几项可以同时高于中立线。",
      "样张的五号和一号只差 1.45 分。回到交稿的例子，多检查一次，是想弄懂推理过程，还是担心疏漏影响质量？"
    ]}
    practice={{prompt:"模拟作答 · 我做事时通常会追求尽善尽美。",choices:[
      ["不同意","如果通常做到符合要求就停下，只有个别重要任务才反复检查，可以考虑这一档。"],
      ["同意","如果交稿前常主动再改细节，即使别人觉得够好了也会继续，这句话可能符合你。"]
    ]}}
    handoff="每题有五档，从「非常不同意」到「非常同意」。按认同程度选择。"
    calculation={{title:"原始强度与报告分",rows:[["原始强度 0","50 分"],["原始强度 +1","75 分"]],note:"原始强度加 2，再乘以 25。50 分是中立线，不能用来判断人群排名。",link:["查看完整计分规则","#trio-method"]}}
    sample={{precision:2,title:"虚构样张 · 领先两项",detail:"每一项动机单独计分，满分 100",rows:[["五号 · 理解",58.30,100],["一号 · 改进",56.85,100]],note:"交卷后免费查看九项分数、领先候选和近分提示。完整报告可选购。",link:<SampleLink href={sample.href} label="打开报告样张"/>}}/>;
  return <Journey label="Three steps from your first response to your nine scores"
    action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"free-assessment-start-mid"}}/>}
    facts={["105 questions","About 12 minutes","No sign-up or email"]}
    titles={["Rate what you usually do","See how scoring works","Compare two motivations"]}
    paragraphs={[
      "Think of the last few drafts you handed in. How often did you check your work again without being asked? Use the same time frame for similar questions.",
      "Each answer carries a different weight for each type. We calculate a raw intensity for each motivation, then convert it to a score from 0 to 100. Several scores can be above 50.",
      "In the sample, Types 5 and 1 are just 1.45 points apart. Think back to that last check. Did you want to understand how the argument fit together, or were you worried about letting a mistake slip through?"
    ]}
    practice={{prompt:"Try it · I usually strive to do things as perfectly as possible.",hint:"Choose an answer to see an example. This practice item doesn’t count.",choices:[
      ["Somewhat disagree","You usually stop once you’ve met the requirements and only check repeatedly when the stakes are high."],
      ["Somewhat agree","You often keep refining details before handing in your work, even when others think it’s ready."]
    ]}}
    handoff="Choose how much you agree with each statement. There are five options from Strongly disagree to Strongly agree."
    calculation={{title:"Raw intensity to report score",rows:[["Raw intensity 0","50 points"],["Raw intensity +1","75 points"]],note:"Add 2 to the raw intensity, then multiply by 25. A score of 50 marks the neutral midpoint and tells you nothing about your rank among other people.",link:["See the scoring rules","#trio-method"]}}
    sample={{precision:2,title:"Sample report · Top two",detail:"Each motivation is scored out of 100",rows:[["5 · Insight",58.30,100],["1 · Standards",56.85,100]],note:"See all nine scores, leading candidates and guidance on close scores for free. The full report is an optional one-time purchase.",link:<SampleLink href={sample.href} label="Open the sample report"/>}}/>;
}
