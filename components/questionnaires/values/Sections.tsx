import { copy, entry, type Language } from "./model";
export function Spectrum({ lang }: { lang: Language }) {
  const t = copy(lang);
  return (
    <>
      <p>
        {t(
          "政治立场是你对具体议题的看法。政治光谱把这些看法按某个维度排列。政治意识形态则是一套彼此关联的主张，往往还涉及你为什么这样选择。",
          "政治立場是你對個別議題的看法。政治光譜依特定面向排列不同主張。政治意識形態則是一套彼此關聯的觀點，還牽涉你做選擇的理由。",
          "Your political views include positions on specific issues. A political spectrum arranges positions along a dimension. A political ideology connects views through broader principles and reasons.",
        )}
      </p>
      <div className="vGrid">
        <article>
          <h3>{t("经济上偏左还是偏右？", "經濟上偏左還是偏右？", "Economically left or right?")}</h3>
          <p>
            {t(
              "在这套题里，经济左侧偏向公共供给与再分配，右侧偏向市场配置。两个人都支持公共教育，也可能在税收问题上意见相反。",
              "在這套題目中，經濟左側較重視公共服務與重分配，右側較重視市場機制。兩個人都支持公共教育，對稅制卻可能有不同看法。",
              "The economic left here favors public provision and redistribution. The right favors market allocation. Two people can support public education but disagree over taxes.",
            )}
          </p>
        </article>
        <article>
          <h3>{t("能分出自由派和保守派吗？", "能分出自由派和保守派嗎？", "Liberal or conservative?")}</h3>
          <p>
            {t(
              "即使经济轴同为平等 60%，一人可能赞成跨国联合研究，另一人更愿意各自安排。把 8values 当作政治意识形态测试时，先看四轴组合，别拿一个数字给自己定性。",
              "即使經濟軸都是平等 60%，一人可能贊成跨國合作研究，另一人偏好各自規劃。想用政治意識形態測驗認識自己，可以先看四軸組合，單一分數無法判定政治身分。",
              "Two people at 60% Equality may disagree about international research. An ideology quiz might suggest a label. These four scores let you see where your views diverge without assigning a political identity.",
            )}
          </p>
        </article>
      </div>
    </>
  );
}
function Chart({ rows }: { rows: string[][] }) {
  const [head, ...rest] = rows;
  return (
    <table className="vChart">
      <thead>
        <tr>
          {head.map((h) => (
            <th scope="col" key={h}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rest.map(([label, ...cells]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {cells.map((c, i) => (
              <td key={i}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function Bands({ lang }: { lang: Language }) {
  const t = copy(lang);
  return (
    <>
      <p>
        {t(
          "先找同一行较高的一端。全球 77.8% 和国家 22.2% 表示同一组回答，圆点偏向全球。77.8% 不是赞成题数占比，也不是人群排名。",
          "先看同一列較高的一端。全球 77.8% 和國家 22.2% 來自同一組作答，圓點偏向全球。77.8% 不代表贊成的題數比例或在人群中的排名。",
          "Read the larger share in each pair. Globe at 77.8% and Nation at 22.2% describe the same answers. The marker points toward Globe. The percentage is neither a count of agreements nor a population rank.",
        )}
      </p>
      <Chart
        rows={[
          [
            t("较高端", "較高端", "Higher share"),
            t("怎么读", "如何解讀", "Distance from center"),
            t("世界漫游者示例", "世界漫遊者範例", "World Wanderer example"),
          ],
          [
            "50–60%",
            t("接近中点", "接近中點", "Near the midpoint"),
            t("平等 57.7%、进步 58.4%", "平等 57.7%、進步 58.4%", "Equality 57.7%, Progress 58.4%"),
          ],
          [" >60–75%", t("偏向一端", "偏向一端", "A lean"), t("公民自由 69.1%", "公民自由 69.1%", "Liberty 69.1%")],
          [">75–90%", t("偏向较明显", "傾向較明顯", "A clear lean"), t("全球 77.8%", "全球 77.8%", "Globe 77.8%")],
          [">90–100%", t("接近端点", "接近端點", "Near an endpoint"), "—"],
        ]}
      />
      <p>
        <a href="https://github.com/8values/8values.github.io/blob/3971ed8bc0c3dda18f9b001013327f382343b74f/results.html">
          {t("原版分界", "原版分界", "Original cutoffs")} ↗
        </a>{" "}
        · 10 / 25 / 40 / 60 / 75 / 90%。
        {t(
          "这里把左右对称的区间合并。60%、75%、90% 都归入更靠近中点的一档。这是读图提示，昵称另按距中点的百分点计算。",
          "這裡合併左右對稱的區間。60%、75%、90% 都歸入較靠近中點的一級。這是讀圖提示，暱稱另按離中點的百分點計算。",
          "These bands fold the two sides together. Exactly 60%, 75% and 90% stay in the band closer to the center. They guide reading only. Nicknames use a separate distance rule.",
        )}
      </p>
    </>
  );
}
export function Compare({ lang }: { lang: Language }) {
  const t = copy(lang),
    path = entry(lang);
  return (
    <>
      <Chart
        rows={[
          [
            t("区别", "差別", "Feature"),
            "8values",
            t("费马政治坐标", "費馬政治座標", "FermatMind Political Coordinates"),
          ],
          [t("题量", "題數", "Items"), "70", "36"],
          [
            t("题型", "題型", "Format"),
            t("评价一句陈述", "評估一句陳述", "Rate a statement"),
            t("比较两个方案", "比較兩個方案", "Compare two plans"),
          ],
          [
            t("选项", "選項", "Scale"),
            t("五档认同程度", "五級認同程度", "Five agreement levels"),
            t("五档倾向程度", "五級偏好程度", "Five preference levels"),
          ],
          [
            t("维度", "面向", "Axes"),
            t("经济、外交、公民、社会", "經濟、外交、公民、社會", "Economic, diplomatic, civil, social"),
            t("经济、社会", "經濟、社會", "Economic, social"),
          ],
          [
            t("社会轴", "社會軸", "Social axis"),
            t("进步与传统", "進步與傳統", "Progress vs tradition"),
            t("个人自主与共同体", "個人自主與共同體", "Autonomy vs community"),
          ],
          [
            t("计分", "計分", "Scoring"),
            t("加权求和，一题可跨轴", "加權加總，一題可跨軸", "Weighted across axes"),
            t("每题只计一轴", "每題只計一軸", "One axis per item"),
          ],
          [
            t("读图", "讀圖", "Chart"),
            t("四对互补百分比", "四組互補百分比", "Four percentage pairs"),
            t("两轴各 −36 至 +36，标出坐标", "兩軸各 −36 到 +36，標示座標", "One point on two scales from −36 to +36"),
          ],
          [t("昵称", "暱稱", "Profiles"), "58", t("32 种与双轴持平", "32 種與雙軸持平", "32 plus a dual midpoint")],
        ]}
      />
      <p>
        <a href={path + "/take"}>{t("开始 70 题", "開始 70 題", "Start 8values")} →</a>　
        <a href={path.replace("8-values-political", "political-coordinates")}>
          {t("做 36 题政治坐标测试", "做 36 題政治羅盤測驗", "Take the 36-question Political Compass Test")} →
        </a>
      </p>
      <p>
        <a href={path.replace("8-values-political", "four-axes-test")}>
          {t("四轴自我画像测试", "四軸自我畫像測驗", "Four Axes Self-Portrait Test")}
        </a>{" "}
        {t(
          "用 60 道原创题分别看表达、思维、生活态度与公共政策。只有最后一轴涉及公共政策，分数不能和 8values 换算。",
          "以 60 道原創題探討表達、思維、生活態度與公共政策。只有最後一軸涉及公共政策，分數無法與 8values 換算。",
          "uses 60 original items about expression, thinking, lifestyle and public policy. Only the last axis covers policy. The scores cannot be converted.",
        )}
      </p>
      <div className="vGrid">
        {[
          [
            "8values",
            "https://8values.github.io/",
            t(
              "原版提供四轴和最接近的意识形态标签。费马保留固定版本的权重，另提供逐题核对与昵称。",
              "原版提供四軸及最接近的意識形態標籤。費馬保留固定版本的權重，另提供逐題核對與暱稱。",
              "The original gives four axes and a closest ideology. Here you can review each contribution and explore a nickname.",
            ),
          ],
          [
            "9Axes",
            "https://9axes.github.io/",
            t(
              "从 8values 延伸到九轴。遇到 12Axes 等同名或近名项目，先核对具体版本及轴的定义。",
              "從 8values 延伸到九軸。遇到 12Axes 等名稱相近的測驗，先確認版本和各軸定義。",
              "This adaptation expands to nine axes. For similarly named projects such as 12Axes, check the edition and definitions first.",
            ),
          ],
          [
            "SapplyValues",
            "https://sapplyvalues.github.io/",
            t(
              "采用 Sapply 题目和 8values 风格的界面。界面相似，不代表题目和权重相同。",
              "採用 Sapply 題目及 8values 風格的介面。版面相似，題目與權重仍有差異。",
              "Pairs Sapply questions with an 8values-style interface. Similar presentation does not imply the same scoring.",
            ),
          ],
          [
            "HyperValues",
            "https://8values.cc/hypervalues/",
            t(
              "按分支选择并自评，适合想逐步描述观点的人。不要把路径当成这四条轴的百分比。",
              "依分支選擇並自評，適合想逐步描述看法的人。選擇路徑無法換算成本測驗的百分比。",
              "Uses branching choices and self-assessment. A path through those choices cannot be translated into these percentages.",
            ),
          ],
        ].map(([name, url, desc]) => (
          <article key={name}>
            <h3>
              <a href={url}>{name} ↗</a>
            </h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </>
  );
}
