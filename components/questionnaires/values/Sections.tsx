import roles from "./roles.json";
import examples from "./examples.json";
import { axes, band, type Scores, compute, copy, sampleChoices, entry, type Language } from "./model";
export function Pair({
  lang,
  poles,
  codes,
  order,
  compare = false,
}: {
  lang: Language;
  poles: string[][];
  codes: (keyof typeof examples)[];
  order: number[];
  compare?: boolean;
}) {
  const scores = codes.map((c) => compute(examples[c].split(""))!);
  const t = copy(lang);
  const names = codes.map((c) => roles.find((r) => r.code === c)![lang][0]);
  const label = t("左端占比", "左端占比", "Left share");
  const rows = order.map((i) => {
    const { axis } = axes[i];
    const values = scores.map((s) => s[axis].percentage);
    return { axis, pole: poles[i][0], values };
  });
  if (!compare) {
    return (
      <Chart
        rows={[[label, ...names], ...rows.map(({ pole, values }) => [pole, ...values.map((v) => v.toFixed(1) + "%")])]}
      />
    );
  }
  return (
    <table className="vScorePair">
      <thead>
        <tr>
          <th scope="col">{label}</th>
          {names.map((name) => (
            <th scope="col" key={name}>
              {name}
            </th>
          ))}
          <th scope="col">{t("相差（百分点）", "相差（百分點）", "Gap (pp)")}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ axis, pole, values }) => (
          <tr key={axis} data-scale={axis}>
            <th scope="row">{pole}</th>
            {values.map((value, i) => (
              <td key={names[i]}>
                <div>
                  {value.toFixed(1)}%
                  <span aria-hidden="true">
                    <i style={{ width: value + "%" }} />
                  </span>
                </div>
              </td>
            ))}
            <td>{values[0] === values[1] ? t("相同", "相同", "Equal") : Math.abs(values[0] - values[1]).toFixed(1)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function Spectrum({ lang, poles }: { lang: Language; poles: string[][] }) {
  const t = copy(lang);
  return (
    <>
      <p>
        {t(
          "能看出一部分。8values 用四条轴概括你在这 70 道题中的取舍。想知道自己对某项政策的立场，得回看具体答案。仅凭四组百分比，无法确定你认同哪种政治意识形态。",
          "能看出一部分。8values 用四條軸呈現你在這 70 題中的取捨。想知道自己對某項政策的立場，得回頭看當時怎麼答。只憑四組百分比，無法判定你認同哪種政治意識形態。",
          "A political spectrum test shows where your answers fall on one or more scales. A political ideology test may also suggest a label. FermatMind’s 8values summarizes your answers on four axes. The scores alone can’t tell you which policies you support or why.",
        )}
      </p>
      <h3>
        {t(
          "平等端都是 44.2%，两人对社会福利的看法一样吗？",
          "平等端都是 44.2%，兩人對社會福利的看法一樣嗎？",
          "Both scored 44.2% on Equality. Do they agree on social programs?",
        )}
      </h3>
      <p>
        {t(
          "恰好相反。第 8 题提出取消社会福利项目，改由私人慈善承担。“未来试飞员”选了“非常同意”，“时间守门人”选了“非常不同意”。其他经济题的得分抵消了这道题的差距。",
          "剛好相反。第 8 題主張取消社會福利計畫，改由民間慈善機構接手。「未來試飛員」選了「非常同意」，「時間守門人」選了「非常不同意」。其他經濟題的分數抵銷了這一題的差距。",
          "They took opposite positions. Question 8 proposes replacing social programs with private charity. Test Pilot strongly agreed and Time Keeper strongly disagreed. Their answers to other economic questions canceled out that difference.",
        )}
      </p>
      <div className="vSpectrumSheet">
        <Pair compare lang={lang} poles={poles} codes={["8V-41", "8V-48"]} order={[0, 1, 2, 3]} />
        <div className="vConcept">
          {[
            [
              t("政治立场看哪一题？", "政治立場看哪一題？", "What’s my position?"),
              t(
                "看你对具体提议的回答。比如，反对取消社会福利，只能说明你不同意这项替代方案，不能据此推断你支持增加福利预算。",
                "看你對具體提案的回答。例如，反對取消社會福利，只能說明你不同意這個替代方案，無法推論你贊成增加福利預算。",
                "Check the proposal itself. Rejecting the idea of replacing social programs with charity leaves open whether you would increase the welfare budget.",
              ),
            ],
            [
              t("政治光谱怎么看？", "政治光譜怎麼看？", "Where do I stand politically?"),
              t(
                "沿同一条轴比较。两份答卷在经济轴上重合，进步端却相差 24.4 个百分点。经济上偏左还是偏右，不能替你回答社会议题。",
                "沿著同一條軸比較。兩份答卷在經濟軸上重疊，進步端卻相差 24.4 個百分點。經濟立場偏左或偏右，無法說明你對社會議題的看法。",
                "Compare one axis at a time. These two profiles coincide on the economic spectrum but differ by 24.4 percentage points on Progress.",
              ),
            ],
            [
              t("能判断我是自由派还是保守派吗？", "能判斷我是自由派還是保守派嗎？", "Am I liberal or conservative?"),
              t(
                "仅凭分数无法判断。政治意识形态涉及多项主张背后的原则。两个人都反对取消福利，可能一个重视公平，另一个担心慈善捐款不稳定。",
                "光看分數無法判斷。政治意識形態涉及多項主張背後的原則。兩個人都反對取消福利，可能一人重視公平，另一人擔心慈善捐款不穩定。",
                "The scores can’t settle that. An ideology connects positions through underlying principles. Two people might defend social programs out of concern for fairness or because donations can fluctuate.",
              ),
            ],
          ].map(([h, p]) => (
            <article key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
export function Chart({ rows }: { rows: string[][] }) {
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
export function Bands({ lang, poles, scores }: { lang: Language; poles: string[][]; scores: Scores }) {
  const t = copy(lang);
  const rows = axes
    .map(({ axis }, k) => {
      const { percentage, complement } = scores[axis];
      return { axis, name: poles[k][percentage >= complement ? 0 : 1], value: Math.max(percentage, complement) };
    })
    .sort((a, b) => b.value - a.value);
  const edges = [50, 60, 75, 90, 100];
  return (
    <>
      <p>
        {t(
          "先看每条轴占比较高的一端，再看它离 50% 有多远。比如全球 77.8%、国家 22.2%，全球端高出中点 27.8 个百分点。这个数字不代表赞成题数占比或人群排名。",
          "先看每條軸占比較高的一端，再看它離 50% 有多遠。例如全球 77.8%、國家 22.2%，全球端比中點高 27.8 個百分點。這個數字不代表贊成題數的比例或群體排名。",
          "Read the higher share on each axis and measure its distance from 50%. With Globe at 77.8% and Nation at 22.2%, Globe sits 27.8 percentage points above the midpoint. These scores measure neither agreement rates nor population rank.",
        )}
      </p>
      <figure className="vRuler">
        <figcaption>
          {t("世界漫游者 · 四轴倾向强度", "世界漫遊者 · 四軸傾向強度", "World Wanderer · Strength of each lean")}
        </figcaption>
        <div className="vRulerPlot">
          <div className="vGraduations" aria-hidden="true">
            {edges.map((n) => (
              <span key={n} style={{ left: (n - 50) * 2 + "%" }}>
                {n}%
              </span>
            ))}
          </div>
          {rows.map(({ axis, name, value }) => (
            <div className="vRulerRow" key={axis} data-scale={axis}>
              <span>{name}</span>
              <div className="vRulerLine" aria-hidden="true">
                <i style={{ width: (value - 50) * 2 + "%" }} />
              </div>
              <b>{value.toFixed(1)}%</b>
              <span>{band(lang, value)}</span>
            </div>
          ))}
        </div>
        <div className="vRangeKey">
          {edges.slice(1).map((end, i) => (
            <div key={end}>
              <b>
                {i ? ">" : ""}
                {edges[i]}–{end}%
              </b>
              {band(lang, end)}
            </div>
          ))}
        </div>
      </figure>
      <p>
        <a href="https://github.com/8values/8values.github.io/blob/3971ed8bc0c3dda18f9b001013327f382343b74f/results.html">
          {t("原版分界", "原版分界", "Original cutoffs")} ↗
        </a>{" "}
        · 10 / 25 / 40 / 60 / 75 / 90%{lang === "en" ? ". " : "。"}
        {t(
          "这里把左右对称的区间合并。60%、75%、90% 都归入更靠近中点的一档。这是读图提示，昵称另按距中点的百分点计算。",
          "這裡合併左右對稱的區間。60%、75%、90% 都歸入較靠近中點的一級。這是讀圖提示，暱稱另按離中點的百分點計算。",
          "These bands fold the two sides together. Exactly 60%, 75% and 90% stay in the band closer to the center. They guide reading only. Nicknames use a separate distance rule.",
        )}
      </p>
    </>
  );
}
function Trace({ position }: { position: number }) {
  const x = position * 5;
  const w = Math.min(100, x * 0.84, (500 - x) * 0.84);
  return (
    <svg viewBox="0 0 500 70" aria-hidden="true">
      <path d="M0 60H500" stroke="currentColor" opacity=".6" />
      <path d="M250 7V66" stroke="#eaf4ff" strokeDasharray="2 4" opacity=".55" />
      {Array.from({ length: 21 }, (_, i) => (
        <path key={i} d={`M${i * 25} 60v${i % 5 ? 3 : 7}`} stroke="currentColor" opacity=".6" />
      ))}
      {Array.from({ length: 26 }, (_, i) => {
        const k = i / 25,
          h = 8 + 49 * k,
          a = w * (1.4 - 0.88 * k);
        return (
          <path
            key={i}
            d={`M0 60 C${x - a} 60 ${x - a * 0.58} ${h} ${x} ${h} S${x + a} 60 500 60`}
            fill="none"
            stroke="currentColor"
            strokeWidth={i ? 0.9 : 2}
            opacity={i ? 0.28 + k * 0.54 : 1}
          />
        );
      })}
      <path d={`M${x} 8V60`} stroke="currentColor" strokeWidth="1.5" />
      <circle cx={x} cy="8" r="8" fill="currentColor" opacity=".25" />
      <circle cx={x} cy="8" r="4" fill="currentColor" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

function CompassPrint({ lang }: { lang: Language }) {
  const t = copy(lang);
  return (
    <div className="vMapPrint">
      <span>{t("个人自主", "個人自主", "Autonomy")}</span>
      <span>{t("公共供给", "公共供給", "Public provision")}</span>
      <svg viewBox="-180 -180 360 360" aria-hidden="true">
        {["#58dfd0", "#ffbd74", "#bcafff", "#ff94a5"].map((color, i) => (
          <g key={color} transform={`scale(${i % 2 ? 1 : -1} ${i < 2 ? -1 : 1})`} stroke={color} fill="none">
            <rect width="180" height="180" fill={color} fillOpacity=".08" strokeOpacity=".4" />
            {Array.from({ length: 24 }, (_, j) => (
              <path key={j} opacity=".36" d={`M0 ${8 + j * 7} Q${50 + j * 5} ${50 + j * 5} ${8 + j * 7} 0`} />
            ))}
          </g>
        ))}
        {Array.from({ length: 37 }, (_, i) => (
          <path
            key={i}
            d={`M${i * 10 - 180} -180v360M-180 ${i * 10 - 180}h360`}
            stroke="#e6f1ff"
            opacity={i === 18 ? 0.94 : i % 6 ? 0.08 : 0.32}
          />
        ))}
        <circle cx="10" cy="-20" r="17" fill="#ffce88" opacity=".28" />
        <path d="M10 -20L63 -78H150" fill="none" stroke="#ffce88" strokeWidth="1.5" />
        <circle cx="10" cy="-20" r="8" stroke="white" strokeWidth="3" fill="#ffbd74" />
        <text x="106" y="-89" fill="#ffe2b4" textAnchor="middle" fontSize="21">
          +2, +4
        </text>
      </svg>
      <span>{t("私人安排", "私人安排", "Private provision")}</span>
      <span>{t("共同体", "共同體", "Community")}</span>
    </div>
  );
}
export function Compare({ lang, poles }: { lang: Language; poles: string[][] }) {
  const t = copy(lang),
    path = entry(lang),
    scores = compute(sampleChoices())!;
  const pc = t("政治坐标", "政治座標", "Political Coordinates");
  return (
    <>
      <p className="vDecision">
        {t(
          "想分开看经济、外交、公民自由和社会传统四方面的倾向，",
          "想分別了解經濟、外交、公民自由與社會傳統四方面的傾向，",
          "To compare your views on economics, international cooperation, civil liberties and social change, ",
        )}
        <strong>{t("选 8values。", "選 8values。", "choose 8values.")}</strong>{" "}
        {t(
          "想用更少的题目，看自己在经济上偏左还是偏右、在公共事务中更重视个人自主还是共同安排，",
          "想用較少的題目，看自己在經濟上偏左或偏右、參與公共事務時更重視個人自主或共同安排，",
          "For a shorter quiz that plots economic left–right against personal autonomy and collective decisions, ",
        )}
        <strong>{t("选政治坐标。", "選政治座標。", "choose Political Coordinates.")}</strong>
      </p>
      <div className="vAtlas">
        <figure>
          <h3>
            8values <small>{t("70 题 · 四轴", "70 題 · 四軸", "70 questions · Four axes")}</small>
          </h3>
          <p>
            {t(
              "节日习俗该保留还是改变？看社会轴上进步与传统各占多少。",
              "節日習俗該保留還是改變？看社會軸上進步與傳統各占多少。",
              "Keep a holiday tradition or try something new? Compare Progress and Tradition on the societal axis.",
            )}
          </p>
          <div className="vTraces">
            {axes.map(({ axis }, i) => {
              const s = scores[axis];
              return (
                <div key={axis}>
                  <div>
                    <span>
                      {poles[i][0]} <b>{s.percentage.toFixed(1)}%</b>
                    </span>
                    <span>
                      <b>{s.complement.toFixed(1)}%</b> {poles[i][1]}
                    </span>
                  </div>
                  <Trace position={s.complement} />
                </div>
              );
            })}
          </div>
          <figcaption>
            {t(
              "样张中，全球一端占 77.8%，离 50% 中线最远。",
              "範例中，全球一端占 77.8%，離 50% 中線最遠。",
              "In this sample, Globe at 77.8% is furthest from the 50% midpoint.",
            )}
          </figcaption>
          <a href={path + "/take"}>{t("开始 8values 测试", "開始 8values 測驗", "Start 8values")}　→</a>
        </figure>
        <figure>
          <h3>
            {pc} <small>{t("36 题 · 双轴", "36 題 · 雙軸", "36 questions · Two axes")}</small>
          </h3>
          <p>
            {t(
              "假期由大家统一安排，还是自己选日期？看社会轴上个人自主与共同体的取舍。",
              "假期由大家統一安排，還是自己選日期？看社會軸上個人自主與共同體的取捨。",
              "Take the same day off or pick your own date? The social axis weighs autonomy against community.",
            )}
          </p>
          <CompassPrint lang={lang} />
          <figcaption>
            {t(
              "这份独立样张的落点从中心向右 2 分、向上 4 分。",
              "這份獨立範例的落點從中心往右 2 分、往上 4 分。",
              "In this separate sample, the point sits 2 units right and 4 up from the center.",
            )}
          </figcaption>
          <a href={path.replace("8-values-political", "political-coordinates")}>
            {t("做 36 题政治坐标测试", "做 36 題政治羅盤測驗", "Take the Political Compass Test")}　→
          </a>
        </figure>
      </div>
      <div className="vDecisionFoot">
        <p>
          {t(
            "两套都想做？先用 36 道情境题找落点，再用 70 道陈述题看自己在哪些议题上倾向更明显。两套测试的社会轴含义不同，分数不能直接换算。",
            "兩套都想做？先用 36 道情境題找出座標，再用 70 道陳述題了解各項取捨。兩套測驗的社會軸定義不同，分數無法直接換算。",
            "Taking both? Start with the 36 scenarios to locate your point. Then rate 70 statements to explore each issue. The social axes have different meanings, so the scores cannot be converted.",
          )}
        </p>
        <p>
          {t(
            "更想了解表达、思维和生活态度？试试",
            "更想了解表達、思考與生活態度？試試",
            "More interested in communication, thinking and lifestyle? Try the ",
          )}
          <a href={path.replace("8-values-political", "four-axes-test")}>
            {t("四轴自我画像测试", "四軸自我畫像測驗", "Four Axes Self-Portrait Test")}
          </a>
          {t("，只有一轴涉及公共政策。", "，只有一軸涉及公共政策。", ". Only one axis covers public policy.")}
        </p>
      </div>
      <h3 className="vReferenceTitle" id="compare-platforms" style={{ scrollMarginTop: 90 }}>
        {t(
          "8values、政治罗盘与 9Axes 等七种政治倾向测试有什么区别？",
          "8values、政治羅盤與 9Axes 等七種政治傾向測驗有何不同？",
          "8values vs. The Political Compass vs. 9Axes and Other Political Tests",
        )}
      </h3>
      <p>
        {t(
          "不同平台的政治测试，测量维度、计分方式和结果呈现各有差异。下表对比七种常见测试，帮你根据自己想了解的问题选择合适的工具。",
          "不同平台的政治測驗，評量面向、計分方式和結果呈現各有差異。下表比較七種常見測驗，幫你依照想了解的問題選擇合適的工具。",
          "Political tests vary across platforms in what they measure, how they score answers and how they present results. Compare seven popular tests below to find one that fits your question.",
        )}
      </p>
      <table className="vGuideMap">
        <thead>
          <tr>
            <th scope="col">{t("你想看什么", "你想看什麼", "Your goal")}</th>
            <th scope="col">{t("对应测试", "對應測驗", "Test")}</th>
            <th scope="col">{t("形式示意", "形式示意", "Illustration")}</th>
            <th scope="col">{t("怎么读结果", "如何解讀", "How to read it")}</th>
          </tr>
        </thead>
        <tbody>
          {[
            [
              "pairs",
              t("对照原版标签", "對照原版標籤", "Explore ideology matches"),
              t("8values 原版", "8values 原版", "Original 8values"),
              t(
                "原版将四组百分比与预设的意识形态比较，列出最接近的一项。费马版给出答卷昵称。",
                "原版將四組百分比與預設的意識形態比對，列出最接近的一項。費馬版提供作答暱稱。",
                "The original matches four percentage pairs to the closest preset ideology. FermatMind gives your answers a nickname.",
              ),
            ],
            [
              "point",
              t("看左右与自由、权威", "看左右與自由、權威", "Locate a quadrant"),
              "The Political Compass",
              t(
                "横轴看经济左右，纵轴上方是权威，下方是自由。费马政治坐标把个人自主放在上方。",
                "橫軸看經濟左右，縱軸上方是權威，下方是自由。費馬政治座標將個人自主放在上方。",
                "Read economic left–right horizontally. Authority is at the top and liberty at the bottom. FermatMind places autonomy at the top.",
              ),
            ],
            [
              "three",
              t("单看国家与全球取向", "單看國家與全球取向", "Isolate global priorities"),
              "IDRlabs Political Spectrum Test",
              t(
                "26 条陈述分别呈现经济、国家与全球取向、自由与权威三条轴。",
                "26 道陳述分別呈現經濟、國家與全球取向、自由與權威三條軸。",
                "The 26 statements cover economics, national versus global priorities, and liberty versus authority.",
              ),
            ],
            [
              "scales",
              t("比较成对的主张", "比較成對的主張", "Compare opposing views"),
              "PolitiScales",
              t(
                "逐组看两端各代表什么主张，再看自己的倾向。同名端点在不同测试中可能含义不同。",
                "逐組看兩端各代表什麼主張，再看自己的傾向。名稱相同的端點在不同測驗中可能有不同含義。",
                "Read the opposing positions in each pair first. A familiar label may have a different meaning on another test.",
              ),
            ],
            [
              "nine",
              t("细看更多议题", "細看更多議題", "Explore finer distinctions"),
              "9Axes",
              t(
                "把 8values 的四轴扩展为九轴。与 12Axes 对照时，先看各版本怎样划分议题。",
                "將 8values 的四軸延伸為九軸。與 12Axes 比較時，先看各版本如何劃分議題。",
                "Read the nine axes individually. When comparing with 12Axes, check which issues each version groups together.",
              ),
            ],
            [
              "sapply",
              t("看 Sapply 题组的落点", "看 Sapply 題組的落點", "Plot Sapply answers"),
              "SapplyValues",
              t(
                "用 Sapply 题目得出政治坐标。界面和 8values 相似，读图时要看坐标轴的定义。",
                "用 Sapply 題目得出政治座標。介面與 8values 相似，讀圖時要看座標軸的定義。",
                "An 8values-style interface presents Sapply questions. Read the result as a point on a political compass.",
              ),
            ],
            [
              "path",
              t("追溯自己的选择路径", "回顧自己的選擇路徑", "Trace a decision path"),
              "HyperValues",
              t(
                "沿分支逐步自评。和朋友比较时，可以找出从哪一步开始选择不同。",
                "沿分支逐步自評。與朋友比較時，可以找出從哪一步開始選擇不同。",
                "Follow the branches of your self-assessment. Compare paths with a friend to find the first choice where you differed.",
              ),
            ],
          ].map(([kind, goal, name, note]) => (
            <tr key={kind}>
              <th scope="row">{goal}</th>
              <td>{name}</td>
              <td>
                <FormatDiagram kind={kind} />
              </td>
              <td>{note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function FormatDiagram({ kind }: { kind: string }) {
  const map = kind === "point" || kind === "sapply";
  return (
    <svg
      viewBox="0 0 104 50"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      {map && (
        <g transform={kind === "sapply" ? "translate(22 0)" : "translate(0 0)"}>
          <rect x="30" y="3" width="44" height="44" fill="currentColor" fillOpacity=".07" strokeOpacity=".35" />
          <path d="M52 3V47M30 25H74" />
          <circle cx="63" cy="15" r="7" fill="currentColor" opacity=".16" />
          <circle cx="63" cy="15" r="3" fill="currentColor" />
        </g>
      )}
      {kind === "sapply" && <path d="M6 16H24M6 25H24M6 34H24M30 25H45L40 20M45 25L40 30" />}
      {kind === "pairs" &&
        [68, 33, 58, 47].map((x, i) => (
          <g key={x} transform={`translate(0 ${7 + i * 12})`} strokeWidth="5">
            <path d="M7 0H97" opacity=".2" />
            <path d={`M7 0H${x}`} />
          </g>
        ))}
      {kind === "three" &&
        [29, 77, 45].map((x, i) => (
          <g key={x} transform={`translate(0 ${9 + i * 16})`}>
            <path d="M7 0H97M52 -4V4" opacity=".45" />
            <circle cx={x} r="4" fill="currentColor" />
          </g>
        ))}
      {kind === "scales" &&
        [9, 25, 41].map((y, i) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M10 0H94" opacity=".35" />
            <circle cx="10" r="5" fill={i === 1 ? "none" : "currentColor"} />
            <circle cx="94" r="5" fill={i === 1 ? "currentColor" : "none"} />
          </g>
        ))}
      {kind === "nine" &&
        Array.from({ length: 9 }, (_, i) => (
          <g key={i} transform={`translate(${12 + 10 * i} 0)`}>
            <path d="M0 6V44" opacity=".35" />
            <circle cy={9 + ((i * 13) % 32)} r="3" fill="currentColor" />
          </g>
        ))}
      {kind === "path" && (
        <>
          <path d="M7 25H30V12H60V5H96M30 25V38H60V45H96M60 12V19H96M60 38V31H96" opacity=".35" />
          <path d="M7 25H30V12H60V19H96" strokeWidth="3" />
          <circle cx="96" cy="19" r="3" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
