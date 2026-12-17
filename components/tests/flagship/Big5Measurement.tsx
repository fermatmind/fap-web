import {Science} from "../master/Science";
import {TraitLevels} from "../master/TraitLevels";
import { editions } from "@/content/tests/flagship/big5";
import type { Big5Locale } from "@/content/tests/flagship/big5/copy";

export function Big5Measurement({ locale = "zh" }: { locale?: Big5Locale }) {
  const { more, slots, modelDiagram: diagram } = editions[locale];
  const data = slots[4];
  const method = more[4][0];
  const groups = slots[3].groups;
  const facets = groups.find(group => group.title.startsWith("E "))!.rows;
  const [trait, , items] = data.levels;

  const hints=locale==="zh-TW" ? [
    "先看外向性。它概括你在人際互動和活動中有多活躍。只看總分，很難判斷你會不會報名泛舟。",
    "再看 E2 合群和 E5 刺激追求。你可以很喜歡揪朋友出門，到了河邊卻更想在岸上野餐。",
    "每個面向有 3 題。圖中是日常例子。除了和朋友出遊，換到不熟悉的場合，你也會主動參加團體活動嗎？"
  ] : locale==="en" ? [
    "Start with Extraversion. It describes how active and outgoing you tend to be. That broad score alone won’t tell you whether you’ll sign up for a rafting trip.",
    "Compare E2 and E5. You might be the first to invite friends along and still prefer a picnic on the riverbank to a ride through the rapids.",
    "Each facet has three items. These are everyday examples. Think beyond a trip with friends. How often do you join in when you barely know the group?"
  ] : undefined;
  const diagramLevels=(<TraitLevels hints={hints} caption={diagram.caption} levels={[
      [diagram.traits,groups.map(g=><span key={g.href} data-selected={g.title.startsWith("E ")}>{g.title}</span>)],
      [diagram.facets,facets.map(row=><span key={row.id} data-selected={["E2","E5"].includes(row.id)}>{row.label}</span>)],
      [diagram.items,facets.filter(row=>["E2","E5"].includes(row.id)).map(row=><div key={row.id}><b>{row.label}</b>{row.id==="E2"?diagram.company:diagram.adventure}</div>)]
    ]}/>);
  if(locale==="zh-TW")return <div data-measurement-hierarchy="">
    <Science intro={[data.structure,trait.text,
      <>你可以喜歡揪朋友出遊，卻不想參加泛舟。前者和<strong>合群</strong>有關，後者涉及<strong>刺激追求</strong>。如果只問「想不想跟大家一起泛舟」，就很難知道你為什麼拒絕。</>,
      <>費馬把每項特質分成六個面向。點選圖中的三個層次，看外向性如何表現在日常生活中，也可以<a href="#trio-exploration">對照全部 30 個面向</a>。</>,
      <a key="past" href="#why-choose">研究人員如何從性格詞彙找出五個因素？</a>
    ]} diagram={diagramLevels} comparison={[
      ["哪些面向能在公開資料中查到？",data.framework.text,
        "比較問卷時，先看各自怎麼定義面向。一份問卷常問你會不會主動表達意見，另一份多問你有多常參加聚會，算出的外向性分數就可能不同。",
        <a key="ipip" href={data.framework.source.href}>{data.framework.source.label}</a>],
      ["五項特質怎麼設計成 90 題？","每項特質有 18 題，每個面向用 3 題詢問不同情境，降低單一場合對作答的影響。全卷有 49 題正向題、41 題反向題，目的是減少一律選「同意」的傾向。請依每句話的原意作答。",data.implementation.text,
        <a key="method" href={method.href}>{method.label}</a>]
    ]} heading="同樣是五大人格，為什麼不同問卷的面向數量不同？" studies={[
      ["特質和具體面向之間還有其他層次嗎？","481 人","社區樣本，涵蓋 75 個面向量表","DeYoung 等人分析兩份問卷的面向分數，發現每項特質下都可以再分出兩組相關的傾向。例如，外向性可分為熱情和自信主張。有些人待人熱情，卻很少主動表達立場。",
        <a key="aspects" href="https://doi.org/10.1037/0022-3514.93.5.880">DeYoung 等人（2007）· 五項特質下的十個層面</a>],
      ["每項特質一定要分成六個面向嗎？","15 個","BFI-2 的面向總數","Soto 與 John 透過三項研究發展並驗證 BFI-2，每項特質選取三個面向。這種做法和六個面向的設計保留了不同的細節。想比較分數，先看兩份問卷各自問了哪些行為。",
        <a key="bfi" href="https://doi.org/10.1037/pspp0000096">Soto 與 John（2017）· BFI-2 的發展與驗證</a>]
    ]} note={[data.reference.title,<><a href="#trio-insight">公開範例</a>的百分等級以中國大陸 18 至 60 歲使用者的 26,000 份中文有效作答為參照。這批資料不能當作台灣常模。想判斷分數是否可靠，請看<a href="#big5-standardization">這份問卷的測量證據</a>。</>]}/>
  </div>;
  if(locale==="zh")return <div data-measurement-hierarchy="">
    <Science intro={[data.structure,trait.text,
      <>想和朋友结伴出游，却不愿意试漂流，两个回答可以同时成立。前者涉及<strong>群体参与</strong>，后者涉及<strong>刺激寻求</strong>。如果只问愿不愿意参加集体漂流，一次拒绝就可能有两种解释。</>,
      <>费马把每个维度分成六个侧面。点选图中各层，看外向性怎样一步步落到具体行为。也可以<a href="#trio-exploration">对照全部 30 个侧面</a>。</>,
      <a key="past" href="#why-choose">研究者怎样从性格词汇中找到五个因素？</a>
    ]} diagram={diagramLevels} comparison={[
      ["哪些划分可以在公开资料中查到？",data.framework.text,
        "比较两份问卷，先读它们对侧面的定义。如果一份问卷更重视主动表达，另一份问卷多问参加聚会的频率，外向性分数就可能有差别。",
        <a key="ipip" href={data.framework.source.href}>{data.framework.source.label}</a>],
      ["费马怎样把侧面写成 90 道题？",<>每个维度覆盖 18 道题。{items.text}</>,data.implementation.text,
        <a key="method" href={method.href}>{method.label}</a>]
    ]} heading="同样研究大五人格，为什么划分方法不同？" studies={[
      ["宽泛维度与具体侧面之间还有层次吗？","481 人","社区样本中的 75 个侧面量表","DeYoung 等对两份问卷的侧面分数做因素分析，在每个维度中都识别出两组相关的倾向。例如外向性可以进一步区分热情和主张表达，让我们看见总分之下的差异。",
        <a key="aspects" href="https://doi.org/10.1037/0022-3514.93.5.880">DeYoung 等（2007）· 五维之下的十个方面</a>],
      ["每个维度都要分成六个侧面吗？","15 个","BFI-2 的侧面总数","Soto 和 John 通过三项研究开发和检验 BFI-2，每个维度选取三个侧面。它和六侧面方案保留了不同程度的细节。比较具体表现时，要先核实两份问卷问到了哪些行为。",
        <a key="bfi" href="https://doi.org/10.1037/pspp0000096">Soto 与 John（2017）· BFI-2 的开发与验证</a>]
    ]} note={[data.reference.title,<><a href="#trio-insight">公开样张</a>里的百分位以费马 18–60 岁中文用户的有效作答为参照。这组用户不能代表全国人口。要判断分数是否可靠，还需看<a href="#big5-standardization">本题本的测量证据</a>。</>]}/>
  </div>;
  return <div data-measurement-hierarchy="">
    <Science intro={[data.structure,trait.text,
      <>You might love traveling with friends and happily skip whitewater rafting. One question about a group rafting trip would blur two tendencies, <strong>Gregariousness</strong> and <strong>Excitement Seeking</strong>.</>,
      <>FermatMind breaks each trait down into six facets. Select a level to trace Extraversion to specific behaviors or <a href="#trio-exploration">compare all 30 facets</a>.</>,
      <a key="past" href="#why-choose">How did researchers find five traits in a dictionary?</a>
    ]} diagram={diagramLevels} comparison={[
      ["Which parts come from published frameworks?",data.framework.text,
        "Check how each questionnaire defines its facets. One might emphasize speaking up while another asks more often about going to parties. You could get different Extraversion scores on the two tests.",
        <a key="ipip" href={data.framework.source.href}>{data.framework.source.label}</a>],
      ["How do five traits translate into 90 questions?",<>Each trait has 18 items. {items.text}</>,data.implementation.text,
        <a key="method" href={method.href}>{method.label}</a>]
    ]} heading="Why do Big Five tests use different numbers of facets?" studies={[
      ["Is there a level between traits and facets?","481 people","75 facet scales in a community sample","DeYoung and colleagues analyzed scores from two inventories and found two clusters of related tendencies within each broad trait. For example, Extraversion includes Enthusiasm and Assertiveness. Someone can be warm and engaging yet rarely speak up in a group.",
        <a key="aspects" href="https://doi.org/10.1037/0022-3514.93.5.880">DeYoung et al. (2007) · Ten aspects of the Big Five</a>],
      ["Does every trait need six facets?","15 facets","Across all five BFI-2 domains","Soto and John developed and tested the BFI-2 in three studies. They chose three facets per trait. A six-facet inventory draws finer distinctions in some areas. Before comparing scores, check which behaviors each questionnaire covers.",
        <a key="bfi" href="https://doi.org/10.1037/pspp0000096">Soto and John (2017) · BFI-2 development and validation</a>]
    ]} note={[data.reference.title,<>The <a href="#trio-insight">sample report</a> compares scores with global IPIP-NEO open data from adults aged 18–60. This group doesn’t represent any single country’s population. To assess the questionnaire itself, check the <a href="#big5-standardization">evidence for reliability and validity</a>.</>]}/>
  </div>;
}
