import sample from "@/lib/reports/fixed-samples/zh-big5_90.json";
import type { EditorialBlock, Slot } from "../editorial";
import type { FlagshipPortrait, FlagshipFaq, Three } from "../schema";

const projection = sample.big5_public_projection_v1;
const norm = sample.big5_report_engine_v2.norm_evidence;
const details = sample.report.sections.find(section => section.section_key === "facet_details")?.blocks;
if (!norm.comparison_allowed || !norm.show_precise_percentiles || norm.age_range !== "18-60" ||
  norm.sample_n !== 26000 || norm.norm_version !== "big5.norms.2026Q2.form90.v1") throw Error("Review Big Five sample reference");
export const reference = norm.sample_n.toLocaleString("en-US") + " 份费马中文有效作答参考样本（18–60 岁）";
function score(key: string) {
  const vector = key.length === 1 ? projection.trait_vector : projection.facet_vector;
  const value = vector.find(row => row.key === key)?.percentile;
  if (typeof value !== "number" || !Number.isFinite(value)) throw Error("Missing sample percentile " + key);
  return value;
}
function facet(axis: string) {
  const row = details?.find(({ kind, resolved_copy: r }) => kind === "table_row" && "facet_code" in r && r.facet_code === axis)?.resolved_copy;
  if (!row || !("label_zh" in row) || !row.label_zh) throw Error("Missing facet " + axis);
  return { axis, value: score(axis), label: row.label_zh };
}

export const traits = [
  ["O","开放性","Openness","openness","愿意尝新，常追问还有哪些可能","先用熟悉的办法，看重实际经验","面对陌生任务，你更想试试新办法，还是沿用可靠的经验？"],
  ["C","尽责性","Conscientiousness","conscientiousness","提前安排，按约定逐项落实","边做边调，更依靠眼前的提醒","有了目标，你习惯按计划推进，还是边做边调整？"],
  ["E","外向性","Extraversion","extraversion","主动加入谈话，喜欢热闹的活动","偏爱小范围交流，乐于独处","和一群人交流之后，你通常更有精神，还是想独处一会儿？"],
  ["A","宜人性","Agreeableness","agreeableness","先考虑对方的处境，倾向寻找共识","遇到分歧更愿意坚持立场、追问理由","意见相左时，你更倾向先找共识，还是直接说出自己的立场？"],
  ["N","神经质","Neuroticism","neuroticism","对压力信号敏感，担心可能持续较久","遇事较少紧张，通常较快恢复平静","计划突然改变或工作受到批评时，你会反复担心可能出什么错，还是心情起伏较小，很快就能平静下来？"],
] as const;

