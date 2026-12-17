import copy from "@/content/tests/zh-reading.json";
import {DecisionGuide} from "./DecisionGuide";
import s from "./decisionGuide.module.css";

export function JobDecision(){
  const {items,lead}=copy.review;
  return <DecisionGuide
    intro={<>凡是涉及受限资料、会影响他人决定的数字，或需要代表团队作出承诺的步骤，都值得保留人工核验。{lead}</>}
    cards={[
      ["输入前",items[0][0],"确认工具、环境和材料都在允许范围内。权限不清楚时，不要输入真实资料。","核对使用范围"],
      ["生成后",items[1][0],items[1][1],"核对原始凭据"],
      ["发送前",items[2][0],items[2][1],"核对最终责任人"]
    ]}
    choice="哪一步可以用 AI，哪一步要先停下来？"
    reason={<>先看单位允许你使用什么，再看出错会影响谁。如果工作中明确禁用 AI，就沿用人工流程。如果只允许练习，就另编一份完全虚构的订单。即使工具和资料都获准使用，最后的决定仍由有权限的人作出。</>}
    columns={[["整理材料","已获准使用"],["核算报价","需要人工复核"],["确认交付","需要正式授权"]]}
    rows={[
      ["具体任务","按规格整理商品","确认报价总额","答复客户交期"],
      ["先找依据","获准使用的商品目录","有效价目表和订购量","排产与审批记录"],
      ["工具可协助","生成表格草稿","标出数字不一致处","汇总待确认的问题"],
      ["人要核实","型号和数量单位","逐项复算并看优惠期限","交付日期由谁确认"],
      ["最易漏掉","件和箱混用","折扣已经过期","把预计写成保证"],
      ["何时暂停","资料来源不清","两个版本价格不同","尚未拿到授权"],
      ["找谁确认","资料负责人","指定复核人","有权承诺的负责人"],
      ["保留什么","目录版本","核算过程和确认记录","获批的最终条款"]
    ]}
    source={<>表中分工是报价示例。测试会根据你对权限、差错影响和责任的回答给出提示。可以对照<a href="#basis">任务分工的计算依据</a>和<a href="#limits">测试结果的适用范围</a>。</>}
    question="一份报价单只省了五分钟，还值得继续用吗？"
    answer={<><b>把核对和返工也算进去。</b>假设原来整理一份报价单要 20 分钟，现在生成草稿用 3 分钟，复核用 12 分钟，总共节省 5 分钟。若漏掉交期问题，还要多花 10 分钟重新沟通，整件事反而多用了 5 分钟。</>}
    action={<>下次可以只试用工具整理品名和规格，把承诺日期留空。用<a href="#change">两次工作记录</a>比较条件相近的任务，看看省下多少时间，哪些错误还会出现。选一项<a href="#mix">占工时较多的任务</a>再试，记得保留原来的复核步骤。</>}>
    <p>假设客户要订 12 件商品，批准使用的单价是每件 80 元，这次没有折扣和额外费用。仓库回复“周五确认库存”。工具写出的草稿却是“共计 960 元，保证周五到货”。你会改哪一句？</p>
    <div><h3>金额算对了，为什么这封邮件仍然不能发？</h3>
      <p>先把金额和日期分开查。数量来自订单，单价来自价目表，两项相乘确实是 960 元。日期来自仓库的回复，但周五要做的是清点库存。商品有没有货、何时发出、何时送到，分别需要不同的依据。</p>
      <p>再读一遍草稿也许挑不出语病。更有效的做法是给每一项承诺找一条原始记录。找不到能证明到货日期的记录，就把这一项标为待确认，向负责人核实后再答复客户。</p>
    </div>
    <QuoteCheck title="虚构报价单 · 从原始记录到发送决定" rows={[
        ["数量","订单写明 12 件","草稿列出 12 件","一致"],
        ["总价","12 件 × 80 元／件","草稿合计 960 元","复算一致"],
        ["交期","周五确认库存","草稿保证周五到货","暂停发送"]
      ]} note="待核实的问题是“最早可以承诺哪一天到货？”即使前两项都正确，交期仍需单独确认。"/>
    <p>回到自己的岗位，先从<a href="#jobs">不同职业的任务分工</a>里挑一个相似的例子。会计可以让工具找出金额相同的两笔记录，再由人查凭证；客服可以先整理投诉经过，再请有权限的同事决定是否退款。</p>
  </DecisionGuide>;
}

