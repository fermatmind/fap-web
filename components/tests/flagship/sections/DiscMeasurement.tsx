import {Science} from "../../master/Science";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import model from "../big5.module.css";
import { DiscCombinationMap } from "./DiscCombinationMap";
import s from "./disc-measurement.module.css";

const links = {
  zh: ["了解 DISC 的起源", "对照四个维度的日常表现", "哪些来自行为模型，哪些由费马设计？", "查看研究与适用范围", "看一道题怎样计分", "了解 6.25 分的界线", "对照三份 DISC 报告"],
  "zh-TW": ["認識 DISC 的起源", "對照四個向度的日常表現", "哪些來自行為模型，哪些由費馬設計？", "查看研究與適用範圍", "看一道題如何計分", "了解 6.25 分的界線", "比較三份 DISC 報告"],
  en: ["Where DISC began", "Compare the four dimensions in daily life", "What comes from DISC and what did FermatMind design?", "Explore the evidence and its limits", "See how an answer is scored", "Explore the 6.25-point window", "Compare three DISC reports"],
};

export function DiscMeasurement({ chapter, locale }: { chapter: DiscChapter; locale: DiscFlagshipContent["locale"] }) {
  const funnel = chapter.blocks.find(block => block.type === "funnel");
  const note = chapter.blocks.find(block => block.type === "note");
  if (!funnel || !note || funnel.sources.length !== 2) throw new Error("Incomplete DISC measurement chapter");
  const [example, insight, rule] = funnel.items;
  const [history, everyday, , framework, scoring, threshold, next] = links[locale];
  if(locale==="zh")return <Science intro={[example.title,example.text,
    <><strong>{insight.title}。</strong>{insight.text}</>,
    <>点选 D / C，再换成单项 D。观察 C 与最高分的距离怎样变化，再去<a href="#disc-directions">对照四个维度的日常表现</a>。</>,
    <a key="past" href="#questionnaire-purpose">{history}</a>
  ]} diagram={<div className={model.landing+" "+s.body}><DiscCombinationMap locale={locale}/></div>}
  comparison={[
    ["为什么要保留四项独立分数？","假如把 100 分分给四个维度，多分给推进处理一点，留给另外三项的分数就会变少。这样能看出优先顺序，却很难看出一个人是否经常做这四件事。",
      "费马每项用 11 道正向题和 4 道反向题，统一计分方向后分别换算到 0–100 分。多核对一次地址，并不会扣掉主动做决定的分数。",
      <a key="score" href="#questionnaire-method">{scoring}</a>],
    [rule.title,"先看最高分，再把与它相差不超过 6.25 分的维度一起列入。四项里至少选一项，按入选数量分，有 4 种单项、6 种双项、4 种三项和 1 种四项组合。",
      "D 先出现还是 C 先出现，都只算一种双项组合。6.25 分决定报告展示哪些解读，不能用来判断两项差异有没有统计显著性。",
      <a key="gap" href="#questionnaire-reading-scope">{threshold}</a>]
  ]} heading="换一份 DISC 问卷，还能照搬组合吗？" studies={[
    ["相同的字母，怎样划分风格？","12 种","Everything DiSC 的风格划分","Everything DiSC 用圆形模型描述四种风格及相邻风格间的过渡。费马按四项分差选取组合，所以图中的 D / C 不代表另一个版本报告中的同一位置。比较前先读各版定义。",
      <a key="wiley" href="https://www.everythingdisc.com/what-is-disc/">Everything DiSC · 圆形模型与风格</a>],
    ["把连续分数分组，会漏掉什么？","2 组","连续变量二分的方法研究","MacCallum 等讨论了把连续分数切成两组会造成的信息损失。用这个思路看费马报告，两项刚好落在界线两边，可能只差一点。研究没有检验费马的分组规则。",
      <a key="group" href="https://doi.org/10.1037/1082-989X.7.1.19">MacCallum 等（2002）· 分组与信息损失</a>]
  ]} note={[note.title,<>{note.text}可以<a href="#disc-examples">{next}</a>，再<a href="#disc-evidence">{framework}</a>。</>]}/>;
  if(locale==="zh-TW")return <Science intro={[example.title,example.text,
    <><strong>{insight.title}。</strong>{insight.text}</>,
    <>先選 D / C，再切換到單一的 D。看看 C 和最高分相差幾分，再<a href="#disc-directions">{everyday}</a>。</>,
    <a key="past" href="#questionnaire-purpose">{history}</a>
  ]} diagram={<div className={model.landing+" "+s.body}><DiscCombinationMap locale={locale}/></div>}
  comparison={[
    ["為什麼四個向度要分開計分？","假如四個向度只能分配 100 分，給推進處理多一點，其他三項能分到的就少了。這樣看得出你會優先做什麼，卻很難看出你是否經常做這四件事。",
      "費馬每個向度各有 11 題正向題和 4 題反向題。把計分方向調整一致後，各自換算成 0 到 100 分。多確認一次地址，並不會降低你主動做決定的分數。",
      <a key="score" href="#questionnaire-method">{scoring}</a>],
    [rule.title,"先找出最高分，再納入與最高分相差不超過 6.25 分的向度。四項中至少會選到一項。只選一項有 4 種可能，選兩項有 6 種，選三項有 4 種，四項全選只有 1 種。",
      "無論 D 或 C 排第一，D / C 都算同一組。6.25 分用來決定報告顯示哪些解讀，無法據此判斷分數差異是否達到統計顯著。",
      <a key="gap" href="#questionnaire-reading-scope">{threshold}</a>]
  ]} heading="換一份 DISC 問卷，還能沿用同一組字母嗎？" studies={[
    ["字母相同，風格怎麼分？","12 種","Everything DiSC 的風格分類","Everything DiSC 用圓形呈現四種風格，以及相鄰風格之間的過渡。費馬依四項分數的差距決定組合。看到 D / C 時，先確認兩份報告如何定義風格，才能知道能否對照。",
      <a key="wiley" href="https://www.everythingdisc.com/what-is-disc/">Everything DiSC 的圓形模型與風格</a>],
    ["把連續分數分組，會漏掉什麼？","2 組","將連續變項一分為二的方法研究","MacCallum 等人探討把連續分數分成高低兩組時會失去哪些資訊。以費馬報告為例，兩項分數可能只差一點，卻剛好落在界線兩側。這篇研究並未檢驗費馬的分組規則。",
      <a key="group" href="https://doi.org/10.1037/1082-989X.7.1.19">MacCallum 等人（2002）談分組與資訊損失</a>]
  ]} note={[note.title,<>{note.text}可以先<a href="#disc-examples">{next}</a>，再<a href="#disc-evidence">{framework}</a>。</>]}/>;
  return <Science intro={[example.title,example.text,
    <><strong>{insight.title}.</strong> {insight.text}</>,
    <>Select D / C, then D alone. Watch how far C falls below the highest score in each example. <a href="#disc-directions">{everyday}</a>.</>,
    <a key="past" href="#questionnaire-purpose">{history}</a>
  ]} diagram={<div className={model.landing+" "+s.body}><DiscCombinationMap locale={locale}/></div>}
  comparison={[
    ["Why keep four separate scores?","Imagine dividing 100 points among four behaviors. Every point you give to making decisions leaves less for the other three. That shows what you prioritize, but it’s hard to tell whether you do all four often.",
      "For each dimension, FermatMind scores 11 items directly and reverses the other four. It converts each total to a separate 0–100 score. Double-checking the address takes no points away from making a quick decision.",
      <a key="score" href="#questionnaire-method">{scoring}</a>],
    [rule.title,"The report includes the highest score and every dimension within 6.25 points of it. At least one dimension qualifies. That gives four possible singles, six pairs, four trios and one group of four.",
      "D and C count as one pair whichever scores higher. The 6.25-point window determines which behaviors the report discusses together. It doesn’t tell you whether a difference is statistically significant.",
      <a key="gap" href="#questionnaire-reading-scope">{threshold}</a>]
  ]} heading="Can you compare combinations across DISC tests?" studies={[
    ["Do the same letters describe the same style?","12 styles","How Everything DiSC groups styles","Everything DiSC places four styles and the blends between neighboring styles on a circle. FermatMind groups behaviors by their score gaps. Check how each questionnaire defines its styles before trying to place a D / C result on another test’s map.",
      <a key="wiley" href="https://www.everythingdisc.com/what-is-disc/">The Everything DiSC circle and styles</a>],
    ["What gets lost when you group scores?","2 groups","Research on splitting a continuous measure","MacCallum and colleagues examined how much information we lose when we split scores into high and low groups. In a DISC report, two nearly identical scores can fall on opposite sides of a cutoff. The study did not test FermatMind’s grouping rule.",
      <a key="group" href="https://doi.org/10.1037/1082-989X.7.1.19">MacCallum et al. (2002) on dichotomization</a>]
  ]} note={[note.title,<>{note.text} <a href="#disc-examples">{next}</a>, then <a href="#disc-evidence">explore the evidence and its limits</a>.</>]}/>;
}
