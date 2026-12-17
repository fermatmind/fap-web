import Link from "next/link";
import { Compass, Map, CalendarClock, MessagesSquare } from "lucide-react";
import type { ReactNode } from "react";
import { ToolGrid } from "./ToolComparison";
import iq from "../trio/iq-an-landing.module.css";
import s from "./comparison.module.css";

type ChoiceCopy = {
  label:string; guide:string; tools:Parameters<typeof ToolGrid>[0]["tools"];
  analystTitle:string; analystIntro:ReactNode; followup:string;
  designTitle:string; designIntro:string; record:ReactNode; closing:ReactNode;
};

export function HollandChoice({analyst, design, worksheet, start, children, copy}: {
  copy?: ChoiceCopy;
  analyst: ReactNode; design: ReactNode; worksheet: string; start: ReactNode; children: ReactNode;
}) {
  const guideId = copy ? "holland-decision-caption-scroll-hint" : "holland-choice-guide";
  return <>
    <div role="region" tabIndex={0} aria-labelledby="holland-decision-caption" aria-describedby={guideId}>
      <span className="sr-only" id="holland-decision-caption">{copy?.label ?? <>根据手头的问题选工具</>}</span>
      <span className="sr-only" id={guideId}>{copy?.guide ?? <>四种工具分别从工作活动、职业资料、现实条件和个人偏好切入。</>}</span>
      <ToolGrid tools={copy?.tools ?? [
        [Compass,"兴趣","霍兰德职业兴趣测试","从喜欢的活动找方向",
          "想学设计，却说不清喜欢哪一部分？回想自己是愿意研究使用者遇到了什么困难，还是更想动手画出改进方案。两项都喜欢，可以找同时包含调研和创作的工作。",
          "查看六类兴趣的试做任务","#holland-careers"],
        [Map,"职业库","O*NET Interest Profiler","按兴趣查美国职业资料",
          "想知道一个方向还对应哪些职业，可以沿着兴趣结果查美国职业库，读一读从业者常做的任务。准备在国内求职时，岗位名称、学历和证照要求还要核对本地招聘说明。",
          "查看 O*NET 兴趣量表说明","https://www.onetcenter.org/IP.html"],
        [CalendarClock,"条件","费马职业测试","比较做事方式和工作条件",
          "两份工作都能让你分析数据，一份要随时回应业务部门，另一份可以按周安排研究。你更愿意怎样度过一天？把能接受的打断频率和排班写下来，再去问团队。",
          "比较工作方式和条件","/zh/tests/career-planning-and-work-style-test"],
        [MessagesSquare,"偏好","MBTI 人格测试","了解获取信息和做决定的习惯",
          "同样喜欢设计，有人拿到需求就想先看做过的样品，有人习惯先谈几种可能的方向。想讨论彼此怎样沟通需求，可以借助偏好描述。挑选岗位仍要看具体任务。",
          "了解 MBTI 偏好","/zh/tests/mbti-personality-test-16-personality-types"],
      ]}/>
    </div>
    <div className={iq.scaleChoice+" "+s.choices+" "+s.cases}>
      <div>
        <h3>{copy?.analystTitle ?? <>都叫数据分析专员，哪份更适合研究型兴趣？</>}</h3>
        <p>{copy?.analystIntro ?? <><strong>假设你最喜欢追查异常。</strong>看下面两则模拟职缺，先找出能让你自己提出假设、核实原因的环节。</>}</p>
        {analyst}
        <p>{copy?.followup ?? <>如果团队只说“负责分析”，可以追问上一次退款率上升时，谁提出了解释，谁拿到原始记录做验证。</>}</p>
      </div>
      <div>
        <h3 id="holland-workbench">{copy?.designTitle ?? <>做借还台，想改托盘还是说明牌？</>}</h3>
        <p>{copy?.designIntro ?? <>社团准备让同学自助借还物品。假设你对研究和创作都感兴趣，用同一份简报试做两个小样，请同学实际借还一次。</>}</p>
        {design}
        <p>{copy?.record ?? <>同学把东西放错了位置，你更想调整托盘分区，还是重画步骤图？用<a href={worksheet}>职业探索工作表</a>记下想修改的地方和需要补的技能。</>}</p>
      </div>
    </div>
    <div id="holland-tool-choice">{children}</div>
    <div className={iq.scaleChoice+" "+s.choices}>
      <div className={iq.scaleStart}><p>{copy?.closing ?? <>还没有明确的兴趣方向，可以先完成 60 题，免费查看六维分数、三字代码和基础解读。已有报告的同学，也可以带着试做记录找老师讨论，或<Link prefetch={false} href="/zh/career/tests">比较其他职业测评</Link>。</>}</p>{start}</div>
    </div>
  </>;
}

