import sample from "@/lib/reports/fixed-samples/zh-big5_90.json";
import type { EditorialBlock, Slot } from "../editorial";
import type { FlagshipPortrait, FlagshipFaq, Three } from "../schema";

const projection = sample.big5_public_projection_v1;
const norm = sample.big5_report_engine_v2.norm_evidence;
const names: Record<string,string> = {
  "N1": "焦慮",
  "E1": "友善",
  "O1": "想像力",
  "A1": "信任",
  "C1": "自我效能",
  "N2": "憤怒",
  "E2": "合群",
  "O2": "審美興趣",
  "A2": "誠實",
  "C2": "條理性",
  "N3": "憂鬱",
  "E3": "自信主張",
  "O3": "情感豐富度",
  "A3": "利他",
  "C3": "責任感",
  "N4": "自我意識",
  "E4": "活躍度",
  "O4": "冒險性",
  "A4": "合作",
  "C4": "成就追求",
  "N5": "衝動",
  "E5": "刺激追求",
  "O5": "智性",
  "A5": "謙遜",
  "C5": "自律",
  "N6": "脆弱性",
  "E6": "愉悅感",
  "O6": "開放價值觀",
  "A6": "同情心",
  "C6": "審慎"
};
if (!norm.comparison_allowed || !norm.show_precise_percentiles || norm.age_range !== "18-60" ||
  norm.sample_n !== 26000 || norm.norm_version !== "big5.norms.2026Q2.form90.v1") throw Error("Review Big Five sample reference");
export const reference = norm.sample_n.toLocaleString("en-US") + " 份中國大陸中文有效作答（18–60 歲）";
function score(key: string) {
  const vector = key.length === 1 ? projection.trait_vector : projection.facet_vector;
  const value = vector.find(row => row.key === key)?.percentile;
  if (typeof value !== "number" || !Number.isFinite(value)) throw Error("Missing sample percentile " + key);
  return value;
}
function facet(axis: string) {
  if (!names[axis]) throw Error("Missing facet "+axis);
  return {axis, value:score(axis), label:names[axis]};
}

export const traits = [
  ["O","開放性","Openness","openness","願意嘗新，常追問還有哪些可能","先用熟悉的辦法，看重實際經驗","接到不熟悉的任務，你會想換個方式試試，還是先用過去有效的方法？"],
  ["C","盡責性","Conscientiousness","conscientiousness","提前安排，按約定逐項落實","邊做邊調，更依靠眼前的提醒","訂好目標後，你習慣照著計畫走，還是邊做邊調整？"],
  ["E","外向性","Extraversion","extraversion","主動加入談話，喜歡熱鬧的活動","偏愛小範圍交流，樂於獨處","和一群人交流之後，你通常更有精神，還是想獨處一會兒？"],
  ["A","宜人性","Agreeableness","agreeableness","先考慮對方的處境，傾向尋找共識","遇到分歧更願意堅持立場、追問理由","意見相左時，你更傾向先找共識，還是直接說出自己的立場？"],
  ["N","情緒性","Neuroticism","neuroticism","對壓力訊號敏感，擔心可能持續較久","遇事較少緊張，通常較快恢復平靜","計畫臨時有變，或工作成果受到批評，你會一直擔心哪裡可能出錯，還是很快就能平靜下來？"],
] as const;