const contrasts = [
  ["听故事时会在脑中铺开一幅画面","更留意故事里实际发生了什么"],
  ["路过橱窗会停下来细看配色","路过同样的橱窗，很少留意配色"],
  ["能细说重逢时交织的几种心情","更容易说清见面时做了哪些事"],
  ["休息日愿意试试陌生的活动","休息时更喜欢熟悉的消遣"],
  ["会为了弄懂一个概念追读好几篇文章","碰到实际需要时再去查原理"],
  ["听到相反观点，愿意重想原来的规则","倾向沿用经得起时间考验的原则"],
  ["接到陌生任务，相信自己能摸出办法","先弄清能得到哪些指导再判断把握"],
  ["用完工具就放回固定位置","把常用工具留在随手够得到的地方"],
  ["没人追问时也会如约交出材料","没人追问时更容易把交材料的事往后放"],
  ["达到要求后还会给自己加一道挑战","达到约定标准就转向其他事情"],
  ["任务再单调，也能按计划动手","常要等期限或同伴提醒才动手"],
  ["答应邀约前会想一遍时间和代价","倾向先作决定，遇到问题再调"],
  ["初次见面也会主动聊起彼此的近况","通常要熟悉一阵才谈自己的生活"],
  ["有空就想约一群朋友见面","空下来更愿意独处或只约一两个人"],
  ["大家犹豫时会站出来提议下一步","愿意先听完大家的意见再表态"],
  ["一天安排好几项活动仍觉得过瘾","喜欢在两件事之间留出缓冲时间"],
  ["旅行时喜欢尝试刺激的冒险项目","旅行时更爱稳妥、熟悉的活动"],
  ["遇到好消息常常兴奋得想立刻分享","碰到好事也多半是平静的满足"],
  ["对初次合作的人先抱善意的预期","先看几次实际表现再放下戒心"],
  ["谈合作时也会讲清对自己不利的事实","谈合作时倾向略过对自己不利的事实"],
  ["看到同伴忙不过来，常主动接手一部分","通常等对方明确提出需要再帮忙"],
  ["争执升温时会主动找双方能接受的方案","即使气氛紧张也愿意继续辩清分歧"],
  ["介绍成果时倾向淡化自己的贡献","愿意明确说出自己做得出色的部分"],
  ["听人讲难处时很容易跟着难过","听到难处时倾向先理清事实和办法"],
  ["事情还没发生就反复想可能出的差错","等有具体迹象再考虑如何应对"],
  ["遭遇不公平时怒气来得很快","同样受了委屈，通常较少动怒"],
  ["受挫后容易陷入低落，过些天还会想起","失望过后较快把心思转到别处"],
  ["发言后常反复想别人怎样看自己","说错一句话也很少一直挂在心上"],
  ["原定只看一集，却常忍不住接着看","即使很想知道结局，也能按计划停下"],
  ["几件急事撞在一起，容易一时乱了阵脚","事情堆在一起，通常还能分清轻重缓急"],
] as const;
const marked = new Set(["O6","C2","C5","E2","E3","E5"]);
const groups = traits.map(([axis, name, english, slug, high, low], index) => ({
  overview: english + " · 偏高时，" + high + "。偏低时，" + low + "。",
  title: axis + " · " + name, href: "/zh/personality/big-five/" + slug,
  rows: contrasts.slice(index*6, index*6+6).map(([high,low], j) => {
    const id = axis + (j+1);
    return { id, label: id + " " + facet(id).label, high, low, mark: marked.has(id) };
  }),
}));
const readings = traits.map(([axis, name,,,,,behavior]) => ({ label: axis + " " + name, value: score(axis), behavior }));
const profile = (axis: string, ids: Three<string>) => ({
  baseline: { label: traits.find(t => t[0] === axis)![1] + "总分", value: score(axis) },
  facets: ids.map(facet),
});
export const slots = {
  1: { type: "layeredReport", readings,
    free: { title: "免注册免费直接看", items: ["查看自己的五维分数和整体轮廓","阅读各维度的基础解读"] },
    paid: { title: "可选按次解锁完整报告", items: ["查看全部 30 个侧面，比较同一维度内的差异","结合生活场景阅读深度解读和行动建议"] },
    next: { label: "05  为什么外向性低，开会却敢拍板？", href: "#trio-insight" } },
  2: {
    type: "timeline",
    question: "大五人格简史：研究者怎样从性格词汇中找出五个因素？",
    context: [
      "1936 年，奥尔波特和奥德伯特从英语词典里整理出约 1.8 万个与描述人有关的词语（17,953 个）。面对“健谈”“合群”“大胆”这样的词，研究者想知道，如果请许多人评价身边的熟人，哪些描述经常会落在同一个人身上？",
      "1961 年，图佩斯和克里斯塔尔分析了八组样本中的特质评价，发现五个因素反复出现。此后的研究者换用同伴提名、性格形容词等材料，仍能辨认出相近的结构。这些研究为理解人格差异提供了一个共同框架。 ",
    ],
    reading:{
      comparison:{
        labels:["假设按中点划分","大五的连续刻度"],
        example:"“内向”或“外向”", point:{label:"外向性",value:51}, peer:49,
        unit:"参考百分位", caption:"教学示意，假设两份答卷使用同一参照组。第 49 与第 51 百分位相差两个百分位点。",
      },
      historyLink:{label:"认识大五人格模型 ↗",href:"/zh/personality/big-five"},
      interpretation:{
        title:"第 49 和第 51 百分位，算两种性格吗？",
        text:"假设两个人在同一份外向性问卷中，一个落在第 49 百分位，另一个落在第 51 百分位。如果硬把第 50 百分位当作分界，两人会被分到不同类别。可他们在参照组里的位置其实很近。大五保留了这段距离，让你看出两个人相差多少。",
      },
      takeaway:{
        title:"得分接近，日常习惯也会一样吗？",
        text:"两个尽责性得分接近的人，可能一个喜欢事先列清单，另一个更擅长坚持做完枯燥的工作。想知道他们做事的习惯有什么不同，可以进一步看秩序感和自律续航等侧面。",
      },
      glossary:{label:"读懂 OCEAN 五个字母 ↗",href:"/zh/articles/ocean-traits-what-the-five-letters-mean"},
    },
    nodes: [
      { year:1936, title:"整理人格词汇", text:"从英语词典中收集人格描述词", source:{label:"Allport 与 Odbert",href:"https://doi.org/10.1037/h0093360"} },
      { year:1961, title:"八组样本", text:"八组样本中反复出现五个因素", source:{label:"Tupes 与 Christal",href:"https://books.google.com/books/about/Recurrent_Personality_Factors_Based_on_T.html?id=HlGIjgEACAAJ"} },
      { year:1963, title:"同伴评价", text:"同伴提名研究复现五因素结构", source:{label:"Norman",href:"https://pubmed.ncbi.nlm.nih.gov/13938947/"} },
      { year:1990, title:"词汇研究", text:"用多种方法检验大五词汇结构", source:{label:"Goldberg",href:"https://doi.org/10.1037/0022-3514.59.6.1216"} },
      { year:1992, title:"NEO PI-R 手册", text:"NEO PI-R 每维分六个侧面", source:{label:"Costa 与 McCrae",href:"https://books.google.com/books/about/Revised_NEO_Personality_Inventory_NEO_PI.html?id=H_jXtgAACAAJ"} },
      { year:2014, title:"IPIP-NEO-120", text:"用 120 题测量 30 个侧面", source:{label:"Johnson",href:"https://doi.org/10.1016/j.jrp.2014.05.003"} },
    ],
    scrollHint:"左右滑动，查看全部 6 个研究节点 →",
    caption:"从人格词汇研究到五因素问卷，1936–2014 年。点选节点可查阅文献。",
    measures:{title:"相邻的位置也会被分开",text:"把中点当成界线，只看标签容易高估两个人的差异。"},
    limits:{title:"保留相对位置",text:"两个位置都靠近中点。这样的小差距不足以断定谁更喜欢社交。"},
    design:{title:"大五人格测试一定要做 90 题吗？",text:"大五模型没有规定统一题量。费马版每个维度分 6 个侧面，每个侧面问 3 题，共 90 题。49 道正向题与 41 道反向题交叉表述，旨在减少习惯性选择同一方向的偏差。"},
    scoring:{label:"看一次选择怎样计入分数 →",href:"#big5-scoring"},
  },
  3: { type: "groupedDimensions", headers: ["侧面","偏高时的典型样子","偏低时的典型样子"], groups },
  4: {
    type:"measurementHierarchy",
    structure:"为什么同样是外向，表现却不一样？",
    levels:[
      {title:"五个维度各覆盖 18 道题",text:"以外向性为例，喜欢和人相处、主动表达意见和追求刺激，都只是它的一部分。单问一句“你外向吗”，很难知道你想的是哪一种表现。"},
      {title:"每个维度分六个侧面",text:"想和朋友一起出游，却不愿意试漂流，两个回答可以同时成立。前者涉及群体参与，后者涉及刺激寻求。把它们分开问，就能保留这种差别。"},
      {title:"每个侧面用三道题从不同角度提问",text:"一道题可能恰好说到你不熟悉的场合。多问几次，可以减少单一情境对回答的影响。全卷有 49 道正向题和 41 道反向题，交叉表述旨在减少一味选同意的偏向，作答时按原句判断即可。"},
    ],
    scope:"哪些来自公开研究，哪些由费马设计？",
    framework:{title:"公开题库与侧面划分",text:"IPIP 是公共人格题库。费马参考 NEO 系列的五维、30 侧面划分。其他大五问卷也可以用不同的侧面划分和题量。",source:{label:"查阅 IPIP 公共题库 ↗",href:"https://ipip.ori.org/"}},
    implementation:{title:"费马独立编制的 90 题版",text:"费马自行选题，按中英文语境编写题目并实现计分和报告。这份问卷与 NEO-PI-R、IPIP-NEO-120 是不同版本。其他版本的研究结果不能直接证明本题本的信效度。"},
    reference:{title:"26,000 份中文作答的用途",text:"固定公开样张的百分位以费马 18–60 岁中文用户的有效作答为参照。样本只覆盖这组用户，不能代表全国人口。"},
  },
  5: { type: "profileCases", cases: [
    { ...profile("E",["E2","E3","E5"]), title: "外向性偏低，开会时也会主动拍板吗？",
      misconception: "看到外向性偏低，很容易猜这个人会等别人先开口。",
      truth: "样张里，主张表达和群体参与都偏高，刺激寻求却偏低。愿意和大家一起拿主意，跟喜不喜欢冒险，是两件事。",
      scene: "比如，团队讨论出游路线时，他主动把几个方案写上白板，提议大家一起去徒步。有人建议再加一段高空滑索，他却决定留在山下等大家。",
      question: "最近一次集体活动，你愿意牵头安排吗？换成更刺激的项目，你还想参加吗？" },
    { ...profile("C",["C2","C3","C5"]), title: "清单列得很细，为什么迟迟没有动手？",
      misconception: "尽责性落在中间，容易让人以为计划和执行也都在中间。",
      truth: "这份样张的秩序感偏高，责任遵循居中，自律续航偏低。把事情理出头绪和坚持做完一件单调的事，可能难在不同的地方。",
      scene: "比如，周一他就把出差票据按日期归了类，报销表却空了三天。周四同事约他一起核对，他才坐下来录入第一笔。",
      question: "回想最近拖了几天的事。你还没想好先做什么，还是明知下一步却迟迟没开始？" },
    { ...profile("O",["O1","O2","O6"]), title: "开放性居中，也会重新考虑自己支持的老规矩吗？",
      misconception: "只看开放性总分，很难猜出一个人在哪些事情上愿意改变看法。",
      truth: "样张里的想象活性和审美感受都在中间，价值弹性却偏高。面对不同的立场，他可能愿意重新审视自己一直认同的原则。",
      scene: "比如，他曾坚持所有人按总部时间开晨会，觉得这样才公平。听到异地同事每次都得在清晨参会，他开始考虑让各地轮流承担不方便的时段。",
      question: "上次你改变一条自己曾经支持的规则，是听到了谁的意见？哪一点让你重新考虑？" },
  ] },
  9: { type: "behaviorComparison", scenes: [
    { dilemma: "没听完需求就定了方案", explanation: "主张表达较强时，你可能习惯先给建议，把对方的沉默理解成同意。", boundary: "对方有时间核对资源吗？还有谁需要参与决定？", action: "先请对方列出不能改的条件，再问“如果周五交付，哪一项需要推迟？”" },
    { dilemma: "明知排不开，还是接了急单", explanation: "重视合作时，你可能愿意先照顾对方的难处，暂时搁置自己的顾虑。", boundary: "你能拒绝这次请求吗？如果优先级由主管决定，先确认授权。", action: "说清取舍。“周五能交核心部分，完整版要等到周二。你们更需要哪一个？”" },
    { dilemma: "提纲改了三遍，正文还是空的", explanation: "秩序感偏高时，你可能很重视结构，想先把每个小标题都排好。", boundary: "如果还不知道周报要回答什么问题，先向收件人确认。", action: "打开文档先写三行，分别说清进展、困难和下一步。十分钟后再整理格式。" },
    { dilemma: "初稿写完了，数据迟迟没核对", explanation: "核对数字需要重复操作。自律续航偏低时，你可能更容易在这一步停下来。", boundary: "如果原始数据还没到齐，先列出缺项和负责提供数据的人。", action: "把核对工作分成三批，写完初稿就核对第一批，记下剩下两批的完成时间。" },
    { dilemma: "听见抱怨，马上开始辩解", explanation: "神经质涉及对压力的敏感程度。你可能先感到紧张，把对一件事的不满听成对自己的否定。", boundary: "对方具体说了什么？如果确有侮辱或威胁，先保障安全，无需把问题归咎于自己敏感。", action: "先暂停，再约好回来谈的时间。“我现在有点紧张，咱们八点再谈今晚的分工，好吗？”" },
    { dilemma: "嘴上答应，心里仍然委屈", explanation: "宜人性中的合作倾向可能让你优先考虑对方的感受，暂时没有说出自己的需要。", boundary: "你是真的同意，还是担心说出异议后会发生什么？还要看双方能否平等协商。", action: "先回应对方，再说出界限。“我知道你今天很累。我能洗碗，明早的采购得请你负责。”" },
  ], headers: { tool:"测评工具",question:"它直接回答什么",difference:"和大五的关键差异",use:"最适合当下哪种需求" },
  tools: [
    { tool:"大五人格 · 90 题",question:"哪些行为在不同场合反复出现？",difference:"用连续刻度看五维和同维度内的差异。",use:"解释看似矛盾的日常习惯" },
    { tool:"MBTI · 93 / 144 题",question:"我偏好怎样接收信息和做决定？",difference:"经典四组偏好不单独测神经质，类型不能换算成五维分数。",use:"讨论偏好与沟通方式" },
    { tool:"DISC · 60 题",question:"协作时我常用哪些行为方式？",difference:"聚焦四类行为频率，观察范围比广义人格更集中。",use:"调整团队沟通和反馈方式" },
    { tool:"九型人格 · 105 题",question:"哪些动机描述值得对照？",difference:"从候选动机理解反应，不能由行为频率直接推知动机。",use:"梳理反复出现的顾虑" },
    { tool:"霍兰德 · 60 题",question:"我更愿意投入哪些工作活动？",difference:"测六类兴趣，喜欢一项活动和习惯怎样做事是两回事。",use:"筛选想体验的工作任务" },
    { tool:"职业测试 · 94 题",question:"兴趣、工作方式和现实条件怎样一起看？",difference:"把条件限制也放进职业探索，五维人格只提供部分线索。",use:"比较几个具体岗位的取舍" },
  ] },
  11: { type: "interpretationBands", accuracy: "固定公开样张的外向性在第 30 百分位，表示按参照模型估算，这次得分高于参考组中约三成的人。换一组参照，同样的回答可能落在不同位置。",
    points: readings, focus: "E 外向性",
    bands: [
      { label: "0–30 · 偏低", end:30, meaning:"更接近该维度偏低的一端，留意自己在哪些场合例外。" },
      { label: "31–69 · 中间", end:69, meaning:"两端的行为都可能出现，看看什么条件改变了你的选择。" },
      { label: "70–100 · 偏高", end:100, meaning:"更接近该维度偏高的一端，想想它什么时候有用，什么时候带来负担。" },
    ],
    critical:"30 和 31 只隔一个刻度。标签换了，不代表两人的相处方式突然分成两类。",
    sample:{title:"这 26,000 份中文样本代表谁？",text:"样张采用费马测试 18–60 岁中文用户的有效作答，不能代表全国人口。没有适用参照时，报告按平均分换算到 0–100。线性分只表示在量尺上的位置，不能读成超过多少人。"},
    limits:{title:"哪些判断还需要别的证据？",items:["开放性描述对经验的态度，不能据此判断智商。","神经质偏高表示更易感到压力，不能据此诊断心理疾病。","尽责性无法代替工作样本，不应设为录用门槛。"]} },
  12: { type:"effectChart", studies:[
    {summary:"尽责性与表现 · 汇总 54 项元分析",statistic:"ρ",values:[{label:"工作",value:.20},{label:"学业",value:.28}],
      scope:"同一综述中，尽责性与学业表现的关联比与工作表现的关联高 0.08。",
      interpretation:"两种环境都能看到正相关。差值描述关联强弱，不能换算成一个人多得几分。",
      source:{label:"Zell 与 Lesick（2022）· PMID 34687041",href:"https://pubmed.ncbi.nlm.nih.gov/34687041/"} },
    {summary:"尽责性与职业结果 · 92 项元分析，175 个变量",statistic:"ρ̄M",values:[{label:"跨变量均值",value:.20}],
      scope:"研究汇总了 92 项元分析，把 175 个职业相关变量与尽责性的关联按有利方向统一后取平均。",
      interpretation:"这里的 0.20 包含多种职业结果，与前一项工作表现口径不同。它提示一种总体趋势，无法预告你下次绩效考核的等级。",
      source:{label:"Wilmot 与 Ones（2019）· PMID 31666330",href:"https://doi.org/10.1073/pnas.1908430116"} },
  ],
  experiment:{action:"实验 A · 清单很整齐，迟迟不开工",example:"“明早九点，我先把第一张发票录进表格，十分钟后再整理文件夹。”",output:"接下来七天，每逢类似任务，记下计划和实际开始时间、材料是否齐全，以及卡在哪一步。",check:"第七天只对照条件相近的任务。若几次都在等材料，下次先把材料备齐。只有一次就暂不下结论。"} },
} satisfies Record<Slot, EditorialBlock>;