function QuoteCheck({title,rows,note}:{title:string;rows:[string,string,string,string][];note:string}){
  return (
    <figure className={s.proof}>
      <figcaption>{title}</figcaption>
      {rows.map(([label,record,draft,result])=><div key={label}><strong>{label}</strong><span>{record}</span><i aria-hidden>→</i><span>{draft}</span><b>{result}</b></div>)}
      <p>{note}</p>
    </figure>
  );
}

export function JobDecisionTw(){
  return <DecisionGuide heading="確認項目"
    intro={<>只要涉及使用受限的資料、足以影響別人決定的數字，或代表團隊做出的承諾，就值得保留人工複核。以寄出報價單為例，可以分三次檢查。出錯後越難補救，越要事先確定誰能拍板。</>}
    cards={[
      ["輸入前","這份資料能用嗎？","先查公司規定，確認工具、使用環境和資料都在許可範圍內。權限不明時，先別輸入真實資料。","確認使用範圍"],
      ["產生草稿後","數字有出處嗎？","回到核准的價目表，逐項比對幣別、稅率和折扣期限。請工具列出每個數字的出處，自己再查一次。","核對原始憑證"],
      ["寄出前","承諾能兌現嗎？","交貨日期和例外條款要由獲授權的人確認。紀錄有出入時，先暫停寄送。","確認最後負責的人"]
    ]}
    choice="哪一步可以請 AI 幫忙，哪一步該先停下來？"
    reason="先確認公司允許你怎麼使用 AI，再看錯誤會影響誰。若明文禁止，就沿用人工流程。若只允許練習，就另編一份完全虛構的訂單。即使工具和資料都能用，最後仍由獲授權的人做決定。"
    columns={[["整理資料","已獲准使用"],["核算報價","需要人工複核"],["確認交貨","需要正式授權"]]}
    rows={[
      ["任務","依規格整理品項","確認報價總額","回覆客戶交貨日期"],
      ["先找依據","核准使用的商品目錄","現行價目表和訂購數量","生產排程與核准紀錄"],
      ["工具能協助","整理表格初稿","標示數字不一致的地方","彙整待確認的問題"],
      ["人工核對","型號和計量單位","逐項重算，檢查優惠期限","誰能確認交貨日期"],
      ["容易漏掉","件和箱混用","折扣已過期","把預估寫成保證"],
      ["何時暫停","資料來源不明","兩個版本的價格不同","尚未取得授權"],
      ["找誰確認","資料管理人","指定的複核人員","有權承諾的負責人"],
      ["保留紀錄","目錄版本","試算過程和確認紀錄","核准的最終條款"]
    ]}
    source={<>表中以報價為例。測驗會依你對使用權限、出錯影響和責任歸屬的回答提供提示。可以對照<a href="#basis">任務分工的計算依據</a>與<a href="#limits">測驗結果的適用範圍</a>。</>}
    question="一份報價單只省下五分鐘，還值得繼續用嗎？"
    answer={<><b>核對和重做的時間也要算進去。</b>原本整理一份報價單要 20 分鐘。現在產生草稿花 3 分鐘，複核花 12 分鐘，省了 5 分鐘。如果沒發現交期有誤，又多花 10 分鐘聯絡客戶，整件事反而多花了 5 分鐘。</>}
    action={<>下次只請工具整理品名和規格，交貨日期先留白。挑條件相近的<a href="#change">兩次工作紀錄</a>，比較省下多少時間、哪些錯誤還會發生。再選一項<a href="#mix">占工時較多的任務</a>試試，記得保留原本的複核步驟。</>}>
    <p>假設客戶訂了 12 件商品，核准的單價是每件新臺幣 80 元，沒有折扣或額外費用。倉庫回覆「週五確認庫存」，AI 草稿卻寫「合計 960 元，保證週五到貨」。你會改哪一句？</p>
    <div><h3>金額算對了，為什麼這封信還不能寄？</h3>
      <p>把金額和日期分開查。訂單上的數量乘以價目表上的單價，確實是 960 元。但倉庫說週五才會確認庫存。有沒有現貨、何時出貨、何時送達，分別需要不同的紀錄。</p>
      <p>光是重讀草稿，很難看出哪裡有問題。替每項承諾找一筆原始紀錄。查不到到貨日期，就註明「待確認」，向負責人查證後再回覆。若要把流程寫成清單，除了正確範例，也要拿交期未定的訂單試一次。</p>
    </div>
    <QuoteCheck title="虛構報價單 · 比對原始紀錄與草稿" rows={[
      ["數量","訂單列出 12 件","草稿寫 12 件","一致"],
      ["總價","12 件 × 每件 80 元","草稿合計 960 元","重算相符"],
      ["交期","週五確認庫存","草稿保證週五到貨","暫停寄送"]
    ]} note="還要問的是「最早能承諾哪一天到貨？」即使前兩項都正確，交期仍要另外確認。"/>
    <p>從<a href="#jobs">不同職業的任務分工</a>找一個相近的例子。會計可以請工具找出金額相同的交易，再親自查憑證。客服可以先整理客訴經過，由獲授權的同事決定是否退款。巡檢人員可以先排好路線，設備狀況仍要到現場確認。</p>
  </DecisionGuide>;
}

