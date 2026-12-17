import { Value } from "@/components/tests/master/Opening";
import { JobExampleLink } from "./Job45";
import s from "./job-benefits.module.css";

const original = {
  intro: [
    "AI 职业替代测试帮你把一份工作拆成具体任务，看看哪些步骤可以交给工具协助，哪些判断仍要自己做。选好职业后，按最近四周的实际情况分配工时，再回答有关资料权限、出错后果和复核责任的问题。",
    "比如，会计查到两笔金额相同的付款。工具能很快把这两条记录排在一起。要弄清是重复入账，还是同一天恰好有两笔相同金额的交易，还得有人核对原始凭证。",
  ],
  points: [
    ["免费查看任务分工。", "免注册，最多回答 16 题。先选出你常做的任务，遇到职业清单里没有的工作，也可以从通用任务开始。", "查看测试流程", "#method"],
    ["找出最花时间的环节。", "会计示例里，银行对账占工时的 30%。可以先试着让工具筛选未匹配的流水，再记录人工查明原因要花多久。", "读懂工时占比", "#mix"],
    ["看清需要自己把关的地方。", "示例中「AI 能帮多少」得了 83 分。即使工具能找出疑点，纠错和审批仍需有人负责。", "了解人工复核", "#review"],
    ["试做一次再比较。", "在获准的环境里用一份脱敏样本，比较手工和工具辅助两种做法的总耗时。把复核和纠错也算进去，再数数各漏了几条。", "查看完整会计示例", "#try"],
  ],
};

const tasks = [["发票与凭证匹配", 40], ["银行对账", 30], ["月结与报表初稿", 20], ["异常复核与沟通", 10]] as const;

type BenefitsCopy = typeof original & {
  title: string; caption: string; names: [string,string,string,string];
  assistance: string; reliance: string; note: string;
};

export function JobBenefits({ translation }: {translation?: BenefitsCopy}) {
  const copy = translation ?? original;
  const rows = tasks.map(([name,share],i) => [translation?.names[i] ?? name,share] as const);
  const [, , label, href] = copy.points[copy.points.length - 1];
  return <Value copy={copy} lastLink={<JobExampleLink label={label} href={href} />}>
    <figure className={s.report}>
      <figcaption>{translation?.title ?? "会计的时间花在哪些任务上？"}</figcaption>
      <p>{translation?.caption ?? "示例答卷 · 四项任务合计占工时的 100%"}</p>
      <div className={s.bar} aria-hidden>{rows.map(([name, share]) =>
        <i key={name} style={{width: share + "%"}} />)}</div>
      <dl>{rows.map(([name, share]) =>
        <div key={name}><dt>{name}</dt><dd>{share}%</dd></div>)}</dl>
      <div className={s.pair}><span>{translation?.assistance ?? "AI 能帮多少"}<b>83 / 100</b></span><span>{translation?.reliance ?? "人工依赖"}<b>33 / 100</b></span></div>
      <p>{translation?.note ?? "两项各自计分。83 分反映工具可以协助的程度，不能据此推算会节省 83% 的工时，也不能预测个人失业概率。"}</p>
    </figure>
  </Value>;
}