export const socialExperiment = {action:"实验 B · 聚会前就担心自己撑不住",example:"“我想见你们。能选个安静的位置吗？我打算八点先走。”",output:"本周每次赴约，记下出门前的担心、现场音量和停留时长。出门和离场时各记一次疲惫程度。",check:"第七天找时长和人数相近的聚会，看看哪次疲惫感变化更大。没有可比机会就先留着问题，别急着认定原因。"};

export const faq: FlagshipFaq = [
  {question:"看完五维分数，还需要看 30 个侧面吗？",answer:"想了解整体倾向，看五维分数就够了。如果某个分数和你的经验对不上，再看相关侧面。比如，样张里的尽责性在第 39 百分位，秩序感却在第 77 百分位，自律续航在第 5 百分位。一个人可以把任务安排得井井有条，却很难按计划动手。"},
  {question:"大五人格测试免费吗？看结果需要注册吗？",answer:"免费查看基础结果无需注册。完成费马大五人格测试的 90 道题后，你可以免费查看自己的五维分数和基础解读。完整报告另含个人的 30 个侧面分数和深度解读，可按次购买，无需订阅。公开样张可供免费预览，展示的是示例答卷的结果。"},
  {question:"神经质得分高，说明心理有问题吗？",answer:"单凭这一项分数无法判断。神经质描述一个人平时多容易感到担忧、紧张或沮丧。得分偏高不等于患有焦虑症，得分偏低也不能排除心理困扰。如果担忧持续影响睡眠、工作或人际关系，可以向心理健康专业人员求助，不必等到分数达到某个值。"},
  {question:"样张里的外向性是 30，和百分制的 30 分一样吗？",answer:"含义不同。样张标的是第 30 百分位，按费马 18–60 岁中文用户的参考样本估算，这次外向性得分高于参照组中约三成的人。如果报告标的是线性分 30/100，它只表示在量尺上的位置，与他人的得分无关。比较两份报告前，先核对分数单位和参考人群。"},
  {question:"大五和 MBTI 哪个更稳定？再测一次会变吗？",answer:"仅凭模型名称无法判断哪个更稳定，两者复测时都可能变化。比较重测信度，要看具体版本在相近人群、相同时间间隔下的研究。MBTI 的偏好接近分界时，小幅波动就可能改变类型字母。大五用连续分数呈现差异，复测时即使从偏低变成中等，也可能只是刚好跨过分档界限。"},
  {question:"能用大五人格测试选职业或决定是否录用吗？",answer:"可以用来探索工作偏好，不能单凭这份自评决定职业或录用。比如，喜欢小范围交流的人也可能擅长销售。了解岗位时，可以问清每天有多少时间用于陌生拜访，多少时间用于跟进老客户。判断能否胜任，还要看相关技能、工作样本和实际表现。"},
  {question:"外向性偏低，为什么我还喜欢上台演讲？",answer:"这两种表现可以同时出现。外向性综合了群体参与、主张表达、刺激寻求等多个侧面。你可能喜欢在台上阐明观点，却很少主动参加会后的聚餐。回想几次可以自由选择的场合，看看自己是否经常主动报名发言，又是否喜欢留下来和大家聊天。"},
  {question:"五大人格测试、Big Five 和 IPIP-NEO 指的是同一套题吗？",answer:"Big Five、五大人格和大五人格都指同一个人格模型。IPIP 是公共题库，IPIP-NEO 是用其中的题目编制的一系列问卷。费马使用独立的 90 题版本。即使两份报告都列出 30 个侧面，题目、计分方法和参考人群也可能不同，分数不能直接互换。"},
];