export const hollandChoiceTw: ChoiceCopy = {
  label:"依照想釐清的問題選工具",
  guide:"四種工具分別幫你找出喜歡的活動、查職業資料、比較工作條件和了解個人偏好。",
  tools:[
    [Compass,"興趣","霍蘭德職業興趣測驗","從喜歡的活動找方向",
      "想念設計相關科系，卻說不出喜歡設計的哪個部分？你比較想訪談使用者，找出操作上卡住的地方，還是直接畫出改良草圖？兩種都喜歡，可以找兼顧研究和創作的工作。",
      "試做六型興趣對應的任務","#holland-careers"],
    [Map,"職業庫","O*NET Interest Profiler","依興趣查詢美國職業資料",
      "從興趣相近的職業挑出兩三個，看看從業人員經常做哪些事。O*NET 收錄的是美國資料。在臺灣找工作，可以上台灣就業通或 104 核對職稱、學歷和證照要求。",
      "查看 O*NET 興趣量表說明","https://www.onetcenter.org/IP.html"],
    [CalendarClock,"條件","費馬職涯測驗","比較工作方式與工作條件",
      "兩份工作都要分析資料，一份得隨時回覆業務部門，另一份可以自己安排一週的研究進度。想像上班時經常被打斷，你能接受嗎？把在意的工作步調和排班方式記下來，面試時再問清楚。",
      "比較工作方式與條件","/zh-TW/tests/career-planning-and-work-style-test"],
    [MessagesSquare,"偏好","MBTI 人格測驗","了解接收資訊與做決定的習慣",
      "同樣喜歡設計，有人一接到需求就想看以往的作品，有人想先討論幾種可能的方向。偏好可以幫助彼此溝通。要決定是否應徵，還得看這份工作每天做些什麼。",
      "了解 MBTI 偏好","/zh-TW/tests/mbti-personality-test-16-personality-types"],
  ],
  analystTitle:"同樣是資料分析專員，哪份工作更符合研究型興趣？",
  analystIntro:<><strong>假設你喜歡追查異常原因。</strong>讀一讀這兩則模擬職缺，找出哪份工作能讓你提出假設，再用資料驗證。</>,
  followup:"如果職缺只寫「負責資料分析」，可以問上一次退款率上升時，誰提出可能的原因，又是誰調出原始紀錄查證。",
  designTitle:"設計器材借還櫃檯，你想改托盤還是指示牌？",
  designIntro:"社團想讓同學自己借還器材。假設你對研究和創作都有興趣，試著依照同一份需求做出兩個原型，請同學實際借還一次。",
  record:<>同學把器材放錯位置時，你會想調整托盤的分隔，還是重畫步驟圖？用<Link prefetch={false} href="/zh-TW/career/interest-worksheet#my-worksheet">職涯探索工作表</Link>記下想修改的地方，以及還需要學會的技能。</>,
  closing:<>還不確定興趣方向，可以先做 60 題，免費查看六型分數、何倫碼與基本解讀。已有報告，可以帶著試做紀錄找老師討論，搭配教育部 UCAN 的職業興趣探索與職能診斷，或<Link prefetch={false} href="/zh-TW/career/tests">比較其他職涯測驗</Link>。</>,
};

export const hollandChoiceEn: ChoiceCopy = {
  label:"Choose a tool for your question",
  guide:"Compare work activities, US occupation profiles, working conditions and personal preferences.",
  tools:[
    [Compass,"Interests","Holland Code career test","Start with activities you enjoy",
      "What draws you to design? You might enjoy interviewing people to find out where they get stuck, or sketching a better way to use a product. If you like both, look for roles that combine research and creative work.",
      "Try a task for each RIASEC interest","#holland-careers"],
    [Map,"Jobs","O*NET Interest Profiler","Find US occupations by interest",
      "Follow your interests to a few job profiles on My Next Move and read the day-to-day tasks. O*NET covers the United States. Check local postings for job titles, education and licensing requirements where you plan to work.",
      "Explore the O*NET Interest Profiler","https://www.onetcenter.org/IP.html"],
    [CalendarClock,"Conditions","FermatMind career test","Compare work styles and conditions",
      "Two jobs involve analyzing data. In one, you respond to sales requests as they come in. In the other, you plan your research a week ahead. Decide how often you’re comfortable switching tasks, then ask the team about interruptions and shifts.",
      "Compare work styles and conditions","/en/tests/career-planning-and-work-style-test"],
    [MessagesSquare,"Preferences","MBTI personality test","How you take in information and decide",
      "Two designers might love the same work. Given a new brief, one asks for past examples while the other starts discussing possibilities. Knowing their preferences can help them plan the conversation. Check the daily duties before choosing a role.",
      "Explore MBTI preferences","/en/tests/mbti-personality-test-16-personality-types"],
  ],
  analystTitle:"Which data analyst role suits an Investigative interest?",
  analystIntro:<><strong>Suppose you enjoy tracing a surprising number back to its cause.</strong> In these two sample postings, look for chances to propose an explanation and test it against the data.</>,
  followup:"If the posting just says “analyze data,” ask what happened the last time refund rates rose. Who suggested a cause? Who got access to the original records to test that explanation?",
  designTitle:"Would you redesign the return tray or the instructions?",
  designIntro:"A student club wants members to borrow and return equipment on their own. If you enjoy both research and design, make two prototypes from the same brief. Ask a classmate to borrow and return an item.",
  record:<>If your classmate returns the item to the wrong spot, would you rearrange the compartments or redraw the instructions? Use the <Link prefetch={false} href="/en/career/interest-worksheet#my-worksheet">career exploration worksheet</Link> to record what you’d change and which skills you need to develop.</>,
  closing:<>Still exploring? Answer 60 questions to see your six scores, three-letter Holland Code and basic interpretation for free. If you have a report, bring it and your trial notes to a career adviser, or <Link prefetch={false} href="/en/career/tests">compare other career assessments</Link>.</>,
};