const contrasts = [
  ["聽故事時會在腦中鋪開一幅畫面","更留意故事裡實際發生了什麼"],
  ["路過櫥窗會停下來細看配色","路過同樣的櫥窗，很少留意配色"],
  ["能細說重逢時交織的幾種心情","更容易說清見面時做了哪些事"],
  ["休息日願意試試陌生的活動","休息時更喜歡熟悉的消遣"],
  ["會為了弄懂一個概念追讀好幾篇文章","碰到實際需要時再去查原理"],
  ["聽到相反觀點，願意重想原來的規則","傾向沿用經得起時間考驗的原則"],
  ["接到陌生任務，相信自己能摸出辦法","先弄清能得到哪些指導再判斷把握"],
  ["用完工具就放回固定位置","把常用工具留在隨手夠得到的地方"],
  ["沒人追問時也會如約交出資料","沒人追問時更容易把交資料的事往後放"],
  ["達到要求後還會給自己加一道挑戰","達到約定標準就轉向其他事情"],
  ["任務再單調，也能按計畫動手","常要等期限或夥伴提醒才動手"],
  ["答應邀約前會先考量時間和花費","傾向先作決定，遇到問題再調"],
  ["初次見面也會主動聊起彼此的近況","通常要熟悉一陣才談自己的生活"],
  ["有空就想約一群朋友見面","空下來更願意獨處或只約一兩個人"],
  ["大家猶豫時會站出來提議下一步","願意先聽完大家的意見再表態"],
  ["一天安排好幾項活動仍覺得過癮","喜歡在兩件事之間留出緩衝時間"],
  ["旅行時喜歡挑戰刺激的活動","旅行時偏好熟悉、安全的活動"],
  ["遇到好訊息常常興奮得想立刻分享","碰到好事也多半是平靜的滿足"],
  ["對初次合作的人先抱善意的預期","先看幾次實際表現再放下戒心"],
  ["談合作時也會講清對自己不利的事實","談合作時傾向略過對自己不利的事實"],
  ["看到夥伴忙不過來，常主動接手一部分","通常等對方明確提出需要再幫忙"],
  ["爭執升溫時會主動找雙方能接受的提案","即使氣氛緊張也願意繼續辯清分歧"],
  ["介紹成果時傾向淡化自己的貢獻","願意明確說出自己做得出色的部分"],
  ["聽人講難處時很容易跟著難過","聽到難處時傾向先理清事實和辦法"],
  ["事情還沒發生就反覆想可能出的差錯","等有具體跡象再考慮如何應對"],
  ["遭遇不公平時怒氣來得很快","同樣受了委屈，通常較少動怒"],
  ["受挫後容易陷入低落，過些天還會想起","失望過後較快把心思轉到別處"],
  ["發言後常反覆想別人如何看自己","說錯一句話也很少一直掛在心上"],
  ["原定只看一集，卻常忍不住接著看","即使很想知道結局，也能按計畫停下"],
  ["幾件急事撞在一起，容易一時亂了陣腳","事情堆在一起，通常還能分清輕重緩急"],
] as const;
const marked = new Set(["O6","C2","C5","E2","E3","E5"]);
const groups = traits.map(([axis, name, english, slug, high, low], index) => ({
  overview: english + " · 偏高時，" + high + "。偏低時，" + low + "。",
  title: axis + " · " + name, href: "/zh-TW/personality/big-five/" + slug,
  rows: contrasts.slice(index*6, index*6+6).map(([high,low], j) => {
    const id = axis + (j+1);
    return { id, label: id + " " + facet(id).label, high, low, mark: marked.has(id) };
  }),
}));
const readings = traits.map(([axis, name,,,,,behavior]) => ({ label: axis + " " + name, value: score(axis), behavior }));
const profile = (axis: string, ids: Three<string>) => ({
  baseline: { label: traits.find(t => t[0] === axis)![1] + "總分", value: score(axis) },
  facets: ids.map(facet),
});
export const slots = {
  1: { type: "layeredReport", readings,
    free: { title: "免註冊免費直接看", items: ["檢視自己的五維分數和整體輪廓","閱讀各維度的基礎解讀"] },
    paid: { title: "可選單次付費檢視完整報告", items: ["查看全部 30 個面向，比較同一維度內的差異","結合生活場景閱讀深度解讀和行動建議"] },
    next: { label: "05  外向性偏低，開會時卻敢做決定？", href: "#trio-insight" } },
  2: {
    type: "timeline",
    question: "五大人格簡史：研究者如何從性格詞彙中找出五個因素？",
    context: [
      "1936 年，奧爾波特和奧德伯特從英語詞典裡整理出約 1.8 萬個與描述人有關的詞語（17,953 個）。面對「健談」「合群」「大膽」這樣的詞，研究者想知道，如果請許多人評價身邊的熟人，哪些描述經常會落在同一個人身上？",
      "1961 年，圖佩斯和克里斯塔爾分析了八組樣本中的特質評價，發現五個因素反覆出現。此後的研究者換用夥伴提名、性格形容詞等資料，仍能辨認出相近的結構。這些研究為理解人格差異提供了一個共同框架。 ",
    ],
    reading:{
      comparison:{
        labels:["假設按中點劃分","五大人格的連續刻度"],
        example:"「內向」或「外向」", point:{label:"外向性",value:51}, peer:49, peerJoiner:" 與 ",
        unit:"參考百分等級", caption:"以下假設兩份答卷採用同一個參照群體。第 49 與第 51 百分等級只差兩個百分等級。",
      },
      historyLink:{label:"認識五大人格模型 ↗",href:"/zh-TW/personality/big-five"},
      interpretation:{
        title:"第 49 和第 51 百分等級，代表兩種性格嗎？",
        text:"假設兩個人在同一份外向性問卷中，一個落在第 49 百分等級，另一個落在第 51 百分等級。如果硬把第 50 百分等級當作分界，兩人會被分到不同類別。但他們在參照群體中的位置其實很近。五大人格保留了這段距離，讓你看出兩個人相差多少。",
      },
      takeaway:{
        title:"得分接近，日常習慣也會一樣嗎？",
        text:"兩個盡責性得分接近的人，可能一個喜歡事先列清單，另一個更擅長堅持做完枯燥的工作。想知道他們做事的習慣有什麼不同，可以進一步看條理性和自律等面向。",
      },
      glossary:{label:"讀懂 OCEAN 五個字母 ↗",href:"/zh-TW/articles/ocean-traits-what-the-five-letters-mean"},
    },
    nodes: [
      { year:1936, title:"整理人格詞彙", text:"從英語詞典中收集人格描述詞", source:{label:"Allport 與 Odbert",href:"https://doi.org/10.1037/h0093360"} },
      { year:1961, title:"八組樣本", text:"八組樣本中反覆出現五個因素", source:{label:"Tupes 與 Christal",href:"https://books.google.com/books/about/Recurrent_Personality_Factors_Based_on_T.html?id=HlGIjgEACAAJ"} },
      { year:1963, title:"夥伴評價", text:"夥伴提名研究復現五因素結構", source:{label:"Norman",href:"https://pubmed.ncbi.nlm.nih.gov/13938947/"} },
      { year:1990, title:"詞彙研究", text:"用多種方法檢驗五大人格詞彙結構", source:{label:"Goldberg",href:"https://doi.org/10.1037/0022-3514.59.6.1216"} },
      { year:1992, title:"NEO PI-R 手冊", text:"NEO PI-R 每維分六個面向", source:{label:"Costa 與 McCrae",href:"https://books.google.com/books/about/Revised_NEO_Personality_Inventory_NEO_PI.html?id=H_jXtgAACAAJ"} },
      { year:2014, title:"IPIP-NEO-120", text:"用 120 題測量 30 個面向", source:{label:"Johnson",href:"https://doi.org/10.1016/j.jrp.2014.05.003"} },
    ],
    scrollHint:"左右滑動，查看全部 6 個研究節點 →",
    caption:"從人格詞彙研究到五因素問卷，1936–2014 年。點選節點可查閱文獻。",
    measures:{title:"相鄰的位置也會被分開",text:"把中點當成界線，只看標籤容易高估兩個人的差異。"},
    limits:{title:"保留相對位置",text:"兩個位置都靠近中點。這樣的小差距不足以斷定誰更喜歡社交。"},
    design:{title:"五大人格測驗一定要做 90 題嗎？",text:"五大人格模型沒有規定統一題數。費馬版每個維度分 6 個面向，每個面向問 3 題，共 90 題。49 道正向題與 41 道反向題交叉表述，旨在減少習慣性選擇同一方向的偏差。"},
    scoring:{label:"看一次作答如何計分 →",href:"#big5-scoring"},
  },
  3: { type: "groupedDimensions", headers: ["面向","偏高時的典型樣子","偏低時的典型樣子"], groups },
  4: {
    type:"measurementHierarchy",
    structure:"同樣外向，為什麼表現不一樣？",
    levels:[
      {title:"五個維度各覆蓋 18 道題",text:"以外向性為例，喜歡和人相處、主動表達意見和追求刺激，都只是它的一部分。單問一句「你外向嗎」，很難知道你想的是哪一種表現。"},
      {title:"每個維度分六個面向",text:"你可以喜歡揪朋友出遊，卻不想參加泛舟。前者和「合群」有關，後者涉及「刺激追求」。分開問，才看得出這兩種偏好的差異。"},
      {title:"每個面向用三道題從不同角度提問",text:"一道題可能恰好說到你不熟悉的場合。多問幾次，可以減少單一情境對回答的影響。全卷有 49 道正向題和 41 道反向題，交叉表述旨在減少一味選同意的偏向，作答時按原句判斷即可。"},
    ],
    scope:"哪些來自公開研究，哪些由費馬設計？",
    framework:{title:"公開題庫與面向劃分",text:"IPIP 是公共人格題庫。費馬參考 NEO 系列的五維、30 面向劃分。其他五大人格問卷也可以用不同的面向劃分和題數。",source:{label:"查閱 IPIP 公共題庫 ↗",href:"https://ipip.ori.org/"}},
    implementation:{title:"費馬獨立編制的 90 題版",text:"費馬自行選題，依中英文的使用習慣編寫題目，也自行設計計分方式與報告。這份問卷與 NEO-PI-R、IPIP-NEO-120 是不同版本。其他版本的研究結果無法直接證明這份問卷的信度與效度。"},
    reference:{title:"26,000 份中文作答如何用來比較？",text:"公開範例的百分等級以 26,000 份來自中國大陸、年齡介於 18 至 60 歲的中文有效作答為參照。這批資料僅涵蓋參與填答的使用者，不能當作臺灣常模。"},
  },
  5: { type: "profileCases", cases: [
    { ...profile("E",["E2","E3","E5"]), title: "外向性偏低，開會時也會主動做決定嗎？",
      misconception: "看到外向性偏低，很容易猜這個人會等別人先開口。",
      truth: "範例報告中，自信主張和合群都偏高，刺激追求卻偏低。願意和大家一起做決定，跟喜不喜歡冒險，是兩件事。",
      scene: "例如，討論員工旅遊時，他主動在白板上列出幾條路線，提議大家一起健行。有人想加排行程去玩高空滑索，他卻寧可在山下等大家。",
      question: "上次團體出遊，你願意主動規劃行程嗎？換成更刺激的活動，你還想參加嗎？" },
    { ...profile("C",["C2","C3","C5"]), title: "清單列得很細，為什麼遲遲沒有動手？",
      misconception: "盡責性落在中間，容易讓人以為計畫和執行也都在中間。",
      truth: "這份範例報告的條理性偏高，責任感居中，自律偏低。把事情理出頭緒和堅持做完一件單調的事，可能難在不同的地方。",
      scene: "週一就把出差單據按日期排好了，核銷單卻空了三天。直到週四同事約他一起核對，他才輸入第一筆資料。",
      question: "回想最近拖了幾天的事。你還沒想好先做什麼，還是明知下一步卻遲遲沒開始？" },
    { ...profile("O",["O1","O2","O6"]), title: "開放性居中，也會重新考慮自己支持的老規矩嗎？",
      misconception: "只看開放性總分，很難猜出一個人在哪些事情上願意改變看法。",
      truth: "範例報告中的想像力和審美興趣都在中間，開放價值觀卻偏高。面對不同的立場，他可能願意重新審視自己一直認同的原則。",
      scene: "他原本堅持各地同仁都照總公司的時間開早會，覺得這樣才公平。得知海外同事每次都得清晨上線，他開始考慮讓各辦公室輪流配合時差。",
      question: "上次你改變一條自己曾經支持的規則，是聽到了誰的意見？哪一點讓你重新考慮？" },
  ] },
  9: { type: "behaviorComparison", scenes: [
    { dilemma: "沒聽完需求就定了提案", explanation: "自信主張較強時，你可能習慣先給建議，把對方的沉默理解成同意。", boundary: "對方有時間核對資源嗎？還有誰需要參與決定？", action: "先問對方哪些條件不能動，再問「如果週五就要交，哪一項可以往後排？」" },
    { dilemma: "明知排不開，還是接了急單", explanation: "重視合作時，你可能願意先照顧對方的難處，暫時擱置自己的顧慮。", boundary: "你能拒絕這次請求嗎？如果優先順序由主管決定，先確認授權。", action: "把取捨說清楚。「週五可以先給你主要內容，完整版要等到下週二。哪一種比較符合你們的需要？」" },
    { dilemma: "大綱改了三遍，正文還是空的", explanation: "條理性偏高時，你可能很重視結構，想先把每個小標題都排好。", boundary: "如果還不知道週報要回答什麼問題，先向收件人確認。", action: "開啟檔案先寫三行，分別說清進展、困難和下一步。十分鐘後再整理格式。" },
    { dilemma: "初稿寫完了，資料遲遲沒核對", explanation: "核對數字需要重複操作。自律偏低時，你可能更容易在這一步停下來。", boundary: "如果原始資料還沒到齊，先列出缺項和負責提供資料的人。", action: "把核對工作分成三批，寫完初稿就核對第一批，記下剩下兩批的完成時間。" },
    { dilemma: "聽見抱怨，馬上開始辯解", explanation: "情緒性涉及對壓力的敏感程度。你可能先感到緊張，把對一件事的不滿聽成對自己的否定。", boundary: "對方具體說了什麼？如果確有侮辱或威脅，先保障安全，無需把問題歸咎於自己敏感。", action: "先暫停，約好什麼時候再談。「我現在有點緊張。我們八點再來談今晚的家事怎麼分，好嗎？」" },
    { dilemma: "嘴上答應，心裡仍然委屈", explanation: "宜人性中的合作傾向可能讓你優先考慮對方的感受，暫時沒有說出自己的需要。", boundary: "你是真的同意，還是擔心說出異議後會發生什麼？還要看雙方能否平等協商。", action: "先回應對方，再說明自己的界線。「我知道你今天很累。我可以洗碗，明早買菜就得麻煩你了。」" },
  ], headers: { tool:"測驗工具",question:"它直接回答什麼",difference:"和五大人格的關鍵差異",use:"最適合當下哪種需求" },
  tools: [
    { tool:"五大人格 · 90 題",question:"哪些行為在不同場合反覆出現？",difference:"用連續刻度看五維和同維度內的差異。",use:"解釋看似矛盾的日常習慣" },
    { tool:"MBTI · 93 / 144 題",question:"我偏好如何接收資訊和做決定？",difference:"經典四組偏好不單獨測情緒性，類型不能換算成五維分數。",use:"討論偏好與溝通方式" },
    { tool:"DISC · 60 題",question:"協作時我常用哪些行為方式？",difference:"聚焦四類行為出現的頻率，觀察範圍比廣義人格更集中。",use:"調整團隊溝通和回饋方式" },
    { tool:"九型人格 · 105 題",question:"哪些動機描述值得對照？",difference:"從候選動機理解反應，不能由行為出現的頻率直接推知動機。",use:"整理反覆出現的顧慮" },
    { tool:"霍蘭德職業興趣測驗 · 60 題",question:"我更願意投入哪些工作活動？",difference:"測六類興趣，喜歡一項活動和習慣如何做事是兩回事。",use:"篩選想體驗的工作任務" },
    { tool:"職涯測驗 · 94 題",question:"興趣、工作方式和現實條件如何一起看？",difference:"把條件限制也放進職涯探索，五項特質只提供部分線索。",use:"比較幾個具體職務的取捨" },
  ] },
  11: { type: "interpretationBands", accuracy: "公開範例報告的外向性在第 30 百分等級，表示按參照模型估算，這次得分高於參考組中約三成的人。換一組參照，同樣的回答可能落在不同位置。",
    points: readings, focus: "E 外向性",
    bands: [
      { label: "0–30 · 偏低", end:30, meaning:"更接近該維度偏低的一端，留意自己在哪些場合例外。" },
      { label: "31–69 · 中間", end:69, meaning:"兩端的行為都可能出現，看看什麼條件改變了你的選擇。" },
      { label: "70–100 · 偏高", end:100, meaning:"更接近該維度偏高的一端，想想它什麼時候有用，什麼時候帶來負擔。" },
    ],
    critical:"30 和 31 只隔一個刻度。標籤換了，不代表兩人的相處方式突然分成兩類。",
    sample:{title:"這 26,000 份作答可以代表誰？",text:"公開範例採用 18 至 60 歲中國大陸使用者的中文有效作答，並非臺灣常模。若沒有適用的參照群體，報告會把平均分數等距換算為 0–100 的線性分數，只能看出在量尺上的位置，無法判斷超過多少人。"},
    limits:{title:"哪些判斷還需要別的證據？",items:["開放性描述對經驗的態度，不能據此判斷智商。","情緒性偏高表示更易感到壓力，不能據此診斷心理疾病。","盡責性無法代替工作樣本，不應設為錄取門檻。"]} },
  12: { type:"effectChart", studies:[
    {summary:"盡責性與表現 · 彙總 54 項後設分析",statistic:"ρ",values:[{label:"工作",value:.20},{label:"學業",value:.28}],
      scope:"同一綜述中，盡責性與學業表現的關聯比與工作表現的關聯高 0.08。",
      interpretation:"兩種環境都能看到正相關。差值描述關聯強弱，不能換算成一個人多得幾分。",
      source:{label:"Zell 與 Lesick（2022）· PMID 34687041",href:"https://pubmed.ncbi.nlm.nih.gov/34687041/"} },
    {summary:"盡責性與職業成果 · 92 項後設分析，175 個變項",statistic:"ρ̄M",values:[{label:"跨變項均值",value:.20}],
      scope:"研究彙總了 92 項後設分析，把 175 個職業相關變項與盡責性的關聯按有利方向統一後取平均。",
      interpretation:"這項研究的 0.20 涵蓋多種職業成果，和前一篇只看工作表現的數值意義不同。這個平均值反映整體趨勢，無法預測你下次的考績。",
      source:{label:"Wilmot 與 Ones（2019）· PMID 31666330",href:"https://doi.org/10.1073/pnas.1908430116"} },
  ],
  experiment:{action:"實驗 A · 清單很整齊，遲遲不開工",example:"「明早九點，我先把第一張發票填進表格，十分鐘後再整理資料夾。」",output:"接下來七天，每逢類似任務，記下計畫和實際開始時間、資料是否齊全，以及卡在哪一步。",check:"第七天只對照條件相近的任務。若幾次都在等資料，下次先把資料備齊。只有一次就暫不下結論。"} },
} satisfies Record<Slot, EditorialBlock>;