export const stories = [
  {"personId": "c-v-raman", "sourceTitle": "1921 · 把航海所见带回光学研究", "evidenceId": "e1", "interest": "追问原因", "activity": "航行途中，拉曼看见深蓝的地中海，追问海水的颜色与光的散射有什么关系。遇到没见过的现象，你会当场查个究竟，还是先记下来，等它再出现？", "shortName": "拉曼"},
  {"personId": "maria-sibylla-merian", "sourceTitle": "1705 · 把昆虫与寄主植物画在同一版", "evidenceId": "e1", "interest": "观察与表达", "activity": "梅里安把菠萝和蝴蝶不同发育阶段画在同一版上。整理观察笔记时，你习惯逐项细写，还是把几次记录并排放着找联系？", "shortName": "梅里安"},
  {"personId": "ada-lovelace", "sourceTitle": "1843 · 用伯努利数展示分析机怎样操作", "evidenceId": "e1", "interest": "组织步骤", "activity": "洛夫莱斯在附注 G 中，把计算伯努利数的步骤列成表。遇到复杂任务，你习惯先列步骤，还是先动手试一遍？", "shortName": "洛夫莱斯"},
  {"personId": "yi-sun-sin", "sourceTitle": "1592至1598年 · 在战时持续保留日常观察", "evidenceId": "e1", "interest": "持续记录", "activity": "李舜臣在 1592 至 1598 年间几乎每天写日记，留下七卷《乱中日记》。忙起来时，你会每天记几笔，还是到周末再集中回顾？", "shortName": "李舜臣"},
  {"personId": "nelson-mandela", "sourceTitle": "1990 · 获释当天用演讲强调自己的服务角色", "evidenceId": "e1", "interest": "公开表达", "activity": "曼德拉站在开普敦市政厅的阳台上向民众演讲。面对陌生听众，你会主动开场，还是等别人先介绍话题？", "shortName": "曼德拉"},
  {"personId": "khama-iii", "sourceTitle": "1895 · 与另外两位首领一起到英国公开陈述", "evidenceId": "e1", "interest": "共同发言", "activity": "克加马三世与另两位首领前往英国，在哈利法克斯的会堂发言。和同伴一起发言，你喜欢分头讲各自的部分，还是接着对方的话补充？", "shortName": "克加马三世"},
  {"personId": "savitribai-phule", "sourceTitle": "19世纪中叶 · 办学同时向家长争取入学机会", "evidenceId": "e1", "interest": "协作与支持", "activity": "普莱和丈夫创办女校，还鼓励家长送女儿上学。朋友迟迟没动手，你会先听他讲顾虑，还是主动提出陪他试一次？", "shortName": "普莱"},
  {"personId": "marie-de-rabutin-chantal-marquise-de-sevigne", "sourceTitle": "1671 · 在女儿离开后用书信继续交谈", "evidenceId": "e1", "interest": "情绪体验", "activity": "塞维涅夫人在信中写下女儿离开后日常感受的变化。和亲近的人分别后，你在告别时感触最深，还是回到日常才觉出想念？", "shortName": "塞维涅夫人"},
] as const satisfies readonly (FlagshipPortrait & { shortName: string; sourceTitle: string })[];

