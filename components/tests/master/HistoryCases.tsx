import type { ReactNode } from "react";
import { BookOpen, FileSearch, Compass, Scale, NotebookPen, Route } from "lucide-react";
import styles from "./historyCases.module.css";

type Topic = readonly [string, string, ...Array<readonly [string,string]>];
const icons = [BookOpen, FileSearch, Compass, Scale, NotebookPen, Route];

export function HistoryCases({intro, children, title, topics, practice}: {
  intro: ReactNode;
  children: ReactNode;
  title: string;
  practice?: ReactNode;
  topics: readonly Topic[];
}) {
  if (topics.length !== icons.length) throw Error("Expected six history topics");
  return <div className={styles.historyCases}>
    {intro}
    {children}
    <nav aria-label={title}>
      <h3>{title}</h3>
      {practice}
      <ul>{topics.map(([name, description, ...links], i) => {
        const Icon = icons[i];
        return <li key={name}>
          <h4><Icon size={21} aria-hidden />{name}</h4>
          <p>{description}</p>
          <div>{links.map(([label,href]) => <a key={href} href={href}>{label}</a>)}</div>
        </li>;
      })}</ul>
    </nav>
  </div>;
}

export function CareerCases({lead, children}: {lead: ReactNode; children: ReactNode}) {
  return <HistoryCases intro={<>
    <p>{lead}</p>
    <p>点开头像可以核对史料。读的时候，把你愿意反复做的事和需要的工作条件分开记。比如，你喜欢找出异常数据的原因，能接受连续几周反复测量吗？</p>
  </>} title="30 秒就地对照练习" topics={[
    ["挑一项感兴趣的任务","居里夫妇追查异常，南丁格尔让差异一目了然。面对同一份数据，你更想先做哪一步？",["对照六类兴趣","#career-matrix-title"]],
    ["问清谁决定做法","接到一项委托，目标和交期都定了。你希望自己选工具和步骤，还是沿用团队的流程？",["查看工作方式","#career-definition"]],
    ["比较协作节奏","把一道难题写成邮件等回复，或约大家当场讨论。哪种方式更方便你理清思路？",["比较岗位日常","#career-trial-jobs"]],
    ["分清条件和偏好","同样在实验室做测量，一个岗位定时下班，另一个需要轮班。哪条条件会让你改变选择？",["看报告中的取舍","#career-tradeoffs"]],
    ["记下一个面试问题","选一个你愿意做的任务，再写下一个必须核实的条件。比如，实验过夜时谁来接班？",["打开职业探索工作表","/zh/career/interest-worksheet"]],
    ["给选择做一次小实验","找一份公开数据，先查一处异常，再把差异画给别人看。做完后，你愿意重复哪一步？",["安排七天试做","#career-seven-days"]],
  ]}>{children}</HistoryCases>;
}