export const socialExperiment = {action:"實驗 B · 聚會前就擔心自己撐不住",example:"「我想見你們。能選個安靜的位置嗎？我打算八點先走。」",output:"本週每次赴約，記下出門前的擔心、現場音量和停留時間。出門和離場時各記一次疲憊程度。",check:"第七天找時間長短和人數相近的聚會，看看哪次疲憊感變化更大。沒有可比機會就先留著問題，別急著認定原因。"};

export const faq: FlagshipFaq = [
  {question:"看完五維分數，還需要看 30 個面向嗎？",answer:"想掌握整體傾向，先看五項特質就夠了。若有一項和自己的印象不太一樣，再看看底下的面向。例如，範例報告的盡責性落在第 39 百分等級，條理性卻在第 77，自律在第 5。有人很會安排事情，卻常常無法照計畫開始。"},
  {question:"五大人格測驗免費嗎？看結果需要註冊嗎？",answer:"不必註冊。答完 90 題，就能免費查看五項特質的分數與基本說明。想進一步了解自己的 30 個面向，可以單次購買完整報告，無須訂閱。你也可以先免費瀏覽公開範例，看看報告如何解讀一份示範答卷。"},
  {question:"情緒性得分高，說明心理有問題嗎？",answer:"單憑這一項分數無法判斷。情緒性描述一個人平時多容易感到擔憂、緊張或沮喪。得分偏高不等於患有焦慮症，得分偏低也不能排除心理困擾。如果擔憂持續影響睡眠、工作或人際關係，可以向心理健康專業人員求助，不必等到分數達到某個值。"},
  {question:"範例報告的外向性是 30，等於滿分 100 分拿到 30 分嗎？",answer:"範例中的 30 是第 30 百分等級，表示依中國大陸中文樣本估算，這次得分比參照群體中約三成的人高。若標示為線性分數 30／100，只代表量尺上的位置。比較兩份報告時，請先確認分數單位和參照群體。"},
  {question:"五大人格和 MBTI 哪個更穩定？再測一次會變嗎？",answer:"僅憑模型名稱無法判斷哪個更穩定，兩者重測時都可能變化。比較重測信度，要看具體版本在相似族群、相同時間間隔下的研究。MBTI 的偏好接近分界時，小幅波動就可能改變類型字母。五大人格用連續分數呈現差異，重測時即使從偏低變成中等，也可能只差一個百分等級。"},
  {question:"能用五大人格測驗選擇職業或決定是否錄取嗎？",answer:"可以用來探索工作偏好，不能單憑這份自陳式問卷決定職涯方向或是否錄取。例如，喜歡小範圍交流的人也可能擅長銷售。瞭解職務時，可以問清每天有多少時間用於陌生拜訪，多少時間用於維繫既有客戶。判斷能否勝任，還要看相關技能、工作樣本和實際表現。"},
  {question:"外向性偏低，為什麼我還喜歡上臺演講？",answer:"這兩種表現可以同時出現。外向性綜合了合群、自信主張、刺激追求等多個面向。你可能喜歡在臺上闡明觀點，卻很少主動參加會後的聚餐。回想幾次可以自由選擇的場合，看看自己是否經常主動報名發言，又是否喜歡留下來和大家聊天。"},
  {question:"Big Five、五大人格和 IPIP-NEO 用的是同一份問卷嗎？",answer:"Big Five 是五大人格模型的英文名稱。IPIP 是公開題庫，IPIP-NEO 則是採用這個題庫編製的一系列問卷。費馬自行編製 90 題版本。即使兩份報告都列出 30 個面向，題目、計分方式和參照群體也可能不同，分數無法直接互換。"},
];