export const dimensionGuide = {
  intro:{
    lead:"大五人格的五项分数各有一条 0–100 的刻度，分别描述一种性格倾向。费马报告把 0–30 标为偏低，31–69 标为中间，70–100 标为偏高。这些",
    bands:"分数区间",
    explanation:"方便你定位，不能用来评判性格好坏。即使两个人的尽责性得分相同，一个人可能擅长安排顺序，另一个人却更能坚持做完枯燥的事。要理解",
    facets:"总分背后的差别",
    closing:"，可以从一次活动筹备说起，看看自己通常怎样选方案、分配任务和应对突发变化。",
  },
  examples:{
    O:["怎样挑选活动方案？","偏高时，你可能想换个形式，试试从没办过的活动。偏低时，你可能先找出上次用过的方案，保留有效的做法。","如果预算和时间都充足，你会怎么选？"],
    C:["怎样推进筹备工作？","偏高时，你可能提前列好清单，逐项核对进度。偏低时，你可能只定几个关键日期，随情况调整每天的安排。","没人催进度时，你通常怎样安排下一步？"],
    E:["怎样参与第一次碰面？","偏高时，你可能主动介绍自己，和几位新伙伴聊起来。偏低时，你可能先听大家说，散会后再找一两个人细聊。","换成熟悉的伙伴，你发起交谈的频率会变吗？"],
    A:["意见相左时怎么协商？","偏高时，你可能先弄清各方顾虑，寻找大家都能接受的办法。偏低时，你可能直接指出争议，坚持把理由讲清楚。","上一次有分歧时，你开口说的第一句话是什么？"],
    N:["场地临时取消，你会怎样？","偏高时，你可能反复担心后续安排，找到替代场地后仍难放松。偏低时，你可能短暂紧张，方案敲定后就逐渐平静。","事情解决后，你通常还会惦记多久？"],
  },
  sample:["为什么清单齐全，动手却迟了？","把任务排好顺序和按时开始动手，涉及尽责性下不同的侧面。","回想最近一件拖着没做的事，你卡在哪一步？"],
} as const;

