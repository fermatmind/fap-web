import { JobExampleLink } from "@/components/ai-suite/job45/Job45";
import { JobTime, type TimeLabels } from "./JobTime";
import s from "./dimensions.module.css";

const activities=[
  ["整理匹配","哪些记录能先配对？","发票与凭证匹配占四成，银行对账占三成。两项都要把不同来源的记录对起来，所以十小时里有七小时归到整理匹配。"],
  ["起草制作","写初稿的时间算在哪一组？","会计把两小时用在月结和起草报表说明。报告把这部分和整理匹配合并，得到九小时。定稿前仍要有人核对数字。"],
  ["分析复核","为什么图里显示零小时？","这份答卷按每项任务的主要做法来分组。对账时也会检查凭证，但这段检查已经算在对账里，没有再单独记一次。"],
  ["沟通协商","任务名里有复核，为什么算沟通？","最后一小时要向业务同事核实异常原因，商量怎样处理，这项工作归入沟通协商。若你的主要精力花在独立查证，分类就可能不同。"],
  ["现场操作","哪些工作必须到场？","比如仓管员到库房清点实物，和坐在电脑前核对库存表，花的时间可以分开记录。这份会计示例没有单列现场操作。"],
  ["决定签字","谁承担最后的决定？","起草报告的人和批准报告的人可能不同。假如你还要审批，回想最近一次审核花了多久。决定所占时间短，也可能需要承担重要责任。"],
];

export type MixCopy={
  intro:string;
  time:TimeLabels;
  label:string;
  activities:readonly (readonly [string,string,string])[];
  question:string;
  conclusion:string;
  example:string;
  overview:React.ReactNode;
  denominator:string;
  explanation:React.ReactNode;
};

export function JobMix({copy}:{copy?:MixCopy}){
  return <div className={s.body}>
    <p>{copy?.intro??"以会计的十小时工作为例，核对发票和凭证用四小时，银行对账用三小时，起草报表用两小时，另有一小时用于沟通。前三项合计九小时。AI 可以标出疑似重复的付款，但还需要人逐笔核实。这九小时是任务用时，不能直接算成节省的时间。"}</p>
    <JobTime copy={copy?.time}/>
    <ul className={s.cards} tabIndex={0} aria-label={copy?.label??"六种工作任务的分类示例"}>
      {(copy?.activities??activities).map(([label,question,text])=><li key={label}><b>{label}</b><strong>{question}</strong><p>{text}</p></li>)}
    </ul>
    {copy?<>
      <h3>{copy.question}</h3>
      <p><strong>{copy.conclusion}</strong>{copy.example}</p>
      <p>{copy.overview}</p>
      <details><summary>{copy.denominator}</summary><p>{copy.explanation}</p></details>
    </>:<>
    <h3>整理与起草占 90%，能省下九成时间吗？</h3>
    <p><strong>先把准备、检查和返工都算进总耗时。</strong>假设手工对账用三小时，改用工具后，准备材料半小时、匹配半小时、人工查证一小时，总共用了两小时。这次节省一小时，占原来十小时工作量的一成。</p>
    <p>再打开<JobExampleLink href="#try" label="完整会计示例"/>，对照「AI 能帮多少」83 分与「人工依赖」33 分。分数反映任务特点，实际能省几小时要靠试做记录。比较前先确定两次用的是同一批材料，交付前按相同要求<a href="#review">核查差异</a>。</p>
    <details><summary>报告写着「已选任务内部比例」，分母是什么？</summary>
      <p>这时只在你选出的任务之间分配时间。比如一周工作 40 小时，选出的任务共 20 小时，其中一半用于整理，那么整理占已选任务的 50%，占整周的 25%。如果在<a href="#method">作答时</a>明确留出其他工时，报告会将这部分列为「尚未分类」。</p>
    </details>
    </>}
  </div>;
}
