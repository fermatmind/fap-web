import content from "@/content/tests/zh-reading.json";
import {ChangeGuide,PairedScores} from "./ChangeGuide";

export function JobChange({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}) {
  if(locale==="zh-TW") return <ChangeGuide intro="等新工具成為日常工作的一部分，累積一段能和上次比較的工時紀錄，再做 AI 職業替代測驗。月底結帳時，光是核對資料就可能占去一半以上的工時。記得註明當週的情況，以免用最忙的幾天代表整個月。"
    chart={<PairedScores title="月報寫得更快，就能提早交件嗎？"
      labels={["原本的流程・分鐘","使用 AI・分鐘"]}
      values={[["撰寫初稿",60,30],["核對數字",20,60],["合計",80,90]]}
      note={<>工時範例，每條滿格代表 100 分鐘。初稿省下 30 分鐘，核對卻多花 40 分鐘，合計多用 10 分鐘。填寫<a href="#mix">各項任務的工時占比</a>時，記得把其他工作也算進去。</>}/>}
    examples={[
      ["平常也有這麼多帳要核對嗎？","平常一週只對一份帳單，月底結帳卻要對五份。若上次記錄的是一般工作週，這次剛好遇到結帳，不妨挑兩個月的結帳週，比較平均核對一份帳單要多久。"],
      ["初稿很快就寫好了，為什麼核對更久？",<>以前你直接從試算表抄下數字。現在 AI 把上個月的累計金額當成本月金額，你得逐筆查證。下次請 AI 在初稿附上來源表和列號，再記錄<a href="#review">人工複核</a>花了多久。</>],
    ]} question="怎麼知道 AI 真的幫你省了時間？" caption="一項職場寫作實驗發現了什麼？" rows={[
      ["參與者","453 名受過大學教育的專業人士"],["隨機分組","一半可使用 ChatGPT"],["平均用時","減少 40%"],["作品品質評分","提高 18%"],
    ]} note={<><a href="https://pubmed.ncbi.nlm.nih.gov/37440646/">Noy 與 Zhang（2023）</a>研究特定寫作任務，沒有估算整份工作被取代的機率。</>}>
    <p><strong>直到月報符合要求、可以交件，才停止計時。</strong>寫作實驗中，使用工具的那一組平均花的時間較短。你的月報還得查帳、改錯和簽核，這些時間也要算進去。</p>
    <p>輪班時，選同一職務、工作量相近的四週或一個完整班表週期，臨時代班另外記錄。新流程用了幾輪後，按最近四週的紀錄更新工時占比，核對<a href="#basis">哪些步驟仍需人工處理</a>。即使寫得更快，最後負責簽核的人也可能沒變。</p>
  </ChangeGuide>;
  if(locale==="en") return <ChangeGuide intro="Wait until the new tool is part of your routine and you have a comparable record of how you spend your time. During the month-end close, you might spend most of the week checking figures. Flag that in your notes so a few busy days don’t stand in for a typical month."
    chart={<PairedScores title="If you draft a monthly report faster, can you deliver it sooner?"
      labels={["Usual process · minutes","With AI · minutes"]}
      values={[["Drafting",60,30],["Checking figures",20,60],["Total",80,90]]}
      note={<>In this example, a full bar represents 100 minutes. Drafting saves 30 minutes, but checking takes 40 minutes longer. That adds 10 minutes overall. Include your other work when estimating <a href="#mix">each task’s share of your time</a>.</>}/>}
    examples={[
      ["Do you usually have this much to check?", "You might reconcile one statement in a typical week and five at month-end. If your first log covers an ordinary week and your second covers the close, pick two month-end weeks instead. Compare the time per statement."],
      ["Why would a quick draft take longer to review?",<>You used to copy figures straight from a spreadsheet. The AI draft treats last month’s running total as this month’s activity, so you trace each figure back to its source. Next time, ask for sheet names and row numbers and time the <a href="#review">human review</a> again.</>],
    ]} question="How can I tell whether AI saves me time?" caption="What did a workplace writing experiment find?" rows={[
      ["Participants","453 college-educated professionals"],["Random assignment","Half had access to ChatGPT"],["Average time spent","Down 40%"],["Quality ratings","Up 18%"],
    ]} note={<><a href="https://pubmed.ncbi.nlm.nih.gov/37440646/">Noy and Zhang (2023)</a> studied specific writing tasks. They didn’t estimate the probability of losing a job to AI.</>}>
    <p><strong>Stop the clock when the report is ready to send.</strong> In the experiment, the group using ChatGPT finished writing faster on average. Your monthly report also needs reconciliation, corrections and sign-off. Include all three when measuring time saved.</p>
    <p>Compare four weeks or a full work cycle in the same role with a similar workload. Record temporary cover separately. Once you’ve used the new process several times, update your estimates using the past four weeks and check <a href="#basis">which steps still depend on a person</a>. A faster draft may still need the same person’s approval.</p>
  </ChangeGuide>;
  const {lead,items}=content.change;
  return <ChangeGuide intro={<>等新工具进入日常工作，有一段能和上次比较的记录，再做 AI 职业替代测试。{lead}别把最忙的几天当成平常的一个月。</>}
    chart={<PairedScores title="一份月报，写得快了，交得也快吗？"
      labels={["沿用原流程 · 分钟","用 AI 辅助 · 分钟"]}
      values={[["起草月报",60,30],["复核数据",20,60],["合计",80,90]]}
      note={<>工时演示，每条满格为 100 分钟。{items[2][1]}这次反而多用了 10 分钟。这里记录实际用时，填写<a href="#mix">任务工时占比</a>时还要算上其他工作。</>}/>}
    examples={[
      ["月末的核对工作，平时也有这么多吗？",<>{items[0][1]}例如平时只对一份流水，结账时要对五份。如果上次记录的是普通周，这次却赶上结账，就从两个月各找一个结账周，再比较每份流水要核对多久。</>],
      ["草稿几分钟就有了，复核为什么更慢？",<>过去你直接从表格抄下数字。现在工具把上月累计额写成了本月发生额，你不得不逐项找回出处。下一轮可以要求草稿标出来源表和行号，再看<a href="#review">人工核验</a>花了多久。</>],
    ]} question="怎么知道工具真的帮你省了时间？" caption="一项职场写作实验测到了什么？" rows={[
      ["参与者","453 名受过大学教育的专业人士"],["随机分组","一半人可使用 ChatGPT"],["平均用时","减少 40%"],["产出质量评分","提高 18%"],
    ]} note={<><a href="https://pubmed.ncbi.nlm.nih.gov/37440646/">Noy 和 Zhang（2023）</a>考察了特定写作任务。研究没有估算整份工作被替代的概率。</>}>
    <p><strong>把计时终点放在交付合格稿的那一刻。</strong>写作实验发现使用工具的一组平均用时更短。你处理的月报还有查账、改错和签字，能省下多少时间，要把这些步骤也算进去。</p>
    <p>{items[1][1]}如果新流程已经连续用了几轮，按最近四周重新分配工时，核对<a href="#basis">人工依赖的判断条件</a>。即使草稿更快，最后签字的人也可能没变。</p>
  </ChangeGuide>;
}
