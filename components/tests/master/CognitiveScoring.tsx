import Link from "next/link";
import { Scoring } from "./Scoring";
import { RawScale } from "./RawScale";
import layout from "./scoring.module.css";
import sample from "@/components/cognitive/sample.json";

export function CognitiveScoring(){
  return <Scoring title="八道题的分数怎样换到 0–100 分？"
    intro="每项认知功能各有八道题。从“从不”到“几乎每次”，五档频率依次计 1 到 5 分。只加同一项功能的八个答案，得到的原始分最低是 8，最高是 40。"
    rules={[
      ["起点","八题都选 1，原始分 8 对应报告分 0。"],
      ["中点","八题平均选到第 3 档，原始分 24 对应报告分 50。"],
      ["换算公式","（原始分 − 8）÷ 32 × 100。原始分每增加 1，报告分增加 3.125。"],
    ]}
    explanation={<>
      <p>拿“有时”作参照，50 分说明你的平均回答落在这一档。它说的是你回顾近三个月时，觉得自己多常这样做。要知道这个分数在同龄人中排在哪里，还得有同一题本的常模。</p>
      <p>试着把滑块从 24 移到 25。站在答题者的角度，这可能只是把一道题从“有时”改成“经常”。看排名时，可以先核对<a href="#validity">一档之差</a>对顺序有多大影响。</p>
    </>}
    chart={<RawScale count={8} label="单项认知功能的原始分与报告分"/>}
    example="样张里的 Ni 为什么是 87.5 分？"
    steps={[
      ["还原一种可能的答法","假设四题选“经常”，四题选“几乎每次”。4 × 4 + 4 × 5 = 36。"],
      ["定位原始分","36 比起点 8 高出 28 分，距离满分 40 还有 4 分。"],
      ["换算并对照","把 28 除以 32，再乘 100。对照表中的 Te，两项相差 12.5 分，相当于原始总分相差 4 分。"],
    ]} calculation="28 ÷ 32 × 100 =" result="87.5">
    <ScoreTable caption="虚构样张的八项分数" columns={["功能","原始分","报告分"]}/>
    <p>在<Link prefetch={false} href="/zh/reports/samples/cognitive">完整报告样张</Link>中，Ni 和 Te 都高于 50。一个人既可能经常预想进度，也常常核对安排，两项各自计分。</p>
  </Scoring>;
}

function ScoreTable({caption,columns}:{caption:string;columns:[string,string,string]}){
  return (
    <table>
      <caption>{caption}</caption>
      <thead><tr><th scope="col">{columns[0]}</th><th scope="col">{columns[1]}</th><th scope="col">{columns[2]}</th></tr></thead>
      <tbody>{Object.entries(sample.profile.scores).map(([key,value])=>
        <tr key={key} data-example={key==="Ni"||undefined}><th scope="row">{key}</th>
          <td>{8+value/3.125}</td><td>{value}<span className={layout.track}><span style={{width:value+"%"}}/></span></td></tr>)}</tbody>
    </table>
  );
}

export function CognitiveScoringTw(){
  return <Scoring title="八題的原始分數怎麼換算成 0 到 100 分？"
    intro="每項認知功能各有八題，從「從不」到「幾乎每次」依序計 1 到 5 分。加總同一項功能的八題分數，最低是 8 分，最高是 40 分。"
    rules={[
      ["起點","八題都選 1，原始分數為 8，換算後是 0 分。"],
      ["中點","八題平均為 3，原始分數為 24，換算後是 50 分。"],
      ["換算公式","（原始分數 − 8）÷ 32 × 100。原始分數每增加 1 分，報告分數就增加 3.125 分。"],
    ]}
    explanation={<>
      <p>拿到 50 分，表示你回想過去三個月的經驗時，八題的平均回答落在「有時」。即使每一題都沒選「有時」，平均也可能剛好是 3。要知道自己在同齡人中的排名，還需要這份測驗的常模。</p>
      <p>試著把滑桿從 24 移到 25。這相當於把一題從「有時」改成「經常」。如果兩項功能的分數很接近，可以先看看<a href="#validity">相差一級</a>會不會改變排序。</p>
    </>}
    chart={<RawScale count={8} label="單項認知功能的原始分數與報告分數" instruction="橫軸是原始分數，縱軸是報告分數。拖曳滑桿試算，原始分數為"/>}
    example="範例中的 Ni 為什麼是 87.5 分？"
    steps={[
      ["試算一種答法","假設四題選「經常」，四題選「幾乎每次」，合計 4 × 4 + 4 × 5 = 36。"],
      ["找出原始分數的位置","36 分比起點 8 分多了 28 分，離滿分 40 分還差 4 分。"],
      ["換算後比較","把 28 除以 32，再乘以 100。Ni 比表中的 Te 高 12.5 分，換回原始分數，兩項相差 4 分。"],
    ]} calculation="28 ÷ 32 × 100 =" result="87.5">
    <ScoreTable caption="虛構範例中的八項分數" columns={["功能","原始分數","報告分數"]}/>
    <p>在<Link prefetch={false} href="/zh-TW/reports/samples/cognitive">完整報告範例</Link>中，Ni 和 Te 都高於 50 分。這個人可能經常預想專案的進度，也經常核對分工。兩項各自計分，可以同時偏高。</p>
  </Scoring>;
}

export function CognitiveScoringEn(){
  return <Scoring title="How do eight ratings become a score from 0 to 100?"
    intro="Each cognitive function has eight questions. The five answers range from Never (1) to Almost always (5). Adding your ratings for one function gives a raw score between 8 and 40."
    rules={[
      ["Minimum","Eight ratings of 1 add up to 8, which converts to 0."],
      ["Midpoint","An average rating of 3 gives a total of 24, which converts to 50."],
      ["Formula","(Raw score − 8) ÷ 32 × 100. Each extra raw point adds 3.125 points to your report score."],
    ]}
    explanation={<>
      <p>A score of 50 means that, looking back over the past three months, you chose “Sometimes” on average. Four ratings of 2 and four of 4 give you the same score. To compare yourself with people your age, you’d need norms for this version of the test.</p>
      <p>Move the slider from 24 to 25. That’s the effect of changing one answer from “Sometimes” to “Often.” When two functions score close together, check whether <a href="#validity">a single step</a> could change their order.</p>
    </>}
    chart={<RawScale count={8} label="Raw score and report score for one cognitive function" instruction="The horizontal axis shows the raw score and the vertical axis shows the report score. Move the slider to try a different raw score. Current total:"/>}
    example="Why does Ni score 87.5 in the sample report?"
    steps={[
      ["Add eight ratings","One possible set of answers is four ratings of “Often” and four of “Almost always.” That gives 4 × 4 + 4 × 5 = 36."],
      ["Find the distance from the minimum","A total of 36 is 28 points above the minimum of 8 and four short of the maximum of 40."],
      ["Convert and compare","Divide 28 by 32 and multiply by 100. Ni scores 12.5 points higher than Te in the table. That gap comes from just four raw points."],
    ]} calculation="28 ÷ 32 × 100 =" result="87.5">
    <ScoreTable caption="All eight scores from the fictional sample report" columns={["Function","Raw score","Report score"]}/>
    <p>In the <Link prefetch={false} href="/en/reports/samples/cognitive">full sample report</Link>, Ni and Te both score above 50. Someone might often anticipate how a project will unfold and regularly check who’s responsible for each task. Each function gets its own score.</p>
  </Scoring>;
}