export const modelDiagram = {
  "lead": "费马大五人格测试采用五因素模型。",
  "title": "从五个维度到 90 道题，问卷怎么设计？",
  "traits": "5 个维度",
  "facets": "每个维度 6 个侧面",
  "items": "每个侧面 3 道题",
  "company": "喜欢和朋友结伴出游",
  "adventure": "不太想尝试激流漂流",
  "examples": "行为示例，每个侧面各举一例。",
  "caption": "5 个维度 × 6 个侧面 × 3 道题 = 90 道题",
  "next": "接着看大五人格测试结果"
};

export const measurementLeads = {
  2:"五因素人格测试用五条连续量尺描述平时的想法、感受和行为。读大五人格量表时，可以把开放性和尽责性放在一起看。一个人既喜欢尝试新方法，也可能习惯事先列好步骤。其余三项分别是外向性、宜人性和神经质，最后一项描述对压力和负面情绪的敏感程度。",
  3:"每个维度下有 6 个侧面。对照同一行的两种表现，想想自己平时更接近哪一端。琥珀色链接可跳到第 05 章的样张分析。",
  4:"研究者发现，人们对性格的描述常常成组出现。例如，喜欢结交朋友的人也可能更爱参加集体活动。五因素模型用五个维度概括这些相关的倾向，每个人在每条刻度上都有自己的位置。",
};
export const chapterMeta = [
  {"id": "how-it-works", "label": "为什么要做大五人格测试？", "title": "大五人格测试能告诉你什么？", "aliases": ["trio-results"], "variant": "resultShowcase"},
  {"id": "why-choose", "label": "为什么叫“大五”？", "title": "什么是大五人格测试？", "aliases": ["why-choose-title"], "variant": "structure"},
  {"id": "trio-exploration", "label": "分数越高越好吗？", "title": "大五人格各维度的分数代表什么？", "aliases": ["trio-matrix-heading"], "variant": "dimensionSpectrum"},
  {"id": "big5-model", "label": "五个维度和 30 个侧面有什么关系？", "title": "大五人格测试依据什么理论？", "aliases": ["big5-method"], "variant": "framework"},
  {"id": "trio-insight", "label": "维度总分和侧面分数不一致，怎么理解？", "title": "大五人格测试结果怎么看？", "aliases": ["trio-explorer-panel"], "variant": "comparisonCards"},
  {"id": "big5-stories", "label": "一次表现能代表性格吗？", "title": "从八段历史记录中，怎样理解大五人格？", "aliases": [], "variant": "showcaseGrid"},
  {"id": "big5-scoring", "label": "均分怎样换成百分位？", "title": "大五人格报告里的分数是怎么算出来的？", "aliases": ["trio-method", "trio-method-heading"], "variant": "scoring"},
  {"id": "big5-retest", "label": "隔几年再测，结果还会一样吗？", "title": "大五人格会随年龄变化吗？", "aliases": [], "variant": "stageComparison"},
  {"id": "big5-application", "label": "看完报告，下一步怎么做？", "title": "大五人格测试结果怎么用在工作和人际关系中？", "aliases": ["trio-scenario-heading", "trio-choice-heading"], "variant": "toolsCompare"},
  {"id": "big5-start", "label": "从作答到五维人格报告", "title": "大五人格测试怎么做？", "aliases": [], "variant": "steps"},
  {"id": "big5-standardization", "label": "测量证据与结果边界", "title": "在线大五人格测试准吗？怎么看信度、效度和分差", "aliases": [], "variant": "evidenceBoundary"},
  {"id": "big5-action", "label": "研究发现了什么？", "title": "尽责性能预测学业和工作表现吗？", "aliases": [], "variant": "actionPlan"},
  {"id": "faq", "label": "开测前还想知道什么？", "title": "大五人格测试常见问题", "aliases": ["trio-faq-heading"], "variant": "faq"},
] as const;

export const more = {
  3: [{"label": "查阅全部 30 个侧面的解释", "href": "/zh/personality/big-five/facets"}],
  4: [{"label": "查看费马大五计分方法", "href": "/zh/personality/big-five/methodology"}],
  5: [{"label": "为什么不同模型的侧面不能直接互换？", "href": "/zh/articles/big-five-30-facets-explained-with-model-caveats"}],
  8: [{"label": "什么时候值得重新做一次大五？", "href": "/zh/articles/when-to-retest-big-five-and-what-a-score-change-means"}],
  11: [{"label": "识别自评偏差", "href": "/zh/articles/big-five-self-report-bias-and-response-context"}, {"label": "信度与效度分别说明什么？", "href": "/zh/reliability-validity"}],
  12: [{"label": "把记录延续成 30 天观察计划", "href": "/zh/articles/big-five-30-day-observation-and-review-plan"}],
} as const;
export const toolLinks = ["", "/zh/articles/big-five-personality-test-vs-mbti", "/zh/articles/big-five-vs-disc-measurement-and-workplace-language", "/zh/articles/big-five-vs-enneagram-traits-and-motivation-stories", "/zh/articles/big-five-vs-riasec-personality-traits-and-career-interests"];