export const stories = [
  {"personId": "c-v-raman", "sourceTitle": "1921 · 把航海所見帶回光學研究", "evidenceId": "e1", "interest": "追問原因", "activity": "航行途中，拉曼看見深藍的地中海，追問海水的顏色與光的散射有什麼關係。遇到沒見過的現象，你會當場查個究竟，還是先記下來，等它再出現？", "shortName": "錢德拉塞卡拉·文卡塔·拉曼"},
  {"personId": "maria-sibylla-merian", "sourceTitle": "1705 · 把昆蟲與寄主植物畫在同一版", "evidenceId": "e1", "interest": "觀察與表達", "activity": "梅里安把菠蘿和蝴蝶不同發育階段畫在同一版上。整理觀察筆記時，你習慣逐項細寫，還是把幾次記錄並排放著找出關聯？", "shortName": "梅里安"},
  {"personId": "ada-lovelace", "sourceTitle": "1843 · 用伯努利數展示分析機如何操作", "evidenceId": "e1", "interest": "組織步驟", "activity": "洛夫萊斯在附註 G 中，把計算伯努利數的步驟列成表。遇到複雜任務，你習慣先列步驟，還是先動手試一遍？", "shortName": "艾達·洛夫萊斯"},
  {"personId": "yi-sun-sin", "sourceTitle": "1592至1598年 · 在戰時持續保留日常觀察", "evidenceId": "e1", "interest": "持續記錄", "activity": "李舜臣在 1592 至 1598 年間幾乎每天寫日記，留下七卷《亂中日記》。忙起來時，你會每天記幾筆，還是到週末再集中回顧？", "shortName": "李舜臣"},
  {"personId": "nelson-mandela", "sourceTitle": "1990 · 獲釋當天以演說強調自己的服務角色", "evidenceId": "e1", "interest": "公開表達", "activity": "曼德拉站在開普敦市政廳的陽臺上向民眾演講。面對陌生聽眾，你會主動開場，還是等別人先介紹話題？", "shortName": "尼爾森·曼德拉"},
  {"personId": "khama-iii", "sourceTitle": "1895 · 與另外兩位首領一起到英國公開陳述", "evidenceId": "e1", "interest": "共同發言", "activity": "克加馬三世與另兩位首領前往英國，在哈利法克斯的會堂發言。和夥伴一起發言，你喜歡分頭講各自的部分，還是接著對方的話補充？", "shortName": "克加馬三世"},
  {"personId": "savitribai-phule", "sourceTitle": "19世紀中葉 · 辦學同時鼓勵家長讓女兒入學", "evidenceId": "e1", "interest": "合作與支持", "activity": "普萊和丈夫創辦女校，還鼓勵家長送女兒上學。朋友遲遲沒動手，你會先聽他講顧慮，還是主動提出陪他試一次？", "shortName": "薩維特里拜·普萊"},
  {"personId": "marie-de-rabutin-chantal-marquise-de-sevigne", "sourceTitle": "1671 · 在女兒離開後透過書信繼續交談", "evidenceId": "e1", "interest": "情緒體驗", "activity": "塞維涅夫人在信中寫下女兒離開後日常感受的變化。和親近的人分別後，你在告別時感觸最深，還是回到日常才覺出想念？", "shortName": "塞維涅夫人"},
] as const satisfies readonly (FlagshipPortrait & { shortName: string; sourceTitle: string })[];

