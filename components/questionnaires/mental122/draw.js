const dims = [
  [1080, 1080],
  [1200, 630],
  [1080, 1920],
];
export const ui = {
  zh: "费马测试|样例|我的心理年龄|岁|猜猜我的心理年龄|方形|横版|竖版|换一句|让朋友猜|揭晓答案|分享给朋友|保存图片|复制配文和链接|图片和配文均隐藏实际年龄与年龄差。|和实际年龄比一比|实际年龄选填，仅在本页计算，清空即可移除。|清空|轮到你了|先猜猜我们俩谁的心理年龄更大，再一起揭晓。|复制测试链接|去做心理年龄测试 ↗|设计样例，仅供娱乐。线上经典版为 10–70 岁，示例年龄由上方切换。|已复制|保存图片，再把配文发给朋友。|请输入 1–125 的整数|我的心理年龄比实际年龄|大|小|两者刚好一样！|你猜我测出几岁？|你测出来是几岁？|复制配文|请长按文字复制".split(
    "|",
  ),
  "zh-TW":
    "費馬測試|範例|我的心理年齡|歲|猜猜我的心理年齡|方形|橫式|直式|換一句|讓朋友猜|公布答案|分享給朋友|儲存圖片|複製貼文和連結|圖片和貼文都會隱藏實際年齡與年齡差。|和實際年齡比一比|實際年齡可不填，只在這一頁計算，清空就能移除。|清空|換你了|先猜猜我們誰的心理年齡比較大，再一起公布答案。|複製測驗連結|去做心理年齡測驗 ↗|設計範例，僅供娛樂。線上經典版為 10–70 歲，可在上方切換範例。|已複製|先儲存圖片，再把貼文傳給朋友。|請輸入 1–125 的整數|我的心理年齡比實際年齡|大|小|兩個年齡剛好一樣！|猜猜我測出幾歲？|你測出幾歲？|複製貼文|請長按文字複製".split(
      "|",
    ),
  en: "FermatMind|Demo|My mental age|yrs|Guess my mental age|Square|Wide|Story|New line|Let friends guess|Reveal|Share|Save image|Copy caption and link|Your real age and age gap stay off the image and caption.|Compare with my age|Optional. Your age stays on this page. Clear to remove it.|Clear|Your turn|Which of us has the older inner self? Guess before we compare.|Copy quiz link|Take the mental age test ↗|Design samples for fun. The live classic quiz returns 10–70. Pick a sample above.|Copied|Save the image and send it with the caption.|Enter a whole number from 1 to 125.|My mental age is|older|younger|An exact match!|Guess my mental age?|What did you get?|Copy caption|Select the text to copy it.".split(
    "|",
  ),
};
export function draw(c, pic, colors, age, l, item, q, fmt, masked) {
  c.lang = l;
  let t = ui[l];
  let [w, h] = dims[fmt];
  c.width = w;
  c.height = h;
  c.className = fmt === 2 ? "tall" : "";
  const g = c.getContext("2d", { willReadFrequently: true }),
    [bg, tone, sun, a, b] = colors,
    ink = "#122043",
    cream = "#fff8e8",
    wide = fmt === 1,
    port = fmt === 2,
    en = l === "en";
  const rect = (x, y, w, h, k) => {
      g.fillStyle = k;
      g.fillRect(x, y, w, h);
    },
    circle = (x, y, r, k) => {
      g.fillStyle = k;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    };
  g.lang = l;
  function text(s, x, y, z, max, k = ink, wt = 800) {
    g.fillStyle = k;
    do {
      g.font =
        wt +
        " " +
        z +
        "px " +
        (en ? "Arial," : "") +
        '"PingFang SC","PingFang TC",sans-serif';
      z--;
    } while (g.measureText(s).width > max && z > 12);
    g.fillText(s, x, y);
  }
  rect(0, 0, w, h, bg);
  let base = wide ? 312 : port ? 1090 : 550;
  circle(
    wide ? 940 : 842,
    wide ? 260 : base - 205,
    wide ? 225 : port ? 354 : 276,
    sun,
  );
  [a, b, tone].forEach((col, i) => {
    let y = base + i * 44;
    rect(0, y, w, 110, col);
    for (let x = 0; x < w + 80; x += 98) circle(x + i * 24, y, 51, col);
  });
  rect(0, base + 120, w, h, cream);
  text(
    masked ? t[4] : t[2],
    53,
    wide ? 63 : port ? 158 : 94,
    wide ? 40 : port ? 68 : 53,
    wide ? 635 : port ? 910 : 633,
  );
  let val = masked ? "??" : String(age),
    single = val.length === 1;
  g.save();
  g.translate(
    wide ? 42 : port ? 46 : single ? 98 : 25,
    wide ? 266 : port ? 630 : 426,
  );
  g.scale(0.86, 1);
  g.font =
    "900 " +
    (wide ? 254 : port ? 586 : 409) +
    'px "Arial Black",Arial,sans-serif';
  g.fillStyle = g.strokeStyle = tone;
  g.lineWidth = 8;
  let nm = wide ? 480 : port ? 790 : 480;
  g.strokeText(val, 0, 0, nm);
  g.fillText(val, 0, 0, nm);
  let end = Math.min(nm, g.measureText(val).width) * 0.86;
  g.restore();
  if (!masked) {
    if (!en)
      text(
        t[3],
        wide ? end + 54 : port ? end + 62 : single ? 352 : 452,
        wide ? 255 : port ? 602 : 418,
        port ? 76 : 58,
        90,
        tone,
      );
    g.save();
    g.translate(50, wide ? 333 : port ? 762 : 488);
    g.rotate(-0.052);
    let z = wide ? 42 : 49;
    g.font = "800 " + z + "px Arial";
    let bw = en
      ? Math.min(435, g.measureText("✦ " + item[0]).width + 56)
      : 97 + item[0].length * z;
    g.beginPath();
    g.roundRect(0, 0, bw, 86, 43);
    g.fillStyle = ink;
    g.fill();
    text("✦ " + item[0], 24, 60, z, bw - 43, cream);
    g.restore();
  }
  let sz = Math.min(
    wide ? 418 : port ? 554 : 551,
    ((wide ? 426 : port ? 710 : 662) * pic.naturalWidth) / pic.naturalHeight,
  );
  g.drawImage(
    pic,
    wide ? 755 : port ? 494 : 505,
    base + 173 - (sz * pic.naturalHeight) / pic.naturalWidth,
    sz,
    (sz * pic.naturalHeight) / pic.naturalWidth,
  );
  let lines = q.split("|"),
    size = wide ? 57 : port ? 91 : 77,
    limit = wide ? 740 : 976;
  if (en) {
    g.font = "800 " + size + "px Arial";
    size = Math.min(
      size,
      Math.floor(
        (size * limit) / Math.max(...lines.map((x) => g.measureText(x).width)),
      ),
    );
  }
  lines.forEach((s, i) =>
    text(
      s,
      52,
      (wide ? 520 : port ? 1410 : 808) + i * (wide ? 74 : port ? 131 : 95),
      size,
      limit,
    ),
  );
  let muted = "#536079";
  if (wide) g.textAlign = "right";
  text(
    t[0],
    wide ? 1150 : 56,
    wide ? 538 : port ? 1785 : 1025,
    wide ? 31 : port ? 44 : 37,
    320,
    muted,
    650,
  );
  g.textAlign = "right";
  text(
    "fermatmind.com",
    w - 55,
    wide ? 588 : port ? 1785 : 1025,
    wide ? 31 : port ? 44 : 38,
    370,
    muted,
    650,
  );
  c.ariaLabel =
    (masked ? t[4] : t[2] + " " + age + " " + item[0]) +
    " " +
    q.replace("|", " ");
}