export function JobDecisionEn(){
  return <DecisionGuide heading="What to check"
    intro={<>Keep a human check on tasks that involve restricted information, figures others rely on or promises made on behalf of your team. Consider three checks before sending a quote. The harder it would be to undo a mistake, the more important it is to agree in advance who will sign off.</>}
    cards={[
      ["Before input","Can I use this data?","Check that your organization allows the tool, the environment and the material. If permission is unclear, keep real data out.","Check permissions"],
      ["After drafting","Can I trace the figures?","Ask for a source beside each figure. Check the currency, tax rate and discount expiry against the approved price list.","Check the records"],
      ["Before sending","Can we keep this promise?","Have someone with authority confirm delivery dates and exceptions. If the records conflict, hold the message.","Check who signs off"]
    ]}
    choice="Where can AI help, and when should you stop?"
    reason="Start with what your organization permits, then consider who would be affected by an error. If AI use is prohibited, follow the manual process. If only practice is allowed, invent a fictional order. Even with an approved tool and data, the final decision stays with the person authorized to make it."
    columns={[["Organize items","Approved use"],["Check the quote","Human review"],["Confirm delivery","Formal approval"]]}
    rows={[
      ["Task","Sort items by specification","Confirm the total","Give a customer a delivery date"],
      ["Source","Approved catalog","Current prices and quantities","Production schedule and approvals"],
      ["AI can help","Draft a table","Flag conflicting figures","List open questions"],
      ["Human check","Model numbers and units","Recalculate each line and check discount dates.","Who can confirm the date?"],
      ["Easy to miss","Cases confused with units","An expired discount","An estimate becomes a guarantee"],
      ["Stop if","The source is unclear.","Two price lists disagree.","Approval is pending."],
      ["Ask","The data owner","The designated reviewer","The person authorized to commit"],
      ["Keep","Catalog version","Calculations and sign-off","Approved terms"]
    ]}
    source={<>This example uses a sales quote. The test draws on your answers about permissions, the consequences of errors and who is responsible. See <a href="#basis">how the test assesses tasks</a> and <a href="#limits">what the results can tell you</a>.</>}
    question="Is saving five minutes on a quote worth it?"
    answer={<><b>Include review and rework in your estimate.</b> A quote used to take 20 minutes. Drafting now takes 3 minutes and checking takes 12, saving 5 minutes. If you miss the delivery error and spend another 10 minutes contacting the customer, the job takes 5 minutes longer than before.</>}
    action={<>Next time, try using the tool only for item names and specifications. Leave the promised date blank. Compare <a href="#change">two records of similar work</a> for time saved and errors that recur. Try a <a href="#mix">task that takes up more of your week</a> and keep the original review steps in place.</>}>
    <p>A customer orders 12 units at an approved price of $80 each, with no discounts or additional charges. The warehouse says, “We’ll confirm stock on Friday.” The draft says, “Total $960. Delivery guaranteed by Friday.” What would you change?</p>
    <div><h3>Why hold the email if the total is correct?</h3>
      <p>Check the amount and the date separately. The quantity on the order times the price in the catalog does come to $960. But Friday is when the warehouse will check stock. Availability, dispatch and arrival each need their own supporting record.</p>
      <p>Rereading a polished draft can miss a false promise. Trace each commitment back to its source. If no record supports an arrival date, mark it unconfirmed and ask the person responsible before you reply. Test a reusable template with both an approved example and an exception like this one.</p>
    </div>
    <QuoteCheck title="Fictional quote · Check the draft against the records" rows={[
      ["Quantity","Order for 12 units","Draft lists 12 units","Matches"],
      ["Total","12 units × $80 each","Draft total of $960","Verified"],
      ["Delivery","Stock check on Friday","Friday delivery guaranteed","Hold email"]
    ]} note="One question remains. What is the earliest arrival date we can promise? Even when the first two checks pass, delivery needs separate confirmation."/>
    <p>Find a similar example in the <a href="#jobs">breakdown of tasks by occupation</a>. An accountant can flag matching amounts with AI and check the receipts personally. A support agent can summarize a complaint and leave refunds to an authorized colleague. An inspection checklist can help plan a visit, but someone still has to examine the equipment.</p>
  </DecisionGuide>;
}
