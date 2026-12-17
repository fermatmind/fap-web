import type { traditionalScope } from "@/components/ai-suite/job45/scope.zh-TW";
type ScopeCopy = typeof traditionalScope;
import { scope } from "@/content/tests/zh-reading.json";
import { HistoryLine, ConceptPair } from "./ConceptFigures";
import { ReadingNote } from "./Opening";
import s from "./opening.module.css";
import c from "./concept.module.css";

const research = [
  ["2001","计算机与任务","比较常规操作和复杂判断。","https://www.nber.org/papers/w8337"],
  ["2016","同一职业的差异","按个人实际工作估计自动化风险。","https://www.oecd.org/en/publications/the-risk-of-automation-for-jobs-in-oecd-countries_5jlz9h56dvq7-en.html"],
  ["2018","技能与培训","研究工作变化和学习机会。","https://www.oecd.org/en/publications/automation-skills-use-and-training_2e2f4eea-en.html"],
  ["2023","生成式 AI","区分辅助工作和自动完成任务。","https://www.ilo.org/node/141961"],
  ["2025","更新暴露指数","结合任务评价和专家意见。","https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure"],
  ["本页","费马测试","从个人工时和复核责任读结果。","#basis"],
] as const;

function Shift({hours,d}:{hours:[number,number,number];d?:ScopeCopy}) {
  return <div className={c.shift}>
    <div aria-hidden="true">{hours.map((h,i)=><span key={i} style={{flex:h}}/>)}</div>
    <dl>{hours.map((h,i)=><div key={i}><dt>{d?.steps[i] ?? scope.items[i][0]}</dt><dd>{h}{d?.unit ?? " 小时"}</dd></div>)}</dl>
    <footer>{d?.share ?? "整理清单占工时的 "}{hours[0]/hours.reduce((a,b)=>a+b)*100}%</footer>
  </div>;
}

export function JobDefinition({copy:d}:{copy?:ScopeCopy}){
  return <div className={s.definition} data-concept="job">
    <p>{d?.lead ?? <>AI 职业替代测试把工作拆成任务，估计哪些环节能由 AI 协助，哪些还依赖人的判断。{scope.lead}费马会结合你实际花的时间、可使用的资料和出错后果，分别给出两项分数。</>}</p>
    <div className={s.topic}>
      <h3>{d?.history ?? "为什么研究自动化时，要先看一个人每天做什么？"}</h3>
      <p>{d?.background ?? <>早在生成式 AI 出现以前，研究者就注意到，计算机擅长重复执行写得清楚的规则。比如把订单号相同的两行排在一起，可以事先规定怎样匹配。遇到客户改过订单、系统却保留了两个版本，就需要先查清哪一份有效。</>}</p>
      <p>{d?.evidence ?? <>如果只看职业名称，两位开票员会得到相同的风险估计。经济合作与发展组织（OECD）的研究把同一职业内部的任务差异也算了进去。后来，国际劳工组织（ILO）研究生成式 AI 时，又区分了哪些任务可以自动完成，哪些更可能由人借助工具完成。研究里的“暴露”说的是技术可能影响哪些任务。即便工具能读懂发票，如果单位没有批准它接触客户资料，实际工作流程也可能暂时不变。</>}</p>
    </div>
    <HistoryLine label={d?.timeline ?? "从计算机自动化研究到生成式 AI 工作任务评估"} events={research.map(([year,title,detail,href],i)=>[
      year==="本页" && d ? d.today : year,<a key={year} href={href}>{d?.nodes[i][0] ?? title}</a>,d?.nodes[i][1] ?? detail
    ] as const)}>{d?.source ?? "点选主题查阅研究。外部研究描述职业和任务，费马根据个人作答独立计分。"}</HistoryLine>
    <div className={s.topic}>
      <h3>{d?.task ?? "同样负责开票，为什么两个人适合先试的工具不同？"}</h3>
      <p>{d?.caseA ?? <>假设甲乙同一天各工作八小时。甲收到的订单字段齐全，大半天都在整理清单。乙对接的客户经常合并订单、修改抬头，他要反复查原始记录，等负责人确认以后才能继续。</>}</p>
      <p>{d?.caseB ?? <>两人都能用工具生成清单，单是整理清单这一项，甲每天就比乙多花四小时。甲可以先试着减少重复录入。乙更值得先试的是标出缺失字段和矛盾记录，让自己少花时间找问题，再逐项核实原因。</>}</p>
    </div>
    <ConceptPair label={d?.chart ?? "两个八小时工作日的任务分布"} caption={d?.caption ?? "教学示例 · 色段表示工时，按同一比例绘制。这里没有估算节省时间，也没有使用个人报告数据。"}>
      <article><h4>{d?.first ?? "甲 · 批量处理常规订单"}</h4><p>{d?.firstTask ?? <>{scope.items[0][1]}</>}</p><Shift d={d} hours={[5,2,1]}/></article>
      <article><h4>{d?.second ?? "乙 · 追查和处理例外"}</h4><p>{d?.secondTask ?? <>{scope.items[1][1]}</>}</p><Shift d={d} hours={[1,5,2]}/></article>
    </ConceptPair>
    <ReadingNote lines={d?.note ?? ["只占一小时的决定，能交给工具吗？",scope.items[2][1]+"即使清单里的数字全对，决定权也取决于授权。工时短的任务仍然可能需要负责人签字。"]}/>
    <div className={s.topic}>
      <h3>{d?.result ?? "报告能告诉我被 AI 取代的概率吗？"}</h3>
      <p>{d?.scores ?? <>不能。费马的<a href="#benefits">会计示例</a>中，“AI 能帮多少”是 83 分，“人工依赖”是 33 分。工具可以筛出重复记录，同一笔交易仍需要人确认。两项分别计分，加起来不必等于 100，也无法由此推算裁员概率。</>}</p>
      <p>{d?.action ?? <>回答<a href="#method">最多 16 道题</a>时，先按最近四周或一个完整工作周期回想。把返工、沟通和等候确认时实际做的事也算进去。拿到结果后，从<a href="#mix">工时占比</a>较大的一项开始，用获准的脱敏样例比较两次完成任务的总用时，记得把复核和纠错也计入。</>}</p>
    </div>
  </div>;
}