export const dimensionGuide = {
  intro:{
    lead:"五大人格的五項分數各有一條 0–100 的刻度，分別描述一種性格傾向。費馬報告把 0–30 標為偏低，31–69 標為中間，70–100 標為偏高。這些",
    bands:"分數區間",
    explanation:"方便你定位，不能用來評判性格好壞。即使兩個人的盡責性得分相同，一個人可能擅長安排順序，另一個人卻更能堅持做完枯燥的事。要理解",
    facets:"總分背後的差別",
    closing:"，可以從一次活動籌備說起，看看自己通常如何選提案、分配任務和應對突發變化。",
  },
  examples:{
    O:["如何挑選活動提案？","偏高時，你可能想換個形式，試試從沒辦過的活動。偏低時，你可能先找出上次用過的提案，保留有效的做法。","如果預算和時間都充足，你會怎麼選？"],
    C:["如何推進籌備工作？","偏高時，你可能提前列好清單，逐項核對進度。偏低時，你可能只定幾個關鍵日期，隨情況調整每天的安排。","沒人催進度時，你通常如何安排下一步？"],
    E:["如何參與第一次碰面？","偏高時，你可能主動介紹自己，和幾位新夥伴聊起來。偏低時，你可能先聽大家說，散會後再找一兩個人細聊。","換成熟悉的夥伴，你發起交談的頻率會變嗎？"],
    A:["意見相左時怎麼協商？","偏高時，你可能先弄清各方顧慮，尋找大家都能接受的辦法。偏低時，你可能直接指出爭議，堅持把理由講清楚。","上一次有分歧時，你開口說的第一句話是什麼？"],
    N:["場地臨時取消，你會如何？","偏高時，你可能反覆擔心後續安排，找到替代場地後仍難放鬆。偏低時，你可能短暫緊張，提案確定後就逐漸平靜。","事情解決後，你通常還會惦記多久？"],
  },
  sample:["為什麼清單齊全，動手卻遲了？","把任務排好順序和按時開始動手，涉及盡責性下不同的面向。","回想最近一件拖著沒做的事，你卡在哪一步？"],
} as const;

