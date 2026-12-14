import { nicknameIndex as idx } from "@/lib/questionnaires/politicalCoordinates";
import bank from "@/lib/questionnaires/data/political-coordinates.json";
import profiles from "@/lib/questionnaires/data/coordinateProfiles.json";
const palettes = ["#105e67", "#234d71", "#433974", "#743c47", "#793e29", "#375543", "#214773", "#145552", "#344254"];
const paths = [
  "M-52 22Q-21 -46 0 0T52 -22M-52 45Q-21 -23 0 23T52 1",
  "M-52 53L31 -29M-35 36C-47 -19 7 -61 53 -53Q59 -2 17 20L-6 20L-14 32ZM-8 8L-8 -20M10 -6L30 -6",
  "M0 -58L20 -16L55 0L20 15L0 58L-20 15L-55 0L-20 -16ZM0 -58V58M-55 0H55",
  "M-12 53V-8H12V53ZM0 -8C-45 -8 -24 -40 4 -60Q-2 -43 19 -30Q34 -11 0 -8",
  "M-48 0H48M0 -47V47M-35 -35L35 35M-35 35L35 -35",
  "M-52 28L-22 11L0 23L48 -33M23 -33H48V-8M-51 49H51",
  "M-54 46H54M-44 34H44M-35 32V-14M0 32V-14M35 32V-14M-53 -21H53L0 -51Z",
  "M-52 22L0 -56L52 22L0 51ZM0 -56V51M-52 22L0 0L52 22",
  "M-50 26L-10 -26L8 -5L24 -20L53 26ZM-50 43H53",
  "M-45 40V-20H-18V40M-11 40V-43H14V40M22 40V0H48V40M-53 42H54",
  "M-47 -27L0 -51L47 -27V26L0 51L-47 26ZM0 51V0L47 -27M0 0L-47 -27M-23 -39L23 -14",
  "M0 -52V35M-42 24H42L0 -52M-17 -12L-43 23M-53 35Q0 60 53 35",
  "M-48 46V-14L-31 -44H31L48 -14V46ZM-48 -14H48M-16 46V10H13V46M-33 -14V-36M0 -14V-44M33 -14V-36",
  "M-51 0L-17 -34L17 0L-17 34ZM-16 0L18 -34L52 0L18 34Z",
  "M-50 42H50M-40 40V-40H10V40M10 -5H41V40M-24 -20H-7M-24 -2H-7M-24 15H-7",
  "M-53 34V-35M53 34V-35M-53 12H53M-53 -30Q0 37 53 -30M-32 -8V12M32 -8V12",
  "M-49 0L0 -45L49 0M-35 -10V45H36V-10M-10 45V11H12V45",
  "M-52 24L0 -44L52 24ZM-52 24H52M0 -44V50M-52 24L0 50L52 24",
  "M-50 38H50M-40 38V3Q0 -63 40 3V38M-18 38V5Q0 -19 18 5V38",
  "M0 -49L46 -22V24L0 49L-46 24V-22ZM0 0L46 -22M0 0V49M0 0L-46 -22M0 -49V0",
  "M-47 11H-28L-4 29L42 3Q55 0 52 16L-2 49L-47 34ZM0 5Q-39 -22 -21 -38Q-11 -48 0 -32Q11 -48 21 -38Q39 -22 0 5Z",
  "M-50 -4A50 50 0 0 1 42 -26L25 -29M42 -26L41 -45M50 4A50 50 0 0 1 -42 26L-25 29M-42 26V45",
  "M0 51V-9M0 29C-44 27 -44 -6 -44 -6Q0 -2 0 29M0 11Q4 -37 47 -39Q49 6 0 11M0 -9Q-32 -22 -18 -51Q8 -41 0 -9",
  "M0 -51L51 0L0 51L-51 0ZM-27 -25L25 27M-25 27L27 -25M0 -51V51M-51 0H51",
  "M-51 5L-19 -29L15 5L-19 39ZM-5 -19L10 -35L51 5L10 45L-5 30",
  "M0 -40Q46 -39 54 7Q40 -4 27 7Q14 -4 0 7Q-14 -4 -27 7Q-40 -4 -54 7Q-46 -39 0 -40V-52M0 7V35Q0 54 19 42",
  "M-48 32V-38L0 -24L48 -38V32L0 46ZM0 -24V46M-32 -13L-15 -8M15 -8L32 -13",
  "M0 -53L42 -37V0Q37 37 0 55Q-37 37 -42 0V-37ZM-22 0L-6 18L24 -17",
  "M-44 44V-43H38V44M-44 -43L12 -24V53L-44 44M-7 10H-6M-52 44H-44M38 44H52",
  "M-55 24H55M-40 24A40 40 0 0 1 40 24M0 -52V-29M-51 -28L-34 -12M51 -28L34 -12M-36 43H36",
  "M-50 -17L0 -43L50 -17M0 -43V43M-28 43H28M-50 -17L-31 15H-63L-50 -17M50 -17L31 15H63L50 -17",
  "M-43 42V-12Q0 -72 43 -12V42M-20 42V-5Q0 -35 20 -5V42M-54 42H54M0 -45V-58",
  "M-44 -13H44M-44 13H44",
];
export function coordinateGraphics(locale) {
  const local = (z, t, e) => (locale === "en" ? e : locale === "zh" ? z : t);
  const en = locale === "en",
    L = (a, b) => (en ? b : a);
  const { names, units: unitList, cases } = profiles[locale];
  function id(i) {
    return i < 0 ? "00" : "PC" + String(i + 1).padStart(2, "0");
  }
  function poster(c, a, b, hide = false, tall = false, demo = true) {
    let i = idx(a, b),
      k = i < 0 ? 32 : i,
      h = hide ? 8 : k >> 2,
      r = names[i],
      bg = palettes[h],
      g = c.getContext("2d"),
      gold = "#ffda92",
      paper = "#fff9e9",
      soft = "#c8dcdd",
      deep = "#081c29";
    c.width = 1080;
    c.height = tall ? 1920 : 1440;
    function line(x, y, u, v, col, w = 2) {
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(u, v);
      g.strokeStyle = col;
      g.lineWidth = w;
      g.stroke();
    }
    function rect(x, y, w, h, col, t = 0) {
      g.fillStyle = col;
      g.beginPath();
      g.roundRect(x, y, w, h, t);
      g.fill();
    }
    function dot(x, y, r, col) {
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fillStyle = col;
      g.fill();
    }
    function txt(t, x, y, s, col = paper, align = "left", max = 965, font = "Arial", weight = 600) {
      do {
        g.font =
          weight +
          " " +
          s +
          "px " +
          font +
          local(',"PingFang SC",sans-serif', ',"PingFang TC",sans-serif', ',"PingFang SC",sans-serif');
        s--;
      } while (g.measureText(t).width > max && s > 18);
      g.fillStyle = col;
      g.textAlign = align;
      g.fillText(t, x, y);
    }
    let z = g.createRadialGradient(842, 220, 20, 600, 340, 1300);
    z.addColorStop(0, bg);
    z.addColorStop(0.84, deep);
    z.addColorStop(1, "#091922");
    rect(0, 0, c.width, c.height, z);
    if (tall) {
      g.translate(2, 221);
      g.scale(0.91, 0.91);
    }
    g.save();
    g.translate(834, 296);
    for (let j = 0; j < 52; j++) {
      g.rotate(Math.PI / 52);
      g.beginPath();
      g.ellipse(0, 0, 221, 402, 0, 0, 7);
      g.strokeStyle = "#ffdf9519";
      g.lineWidth = 1.3;
      g.stroke();
    }
    g.restore();
    g.save();
    g.translate(834, 296);
    dot(0, 0, 191, "#071c2a85");
    function circle(n, w, col) {
      g.beginPath();
      g.arc(0, 0, n, 0, 7);
      g.strokeStyle = col;
      g.lineWidth = w;
      g.stroke();
    }
    for (let n of [108, 116, 149, 173, 178, 192]) circle(n, n === 178 ? 3 : 1.5, gold);
    for (let j = 0; j < 120; j++) {
      g.rotate(Math.PI / 60);
      line(0, 154, 0, j % 5 ? 160 : 170, gold, 2);
    }
    g.save();
    for (let j = 0; j < 16; j++) {
      g.rotate(Math.PI / 8);
      g.beginPath();
      g.moveTo(-14, 115);
      g.lineTo(0, j % 2 ? 132 : 146);
      g.lineTo(14, 115);
      g.strokeStyle = gold;
      g.stroke();
      dot(0, 138, 2.5, gold);
    }
    g.restore();
    g.scale(1.5, 1.5);
    g.strokeStyle = gold;
    g.lineWidth = 4;
    g.lineJoin = "round";
    g.lineCap = "round";
    g.stroke(new Path2D(paths[hide ? 7 : k]));
    g.restore();
    txt("FermatMind", 58, 82, 44);
    txt(local("费马测试", "費馬測試", "POLITICAL COORDINATES"), 353, 81, 26, soft, "left", 330);
    line(58, 124, 580, 124, "#ffdf9580");
    txt(
      hide
        ? local("政治坐标测试     /     36 题", "政治座標測試     /     36 題", "POLITICAL COORDINATES   /   36")
        : local("我的政治坐标     /     ", "我的政治座標     /     ", "MY COORDINATES   /   ") +
            (i < 0 ? "0 / 0" : id(i)),
      58,
      202,
      32,
      gold,
    );
    let name = hide
      ? local("你会怎么选？", "你會怎麼選？", "Your call")
      : i < 0
        ? local("双轴持平", "雙軸持平", "Both Axes Tied")
        : r[0];
    let alt = hide
      ? local("只发问题，不晒答案", "只發問題，不公開答案", "One question, no scores")
      : i < 0
        ? local("两条轴均为零", "兩條軸均為零", "Both axes tied")
        : local(
            "仅概括本次选择，不代表政治身份",
            "僅概括本次選擇，不代表政治身分",
            "Your answers, not a political identity",
          );
    let j = name.lastIndexOf(" ", Math.ceil(name.length * 0.65));
    if (en && name.length > 15 && j > 0) {
      txt(name.slice(0, j), 55, 281, 65, paper, "left", 560, "Georgia");
      txt(name.slice(j + 1), 55, 349, 65, paper, "left", 560, "Georgia");
    } else txt(name, 53, 325, 103, paper, "left", 541, '"Songti SC",Georgia', 800);
    txt(alt, 60, 397, 39, soft, "left", 580, "Georgia", 500);
    let quote = hide
      ? local(
          "社区花园需要维护，你会怎么安排？",
          "社區花園需要維護，你會怎麼安排？",
          "Who should look after a shared garden?",
        )
      : i < 0
        ? local("两条轴都打平了，你呢？", "兩條軸都打平了，你呢？", "Both axes tied. How about yours?")
        : r[2];
    rect(56, 507, 968, 118, "#ffffff10", 20);
    rect(56, 535, 6, 60, gold, 3);
    txt(quote, 98, 581, 45, paper, "left", 891, "Arial", 600);
    if (hide) {
      let ls = L(
        [
          local("轮到谁，谁负责", "輪到誰，誰負責", "轮到谁，谁负责"),
          local("有空的人自愿报名", "有空的人自願報名", "有空的人自愿报名"),
          local("两种方式都能接受", "兩種方式都能接受", "两种方式都能接受"),
        ],
        ["Take turns on a roster", "Ask for volunteers", "Either works for me"],
      );
      ls.forEach((s, j) => {
        rect(60, 695 + 131 * j, 960, 106, "#ffffff10", 15);
        txt("ABC"[j], 99, 764 + 131 * j, 46, gold);
        txt(s, 180, 761 + 131 * j, 41, paper, "left", 802);
      });
      txt(
        local(
          "做完 36 题，再看看我们离得有多近。",
          "做完 36 題，再看看我們離得有多近。",
          "Take the quiz. How close are we?",
        ),
        60,
        1170,
        42,
      );
    } else {
      let cx = 312,
        cy = 916;
      txt(local("个人自主", "個人自主", "Personal choice"), cx, 677, 31, soft, "center");
      ["#aae0d2", "#ffdfab", "#c6c5e8", "#f3afa0"].forEach((col, j) =>
        rect(96 + (j % 2) * 216, 700 + Math.floor(j / 2) * 216, 216, 216, col),
      );
      for (let j = 1; j < 18; j++) {
        let n = j * 24;
        line(96 + n, 700, 96 + n, 1132, j == 9 ? deep : "#08253530", j == 9 ? 4 : 2);
        line(96, 700 + n, 528, 700 + n, j == 9 ? deep : "#08253530", j == 9 ? 4 : 2);
      }
      let px = cx + 6 * a,
        py = cy - 6 * b;
      dot(px, py, 31, "#02142450");
      dot(px, py, 23, "white");
      dot(px, py, 18, deep);
      dot(px, py, 9, gold);
      txt(local("共同体", "共同體", "Community"), cx, 1190, 31, soft, "center");
      for (let n = 0; n < 2; n++) {
        let u = n ? b : a,
          top = 725 + n * 239;
        txt(
          n ? local("社会轴", "社會軸", "Social") : local("经济轴", "經濟軸", "Economic"),
          603,
          top + 24,
          36,
          paper,
        );
        txt((u > 0 ? "+" : "") + u, 996, top + 26, 73, gold, "right", 170, "Georgia");
        rect(605, top + 77, 385, 13, "#ffffff40", 7);
        rect(796, top + 62, 3, 43, paper);
        dot(797.5 + (u * 385) / 72, top + 83, 15, deep);
        dot(797.5 + (u * 385) / 72, top + 83, 10, gold);
        txt(
          n ? local("共同体", "共同體", "Community") : local("公共供给", "公共供給", "Public"),
          602,
          top + 145,
          30,
          soft,
        );
        txt(
          n ? local("个人自主", "個人自主", "Choice") : L("私人安排", "Private"),
          995,
          top + 145,
          30,
          soft,
          "right",
        );
      }
    }
    line(60, 1242, 1020, 1242, "#ffffff44");
    txt(local("你的点会落在哪里？", "你的點會落在哪裡？", "Where would you land?"), 60, 1317, 43, gold);
    txt("fermatmind.com", 60, 1388, 33, soft);
    txt(
      hide
        ? local("问题邀请", "問題邀請", "Invitation")
        : demo
          ? local("模拟结果 · 仅供娱乐", "模擬結果 · 僅供娛樂", "Sample · For fun")
          : local("本次作答 · 仅供娱乐", "本次作答 · 僅供娛樂", "Quiz snapshot · For fun"),
      1020,
      1387,
      29,
      soft,
      "right",
    );
  }
  function enhance(root) {
    const $ = (key) => root.querySelector("#" + key);
    const T = names;
    const Q = bank.questions.map((q) => [
      q.options[0].score > 0 ? "+" : "-",
      q.prompt[locale],
      ...q.plans.map((p) => p[locale]),
    ]);
    const choices = () => bank.questions[0].options.map((o) => o.label[locale]);
    poster($("invite"), 2, 4, true);
    const example = $("example");
    poster(example, 2, 4);
    $("heroPoster").getContext("2d").drawImage(example, 0, 0);
    function opts(i) {
      let r = Q[i],
        j = 1;
      return (
        "<h3>" +
        r[j] +
        "</h3><div class=answers><div><b>A</b>" +
        r[j + 1] +
        "</div><div><b>B</b>" +
        r[j + 2] +
        "</div></div>"
      );
    }
    const fmt = (v) => (v > 0 ? "+" + v : String(v));
    function badge(i) {
      return (
        '<svg class="stamp" viewBox="-100 -100 200 200" fill="none" stroke="#ffda97" aria-hidden="true"><circle r="96" stroke-width="2"/><circle r="87" stroke-width="7" stroke-dasharray="2 7.11"/><circle r="76"/><path d="' +
        paths[i] +
        '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      );
    }
    function fieldPlot(a, b, mini = false) {
      let x = 180 + a * 3.5,
        y = 180 - b * 3.5;
      let z =
        local(
          '<svg viewBox="0 0 360 360" role="img" aria-label="经济轴 ',
          '<svg viewBox="0 0 360 360" role="img" aria-label="經濟軸 ',
          '<svg viewBox="0 0 360 360" role="img" aria-label="Economic axis ',
        ) +
        fmt(a) +
        local("，社会轴 ", "，社會軸 ", ", social axis ") +
        fmt(b) +
        local(
          '。每格 4 分。" font-family="system-ui,sans-serif" text-anchor="middle" fill="#fffced">',
          '。每格 4 分。" font-family="system-ui,sans-serif" text-anchor="middle" fill="#fffced">',
          '. Four points per square." font-family="system-ui,sans-serif" text-anchor="middle" fill="#fffced">',
        );
      for (let j = 0; j < 4; j++)
        z +=
          '<rect x="' +
          (54 + 126 * (j % 2)) +
          '" y="' +
          (54 + 126 * (j >> 1)) +
          '" width="126" height="126" fill="' +
          ["#afe2d7", "#ffdfae", "#d1cdef", "#f7b9ac"][j] +
          '"/>';
      for (let j = 1; j < 18; j++) {
        let c = 54 + j * 14;
        z +=
          '<path d="M54 ' +
          c +
          "h252M" +
          c +
          ' 54v252" fill="none" stroke="#173e37" opacity="' +
          (j === 9 ? 0.93 : j % 3 ? 0.16 : 0.35) +
          '" stroke-width="' +
          (j === 9 ? 2 : j % 3 ? 0.8 : 1.1) +
          '"/>';
      }
      if (!mini)
        for (let i of [-36, -24, -12, 0, 12, 24, 36]) {
          let c = 180 + 3.5 * i;
          z +=
            '<g fill="#dcece6" font-size="13" font-weight="550"><text x="' +
            c +
            '" y="324">' +
            fmt(i) +
            '</text><text x="35" y="' +
            (365 - c) +
            '">' +
            fmt(i) +
            "</text></g>";
        }
      z +=
        '<g font-size="' +
        (mini ? 22 : 17) +
        local(
          '" font-weight="600"><text x="180" y="32">个人自主</text><text x="180" y="350">共同体</text><text transform="translate(',
          '" font-weight="600"><text x="180" y="32">個人自主</text><text x="180" y="350">共同體</text><text transform="translate(',
          '" font-weight="600"><text x="180" y="32">Autonomy</text><text x="180" y="350">Community</text><text transform="translate(',
        ) +
        (mini ? 30 : 12) +
        local(
          ' 180) rotate(-90)">公共供给</text><text transform="translate(341 180) rotate(90)">私人安排</text></g>',
          ' 180) rotate(-90)">公共供給</text><text transform="translate(341 180) rotate(90)">私人安排</text></g>',
          ' 180) rotate(-90)">Public provision</text><text transform="translate(341 180) rotate(90)">Private provision</text></g>',
        );
      if (!mini)
        z +=
          '<path d="M54 ' +
          y +
          "H" +
          x +
          'V306" fill="none" stroke="#14352e" stroke-width="1.6" stroke-dasharray="4 4"/>';
      return (
        z +
        '<g transform="translate(' +
        x +
        " " +
        y +
        ')"><circle r="15" fill="#061f2844"/><circle r="10.6" fill="#12382e" stroke="white" stroke-width="2.6"/><circle r="4.8" fill="#ffda86"/></g></svg>'
      );
    }
    function experiment(v) {
      let point = bank.questions[2].options[v].score;
      $("experiment").innerHTML =
        opts(2) +
        '<div class="stepbar">' +
        choices()
          .map(
            (s, i) =>
              '<button aria-pressed="' +
              (i === v) +
              '" data-score="' +
              i +
              '"><b>' +
              fmt(bank.questions[2].options[i].score) +
              "</b><span>" +
              s +
              "</span></button>",
          )
          .join("") +
        local(
          '</div><div class="sumline" aria-live="polite"><div><small>经济轴</small><b>',
          '</div><div class="sumline" aria-live="polite"><div><small>經濟軸</small><b>',
          '</div><div class="sumline" aria-live="polite"><div><small>Economic axis</small><b>',
        ) +
        fmt(point) +
        local(
          "</b></div><div><small>社会轴</small><b>+3</b></div><div><small>示例昵称</small><b>",
          "</b></div><div><small>社會軸</small><b>+3</b></div><div><small>範例暱稱</small><b>",
          "</b></div><div><small>Social axis</small><b>+3</b></div><div><small>Sample profile</small><b>",
        ) +
        T[idx(point, 3)][0] +
        "</b></div></div>";
    }
    function nickname(i, go = false) {
      let [a, b] = [
          [0, 1],
          [1, 1],
          [1, 0],
          [1, -1],
          [0, -1],
          [-1, -1],
          [-1, 0],
          [-1, 1],
        ][i >> 2],
        m = [2, 6, 12, 22][i % 4],
        r = T[i];
      drawAtlas(i, a * m, b * m, r);
      $("reader").innerHTML = caseText(i, a * m, b * m, false);
      Array.from($("gallery").children).forEach((el, n) => el.setAttribute("aria-pressed", n === i));
      Array.from($("gallery").children).forEach((el, n) => el.classList.toggle("on", n === i));
      if (go) $("atlas").scrollIntoView({ block: "start" });
    }
    $("gallery").innerHTML = T.map(
      (r, i) => '<button data-name="' + i + '" data-jump="top">' + badge(i) + r[0] + "</button>",
    ).join("");
    function caseText(i, a, b, real) {
      let [nums, h, body, ask] = cases[i],
        m = Math.max(Math.abs(a), Math.abs(b)),
        k = i >> 2,
        l = i % 4;
      let where = [
          local("向上", "向上", "Up"),
          local("右上", "右上", "Upper right"),
          local("向右", "向右", "Right"),
          local("右下", "右下", "Lower right"),
          local("向下", "向下", "Down"),
          local("左下", "左下", "Lower left"),
          local("向左", "向左", "Left"),
          local("左上", "左上", "Upper left"),
        ][k],
        bands = ["1–3", "4–8", "9–16", "17–36"],
        other = i + (l === 3 ? -1 : 1);
      let reason =
        k % 2
          ? local(
              "两项都不为零，较大的绝对值不到另一项的两倍，按",
              "兩項都不為零，較大的絕對值不到另一項的兩倍，按",
              "Both scores are nonzero and the larger magnitude is less than twice the smaller one. Direction — ",
            ) +
            where +
            local("象限归类。", "象限歸類。", ".")
          : (k % 4 === 0 ? local("社会", "社會", "Social") : local("经济", "經濟", "Economic")) +
            local(
              "轴的绝对值至少是另一轴的两倍，按",
              "軸的絕對值至少是另一軸的兩倍，按",
              " score magnitude is at least double the other. Direction — ",
            ) +
            where +
            local("的方向归类。", "的方向歸類。", ".");
      let explain =
        "(" +
        fmt(a) +
        ", " +
        fmt(b) +
        local(")　", ")　", ") ") +
        reason +
        local("两项绝对值中较大的是 ", "兩項絕對值中較大的是 ", " The larger magnitude is ") +
        m +
        local("，落在 ", "，落在 ", ", in the range ") +
        bands[l] +
        local(" 分。", " 分。", " points.");
      let look = nums
        .map((n) => {
          let q = Q[n - 1],
            mark = "";
          return (
            local("<div><small>第 ", "<div><small>第 ", "<div><small>Q ") +
            n +
            local(" 题 · ", " 題 · ", " · ") +
            (n % 2 ? local("经济", "經濟", "Economic") : local("社会", "社會", "Social")) +
            local("轴</small><p><strong>", "軸</small><p><strong>", " axis</small><p><strong>") +
            q[1] +
            local("</strong></p><p>A　", "</strong></p><p>A　", "</strong></p><p>A ") +
            q[2] +
            local("<br>B　", "<br>B　", "<br>B ") +
            q[3] +
            "</p>" +
            mark +
            "</div>"
          );
        })
        .join("");
      return (
        '<div class="case"><small>' +
        (real
          ? local("你的坐标与原题", "你的座標與原題", "Your point and answers")
          : local("示例坐标 · 不计入答卷", "範例座標 · 不計入答卷", "Example only · Your answers are unchanged")) +
        "</small><p>" +
        explain +
        '</p><div class="mini"><h3>' +
        h +
        "</h3><p>" +
        body +
        '</p><div class="two">' +
        look +
        local("</div><b>想一想　", "</div><b>想一想　", "</div><b>Consider this — ") +
        ask +
        local(
          '</b><p class="sub">这两题用来对照，昵称由全部 36 题的总分决定。</p></div><div class="mini">沿同一方向，较大绝对值在 ',
          '</b><p class="sub">這兩題用來對照，暱稱由全部 36 題的總分決定。</p></div><div class="mini">沿同一方向，較大絕對值在 ',
          '</b><p class="sub">These questions illustrate the trade-off. All 36 answers determine the profile.</p></div><div class="mini">In this direction, a larger magnitude of ',
        ) +
        bands[other % 4] +
        local(" 分时，昵称为", " 分時，暱稱為", " points gives the profile ") +
        (real ? T[other][0] : '<button data-name="' + other + '" data-jump="top">' + T[other][0] + "</button>") +
        local("。</div></div>", "。</div></div>", ".</div></div>")
      );
    }

    const refScores = Array.from({ length: 36 }, (_, j) =>
      j === 34 ? 0 : [1, 3, 7, 9, 13, 19, 21, 33, 2, 10, 12, 14, 20, 24, 28, 34].includes(j + 1) ? -2 : 2,
    );
    const demoAnswers = refScores.map((z, i) => 2 - z * (Q[i][0] === "+" ? 1 : -1));
    function switchLab(k, labels, draw) {
      let e = $(k);
      e.innerHTML =
        '<div class="choices">' +
        labels.map((l) => "<button>" + l + "</button>").join("") +
        '</div><div class="labbody" aria-live="polite"></div>';
      let buttons = e.querySelectorAll("button");
      buttons.forEach(
        (b, i) =>
          (b.onclick = () => {
            buttons.forEach((t) => t.setAttribute("aria-pressed", t === b));
            e.lastElementChild.innerHTML = draw(i);
            if (e.querySelector(".track"))
              Array.from(e.querySelectorAll(".track"))
                .pop()
                .insertAdjacentHTML(
                  "afterend",
                  '<div class="pct"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>',
                );
          }),
      );
      buttons[0].click();
    }
    const points = [
      [2, 4, local("样张", "範例", "Sample")],
      [-12, 12, local("左上", "左上", "Upper left")],
      [12, 12, local("右上", "右上", "Upper right")],
      [-12, -12, local("左下", "左下", "Lower left")],
      [12, -12, local("右下", "右下", "Lower right")],
      [0, 0, local("中心", "中心", "Center")],
    ];
    $("regions").innerHTML = points
      .map(([a, b, l]) => '<button data-x="' + a + '" data-y="' + b + '">' + l + "</button>")
      .join("");
    function locatePoint(a, b) {
      $("slideX").value = a;
      $("slideY").value = b;
      movePoint();
    }
    function movePoint() {
      let a = +$("slideX").value,
        b = +$("slideY").value,
        i = idx(a, b);
      $("graph").innerHTML = fieldPlot(a, b);
      $("xread").textContent = fmt(a);
      $("yread").textContent = fmt(b);
      $("regions")
        .querySelectorAll("button")
        .forEach((el, n) => el.classList.toggle("on", points[n][0] === a && points[n][1] === b));
      let t =
        a && b
          ? points[1 + (a > 0 ? 1 : 0) + (b < 0 ? 2 : 0)][2] + local("象限", "象限", " quadrant")
          : a
            ? local("横轴上", "橫軸上", "On the X-axis")
            : b
              ? local("纵轴上", "縱軸上", "On the Y-axis")
              : local("原点", "原點", "Origin");
      $("region").innerHTML =
        '<div class="quote">' +
        t +
        "</div><b>" +
        (i < 0
          ? local("双轴持平", "雙軸持平", "Both Axes Tied")
          : local("昵称分组　", "暱稱分組　", "Profile group · ") +
            [
              local("向上", "向上", "Up"),
              local("右上", "右上", "Upper right"),
              local("向右", "向右", "Right"),
              local("右下", "右下", "Lower right"),
              local("向下", "向下", "Down"),
              local("左下", "左下", "Lower left"),
              local("向左", "向左", "Left"),
              local("左上", "左上", "Upper left"),
            ][i >> 2] +
            " · " +
            T[i][0]) +
        "</b><p>" +
        (a === 0
          ? local("经济两端打平", "經濟兩端打平", "Economic tie")
          : (a > 0
              ? local("私人安排", "私人安排", "Private provision")
              : local("公共供给", "公共供給", "Public provision")) +
            local("领先 ", "領先 ", " leads by ") +
            Math.abs(a) +
            local(" 分", " 分", " pts")) +
        local("，", "，", ", ") +
        (b === 0
          ? local("社会两端打平", "社會兩端打平", "Social tie")
          : (b > 0 ? local("个人自主", "個人自主", "Autonomy") : local("共同体", "共同體", "Community")) +
            local("领先 ", "領先 ", " leads by ") +
            Math.abs(b) +
            local(" 分", " 分", " pts")) +
        local(
          "。</p><small>拖动滑块只改变示例，不会修改答卷。</small>",
          "。</p><small>拖動滑塊只改變範例，不會修改答卷。</small>",
          ".</p><small>The sliders only change this example.</small>",
        );
    }
    movePoint();
    switchLab(
      "topics",
      unitList.map((r) => r[0]),
      (i) => {
        let [name, nums, desc] = unitList[i],
          sum = nums.reduce((s, n) => s + refScores[n - 1], 0);
        return (
          local("<small>自由灵魂模拟答卷 · ", "<small>自由靈魂模擬答卷 · ", "<small>Free Spirit example · ") +
          (i < 3 ? local("经济", "經濟", "Economic") : local("社会", "社會", "Social")) +
          local("轴</small><h3>", "軸</small><h3>", " axis</small><h3>") +
          name +
          local("　小计 ", "　小計 ", " Subtotal ") +
          fmt(sum) +
          "</h3><p>" +
          desc +
          local(
            '</p><div class="table"><div class="tr"><div>题号</div><div>样张所选方案</div><div>本题得分</div></div>',
            '</p><div class="table"><div class="tr"><div>題號</div><div>範例所選方案</div><div>本題得分</div></div>',
            '</p><div class="table"><div class="tr"><div>Item</div><div>Sample answer</div><div>Score</div></div>',
          ) +
          nums
            .map((n) => {
              let v = demoAnswers[n - 1];
              return (
                local('<div class="tr"><div>第 ', '<div class="tr"><div>第 ', '<div class="tr"><div>Q ') +
                n +
                local(" 题</div><div>", " 題</div><div>", "</div><div>") +
                (v === 2 ? local("两者均可", "兩者皆可", "Either works") : Q[n - 1][v < 2 ? 2 : 3]) +
                "</div><div>" +
                fmt(refScores[n - 1]) +
                "</div></div>"
              );
            })
            .join("") +
          local("</div><b>全轴合计　", "</div><b>全軸合計　", "</div><b>Axis total ") +
          unitList
            .slice(i < 3 ? 0 : 3, i < 3 ? 3 : 6)
            .map(([label, ns]) => label + " " + fmt(ns.reduce((s, n) => s + refScores[n - 1], 0)))
            .join(local("　", "　", " ")) +
          local("　＝ ", "　＝ ", " ＝ ") +
          fmt(i < 3 ? 2 : 4) +
          "</b>"
        );
      },
    );
    switchLab(
      "concept",
      [
        local("所有权", "所有權", "Ownership"),
        local("决策权", "決策權", "Voting rights"),
        local("参与义务", "參與義務", "Duties"),
      ],
      (i) => {
        let [n, why, limit] = [
          [
            3,
            local(
              "固定水质和收费，再比较长期持有权。",
              "固定水質和收費，再比較長期持有權。",
              "Water quality and fees stay fixed while long-term ownership changes.",
            ),
            local(
              "选择公共持有，不足以说明你希望所有工程都由公共预算出资。",
              "選擇公共持有，不足以說明你希望所有工程都由公共預算出資。",
              "Choosing public ownership here does not imply a preference for public funding of every project.",
            ),
          ],
          [
            27,
            local(
              "固定企业已有利润，改变参与表决的人。",
              "固定企業已有利潤，改變參與表決的人。",
              "Company earnings stay fixed while the group eligible to vote changes.",
            ),
            local(
              "愿意让员工参与表决，仍可能希望企业保留利润。",
              "願意讓員工參與表決，仍可能希望企業保留利潤。",
              "You might want employees to vote and still prefer that the company retain the earnings.",
            ),
          ],
          [
            14,
            local(
              "给定社团使用免费场地的前提，再问是否共同承担开放日。",
              "給定社團使用免費場地的前提，再問是否共同承擔開放日。",
              "A club uses a venue for free. Should it help host an open day?",
            ),
            local(
              "愿意回馈场地提供者，不等于你在没有使用场地的情况下也想轮值。",
              "願意回饋場地提供者，不等於你在沒有使用場地的情況下也想輪值。",
              "Wanting to give back to a venue says little about whether you would take a shift without using it.",
            ),
          ],
        ][i];
        return (
          local("<small>第 ", "<small>第 ", "<small>Q ") +
          n +
          local(" 题 · ", " 題 · ", " · ") +
          (n % 2 ? local("经济", "經濟", "Economic") : local("社会", "社會", "Social")) +
          local("轴</small>", "軸</small>", " axis</small>") +
          opts(n - 1) +
          local(
            '<div class="step"><b>题目改变了什么？</b><p>',
            '<div class="step"><b>題目改變了什麼？</b><p>',
            '<div class="step"><b>What changes between the options?</b><p>',
          ) +
          why +
          local(
            "</p></div><b>可以解释到哪一步？</b><p>",
            "</p></div><b>可以解釋到哪一步？</b><p>",
            "</p></div><b>What can we conclude?</b><p>",
          ) +
          limit +
          "</p>"
        );
      },
    );
    switchLab(
      "survey",
      [local("经济议题", "經濟議題", "The economy"), local("清单之外的回答", "清單之外的回答", "Other responses")],
      (i) =>
        "<h3>" +
        (i
          ? local(
              "有多少人说出了清单以外的议题？",
              "有多少人說出了清單以外的議題？",
              "How many named an issue outside the list?",
            )
          : local(
              "有多少人把经济列为最在意的议题？",
              "有多少人把經濟列為最在意的議題？",
              "How many named the economy as their top issue?",
            )) +
        "</h3>" +
        [
          local("自己说出答案", "自己說出答案", "Open response"),
          local("给出五项，也可另答", "給出五項，也可另答", "Five choices plus write-in"),
        ]
          .map((l, j) => {
            let z = [
              [35, 58],
              [43, 8],
            ][i][j];
            return (
              '<div class="between"><b>' +
              l +
              "</b><strong>" +
              z +
              '%</strong></div><div class="track"><i style="width:' +
              z +
              "%;background:" +
              (j ? "#ad6337" : "#24634d") +
              '"></i></div>'
            );
          })
          .join("") +
        "<p>" +
        (i
          ? local(
              "开放回答中，43% 的人说出了清单以外的答案。给出清单时，即使可以另答，只有 8% 这么做。",
              "開放回答中，43% 的人說出了清單以外的答案。給出清單時，即使可以另答，只有 8% 這麼做。",
              "43% named an unlisted issue when answering freely. With five options and a write-in, 8% did so.",
            )
          : local(
              "主动提到经济的占 35%，把经济列入备选项后有 58% 选择它。不能据此说同一批人改变了想法。",
              "主動提到經濟的佔 35%，把經濟列入備選項後有 58% 選擇它。不能據此說同一批人改變了想法。",
              "35% mentioned the economy without prompting. With the economy on the list, 58% chose it. These figures do not show that the same people changed their minds.",
            )) +
        "</p>",
    );

    const axesNames = [
      local("个人自主", "個人自主", "Autonomy"),
      local("私人安排与自主", "私人安排與自主", "Private provision and autonomy"),
      local("私人安排", "私人安排", "Private provision"),
      local("私人安排与协作", "私人安排與協作", "Private provision and cooperation"),
      local("共同体", "共同體", "Community"),
      local("公共供给与协作", "公共供給與協作", "Public provision and cooperation"),
      local("公共供给", "公共供給", "Public provision"),
      local("公共供给与自主", "公共供給與自主", "Public provision and autonomy"),
    ];
    const skies = [
      ["#133f53", "#58b6b2"],
      ["#293255", "#9582ac"],
      ["#49332a", "#d18b53"],
      ["#54263c", "#c16a68"],
      ["#303856", "#7188c3"],
      ["#103931", "#689c69"],
      ["#183659", "#4990ae"],
      ["#302e50", "#9d7d92"],
    ];
    function plate(i) {
      let [dark, mid] = skies[i],
        turn = i * 45;
      let art = [
        "M0 125L62 64 88 91 158 26 278 125Z",
        "M109 125L143 41 143 123ZM150 120V62L205 119ZM91 127H224L201 141H115Z",
        "M76 142V108H109V142ZM120 142V81H153V142ZM164 142V52H197V142ZM208 142V70H241V142Z",
        "M66 141V95H236V141ZM52 89L83 54H220L248 89Z",
        "M57 142V89L101 56 145 89V142ZM154 142V74L196 40 238 74V142Z",
        "M32 144V100Q150 10 268 100V144H236V119Q150 46 64 119V144Z",
        "M63 136H240V144H63ZM78 83H226V91H78ZM66 76L151 35 237 76ZM86 96H101V132H86ZM127 96H142V132H127ZM165 96H180V132H165ZM204 96H219V132H204Z",
        "M50 62Q100 49 146 78V139Q103 111 50 122ZM154 78Q198 49 250 62V122Q197 111 154 139Z",
      ][i];
      let marks = [
        "M125 57L143 54 158 26 184 49 169 45 160 58 149 48Z",
        "M139 54V25L178 34 139 42Z",
        "M65 94L155 39 139 39 162 32 153 53 155 43Z",
        "M84 102H113V131H84ZM131 102H160V131H131ZM180 102H213V141H180Z",
        "M88 100H111V123H88ZM181 83H207V111H181Z",
        "M67 77V33H72V77ZM228 77V33H233V77Z",
        "M151 46L163 58 151 70 139 58Z",
        "M65 77Q100 71 135 91M65 88Q100 82 135 102M165 91Q204 71 235 77M165 102Q204 82 235 88",
      ][i];
      let s = '<svg aria-hidden="true" viewBox="0 0 300 152"><rect width="300" height="152" fill="' + dark + '"/>';
      for (let n = 0; n < 7; n++)
        s +=
          '<circle fill="none" stroke="#ffdfa1" opacity=".25" stroke-width=".75" cx="150" cy="111" r="' +
          (64 + n * 8) +
          '"/>';
      s +=
        '<circle cx="150" cy="103" r="65" fill="#f7ce88"/><path d="M0 110L40 78 78 113 138 77 210 98 270 67 300 92V152H0Z" fill="' +
        mid +
        '"/>';
      for (let n = 0; n < 11; n++)
        s += '<path stroke="#fff2ce" opacity=".4" stroke-width=".8" d="M0 ' + (111 + n * 4) + 'h300"/>';
      return (
        s +
        '<path fill="' +
        dark +
        '" d="' +
        art +
        '"/><path stroke="#ffdda2" stroke-width="2" fill="' +
        (i === 7 ? "none" : "#ffdda2") +
        '" d="' +
        marks +
        '"/><g transform="translate(29 28) rotate(' +
        turn +
        ')" stroke="#ffe8b5" fill="none"><circle r="16"/><path fill="#ffdfa1" d="M0 -13L5 2 0 0 -5 2Z"/><path d="M0 13L5 2M0 13L-5 2"/></g></svg>'
      );
    }
    function drawAtlas(i, a, b, r) {
      let d = i >> 2,
        k = i % 4;
      $("atlas").innerHTML =
        local(
          '<h3>先选一个方向</h3><div class="plates">',
          '<h3>先選一個方向</h3><div class="plates">',
          '<h3>Choose a direction</h3><div class="plates">',
        ) +
        axesNames
          .map(
            (l, n) =>
              '<button aria-pressed="' +
              (n === d) +
              '" data-name="' +
              (n * 4 + k) +
              '" data-jump="band">' +
              plate(n) +
              "<strong>" +
              l +
              "</strong><small>" +
              [
                local("向上", "向上", "Up"),
                local("右上", "右上", "Upper right"),
                local("向右", "向右", "Right"),
                local("右下", "右下", "Lower right"),
                local("向下", "向下", "Down"),
                local("左下", "左下", "Lower left"),
                local("向左", "向左", "Left"),
                local("左上", "左上", "Upper left"),
              ][n] +
              local(
                "　·　4 种昵称</small></button>",
                "　·　4 種暱稱</small></button>",
                " · 4 profiles</small></button>",
              ),
          )
          .join("") +
        '</div><h3 id="bandtitle">' +
        axesNames[d] +
        local(
          ' · 选一个分段</h3><small>比较两轴的绝对值，取较大值。切换示例不会改变你的答案。</small><div class="bands">',
          ' · 選擇分數區間</h3><small>比較兩軸的絕對值，取較大值。切換範例不會改變你的答案。</small><div class="bands">',
          ' · Choose a band</h3><small>Use the larger absolute score. Exploring examples will not change your answers.</small><div class="bands">',
        ) +
        [0, 1, 2, 3]
          .map(
            (n) =>
              '<button aria-pressed="' +
              (k === n) +
              '" data-name="' +
              (d * 4 + n) +
              '"><small>' +
              ["1–3", "4–8", "9–16", "17–36"][n] +
              local(" 分</small><b>", " 分</small><b>", " pts</small><b>") +
              T[d * 4 + n][0] +
              "</b></button>",
          )
          .join("") +
        "</div>";
      $("named").innerHTML =
        local(
          '<div><div class="between"><div><small>方向示例　/　坐标 (',
          '<div><div class="between"><div><small>方向範例　/　座標 (',
          '<div><div class="between"><div><small>Example point (',
        ) +
        fmt(a) +
        ", " +
        fmt(b) +
        ")</small><h3>" +
        r[0] +
        "</h3></div>" +
        badge(i) +
        local('</div><div class="quote">“', '</div><div class="quote">「', '</div><div class="quote">“') +
        r[2] +
        local("”</div><p>", "」</div><p>", "”</div><p>") +
        r[1] +
        '</p></div><div class="compass">' +
        fieldPlot(a, b, true) +
        "</div>";
    }
    switchLab(
      "secondStudy",
      [
        local("失业后难找工作", "失業後難找工作", "Job search after job loss"),
        local("12 项经历的平均差", "12 項經歷的平均差", "Average across 12 events"),
      ],
      (i) =>
        i
          ? local(
              "<small>2018 年随机分组实验 · 12 项经历</small><h3>逐条提问时，平均多出 8 个百分点</h3><p>研究者先对每一项分别计算两组回答“有”的比例差，再取平均。这个平均值无法替代某一项的差值。例如失业后难找工作这一项，两组相差 12 个百分点。</p>",
              "<small>2018 年隨機分組實驗 · 12 項經歷</small><h3>逐條提問時，平均多出 8 個百分點</h3><p>研究者先對每一項分別計算兩組回答「有」的比例差，再取平均。這個平均值無法替代某一項的差值。例如失業後難找工作這一項，兩組相差 12 個百分點。</p>",
              "<small>2018 randomized study · 12 events</small><h3>Separate questions averaged 8 percentage points higher</h3><p>Researchers compared the share reporting each event across groups and averaged the 12 differences. Individual differences varied. For difficulty finding work after job loss, the gap was 12 points.</p>",
            )
          : local(
              "<h3>本人或直系家人曾经失业、又难以重新就业的比例</h3>",
              "<h3>本人或直系家人曾經失業、又難以重新就業的比例</h3>",
              "<h3>Respondents who said they or an immediate family member lost a job and struggled to find another</h3>",
            ) +
            [
              local("在清单中勾选", "在清單中勾選", "Checklist"),
              local("每项单独回答", "每項單獨回答", "Individual questions"),
            ]
              .map(
                (l, j) =>
                  '<div class="between"><b>' +
                  l +
                  "</b><strong>" +
                  [51, 63][j] +
                  '%</strong></div><div class="track"><i style="width:' +
                  [51, 63][j] +
                  "%;background:" +
                  (j ? "#ad6337" : "#24634d") +
                  '"></i></div>',
              )
              .join("") +
            local(
              "<p>相差 12 个百分点。清单里漏勾一项，可能因为没有经历过，也可能只是没注意到。逐项询问给了每一项单独的回答机会。</p>",
              "<p>相差 12 個百分點。清單裡漏勾一項，可能因為沒有經歷過，也可能只是沒注意到。逐項詢問給了每一項單獨的回答機會。</p>",
              "<p>The gap was 12 percentage points. A missing check could mean an event never happened or the person overlooked it. Separate questions prompt a response to each event.</p>",
            ),
    );
    experiment(4);
    nickname(9);
    function click(event) {
      const b = event.target.closest("button");
      if (!b) return;
      if (b.dataset.x) locatePoint(Number(b.dataset.x), Number(b.dataset.y));
      if (b.dataset.score) experiment(Number(b.dataset.score));
      if (b.dataset.name) {
        nickname(Number(b.dataset.name), b.dataset.jump === "top");
        if (b.dataset.jump === "band") $("bandtitle").scrollIntoView();
      }
    }
    function sticky() {
      root.querySelector(".sticky").hidden = root.querySelector(".top").getBoundingClientRect().bottom > 0;
    }
    root.addEventListener("click", click);
    const sliders = [$("slideX"), $("slideY")];
    sliders.forEach((el) => el.addEventListener("input", movePoint));
    window.addEventListener("scroll", sticky, { passive: true });
    sticky();
    return () => {
      root.removeEventListener("click", click);
      sliders.forEach((el) => el.removeEventListener("input", movePoint));
      window.removeEventListener("scroll", sticky);
    };
  }
  return { poster, enhance };
}
