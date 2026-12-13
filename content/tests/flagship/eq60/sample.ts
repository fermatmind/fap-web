import type { ProfilePair, SelfReportAxis, Three } from "../schema";

// Public EqSampleController example. Never read a visitor's attempt for this chart.
export const axes = [
  {
    code: "SA",
    name: "自我觉察",
    raw: 58,
    score: 109,
    reverse: 4,
    band: "较突出",
    prompt: "收到一句“再改改”，你心里先冒出什么？",
    contrast: "有人能分清失望和委屈，有人先注意到肩膀绷紧，过一会儿才说得出原因。",
    check: "试着说出一种感受，再说出你在意的事。",
  },
  {
    code: "ER",
    name: "情绪调节",
    raw: 47,
    score: 87,
    reverse: 6,
    band: "发展中",
    prompt: "刚写完一条气话，你会按发送吗？",
    contrast: "有人先保存草稿，等语气缓下来再回复。也有人发完消息才发现，真正的请求还没说。",
    check: "上次你停下来后，回复有什么变化？",
  },
  {
    code: "EM",
    name: "共情理解",
    raw: 54,
    score: 101,
    reverse: 3,
    band: "较稳定",
    prompt: "朋友说“随便吧”，你听到了什么？",
    contrast: "有人会追问对方是不是累了，也有人按字面理解，直接选好地点。两种猜测都要向本人确认。",
    check: "你给了对方纠正你猜测的机会吗？",
  },
  {
    code: "RM",
    name: "关系管理",
    raw: 48,
    score: 89,
    reverse: 3,
    band: "发展中",
    prompt: "两个人都想按自己的办法来，怎么办？",
    contrast: "有人会先确定各自不能让步的条件，再商量试行方案。也有人为了尽快结束争论，先答应再说。",
    check: "谈完以后，双方能说出同一个下一步吗？",
  },
] as const satisfies readonly SelfReportAxis[];
export const pairs = [
  {
    tab: "觉察与调节",
    axes: [0, 1],
    title: "知道自己急了，却没能慢下来",
    assumption: "能说出感受，就一定能控制语气吗？",
    explanation: "识别情绪和调整反应是两个环节。这份自评里，前者更突出。",
    example: "排队时发现自己赶时间，催促的话却已经说出口。",
    check: "下次察觉语速变快时，能先问还要等多久吗？",
  },
  {
    tab: "理解与回应",
    axes: [2, 3],
    title: "听懂了顾虑，仍然不好开口",
    assumption: "理解对方，就能把分歧谈妥吗？",
    explanation: "理解别人的顾虑之后，还要表达自己的需要，协商谁能做什么。",
    example: "知道室友备考很辛苦，自己却一直没提夜里需要安静。",
    check: "哪一句请求能让双方知道今晚该怎么做？",
  },
  {
    tab: "自己与他人",
    axes: [0, 2],
    title: "能说清自己，也要听对方确认",
    assumption: "觉察自己的感受，也能看准别人的心情吗？",
    explanation: "两项都来自本人作答。即使自评较高，也要用对方的回应来检验推测。",
    example: "庆祝时你觉得很兴奋，朋友却想早点回家休息。",
    check: "你会问“想再坐一会儿，还是今天就到这里”？",
  },
] as const satisfies Three<ProfilePair>;
export const bands = [
  { min: 55, label: "待探索" },
  { min: 85, label: "发展中" },
  { min: 93, label: "较稳定" },
  { min: 108, label: "较突出" },
  { min: 116, label: "很突出" },
];
export const first = {
  question: "我能精准捕捉并识别自己当下的情绪状态。",
  labels: ["非常不同意", "不同意", "中立", "同意", "非常同意"],
  consent: "我已知晓本测评仅用于心理素质自评与成长参考，不构成医疗诊断或治疗建议。",
};