export const modelDiagram = {
  "lead": "費馬五大人格測驗採用五因素模型。",
  "title": "從五項特質到 90 題，問卷怎麼設計？",
  "traits": "5 項特質",
  "facets": "每項特質 6 個面向",
  "items": "每個面向 3 題",
  "company": "喜歡揪朋友一起出遊",
  "adventure": "對刺激的泛舟行程興趣不高",
  "examples": "以下各舉一個日常例子。",
  "caption": "5 項特質 × 6 個面向 × 3 題 = 90 題",
  "next": "接著看五大人格測驗結果"
};

export const measurementLeads = {
  2:"五大人格測驗通常採用自陳式問卷。你依照平常的想法、感受和行為填答，結果會以五條連續量尺呈現。開放性、盡責性、外向性、宜人性和情緒性的英文首字母組成 OCEAN，分別描述探索、自律、社交、合作與對壓力的敏感程度。",
  3:"每個維度下有 6 個面向。對照同一行的兩種表現，想想自己平時更接近哪一端。琥珀色連結可跳到第 05 章的範例報告分析。",
  4:"研究發現，有些個性描述經常一起出現。舉例來說，喜歡結交新朋友的人，也可能比較常參加團體活動。五因素模型將這些彼此相關的傾向歸納為五項特質，每個人在各項特質的量尺上都有自己的位置。",
};
export const chapterMeta = [
  {"id": "how-it-works", "label": "為什麼要做五大人格測驗？", "title": "五大人格測驗能讓你更了解自己哪些地方？", "aliases": ["trio-results"], "variant": "resultShowcase"},
  {"id": "why-choose", "label": "為什麼是五項特質？", "title": "什麼是五大人格測驗？", "aliases": ["why-choose-title"], "variant": "structure"},
  {"id": "trio-exploration", "label": "分數越高越好嗎？", "title": "五大人格各維度的分數代表什麼？", "aliases": ["trio-matrix-heading"], "variant": "dimensionSpectrum"},
  {"id": "big5-model", "label": "五項特質和 30 個面向有什麼關聯？", "title": "五大人格測驗的理論基礎是什麼？", "aliases": ["big5-method"], "variant": "framework"},
  {"id": "trio-insight", "label": "特質總分和面向分數有落差，該怎麼理解？", "title": "五大人格測驗結果怎麼看？", "aliases": ["trio-explorer-panel"], "variant": "comparisonCards"},
  {"id": "big5-stories", "label": "一次表現能代表性格嗎？", "title": "從八段歷史紀錄，怎麼理解五大人格？", "aliases": [], "variant": "showcaseGrid"},
  {"id": "big5-scoring", "label": "平均分數如何換成百分等級？", "title": "五大人格報告中的分數是怎麼算出來的？", "aliases": ["trio-method", "trio-method-heading"], "variant": "scoring"},
  {"id": "big5-retest", "label": "隔幾年再測，結果還會一樣嗎？", "title": "五大人格會隨年齡變化嗎？", "aliases": [], "variant": "stageComparison"},
  {"id": "big5-application", "label": "看完報告，下一步怎麼做？", "title": "如何把五大人格測驗結果用在工作和人際關係上？", "aliases": ["trio-scenario-heading", "trio-choice-heading"], "variant": "toolsCompare"},
  {"id": "big5-start", "label": "從作答到五項特質報告", "title": "五大人格測驗怎麼做？", "aliases": [], "variant": "steps"},
  {"id": "big5-standardization", "label": "測量證據與結果邊界", "title": "線上五大人格測驗準嗎？怎麼看信度、效度與分數差距？", "aliases": [], "variant": "evidenceBoundary"},
  {"id": "big5-action", "label": "研究發現了什麼？", "title": "盡責性能預測學業和工作表現嗎？", "aliases": [], "variant": "actionPlan"},
  {"id": "faq", "label": "開測前還想知道什麼？", "title": "五大人格測驗常見問題", "aliases": ["trio-faq-heading"], "variant": "faq"},
] as const;

export const more = {
  3: [{"label": "查閱全部 30 個面向的解釋", "href": "/zh-TW/personality/big-five/facets"}],
  4: [{"label": "檢視費馬五大人格計分方法", "href": "/zh-TW/personality/big-five/methodology"}],
  5: [{"label": "為什麼不同模型的面向不能直接互換？", "href": "/zh-TW/articles/big-five-30-facets-explained-with-model-caveats"}],
  8: [{"label": "什麼時候值得重新做一次五大人格？", "href": "/zh-TW/articles/when-to-retest-big-five-and-what-a-score-change-means"}],
  11: [{"label": "識別自陳偏差", "href": "/zh-TW/articles/big-five-self-report-bias-and-response-context"}, {"label": "信度與效度分別說明什麼？", "href": "/zh-TW/reliability-validity"}],
  12: [{"label": "把記錄延續成 30 天觀察計畫", "href": "/zh-TW/articles/big-five-30-day-observation-and-review-plan"}],
} as const;
export const toolLinks = ["", "/zh-TW/articles/big-five-personality-test-vs-mbti", "/zh-TW/articles/big-five-vs-disc-measurement-and-workplace-language", "/zh-TW/articles/big-five-vs-enneagram-traits-and-motivation-stories", "/zh-TW/articles/big-five-vs-riasec-personality-traits-and-career-interests"];
