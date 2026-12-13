import type { DereResult } from "./derePoster";

export type DereLocale = "en" | "zh" | "zh-TW";
export type CardMode = "simple" | "full" | "story";
export const ids = ["tsundere", "kuudere", "dandere", "deredere"] as const;
export const colors = ["#b8322b", "#116085", "#704b90", "#965000"];
export const names = {
  en: ["Tsundere", "Kuudere", "Dandere", "Deredere"],
  zh: ["傲娇", "冷娇", "闷娇", "热娇"],
  "zh-TW": ["傲嬌", "冷嬌", "悶嬌", "熱嬌"],
};
export function localeIndex(locale: DereLocale) {
  return locale === "en" ? 0 : locale === "zh" ? 1 : 2;
}

// Presentation only. Plus means an actual tie. A slash preserves the order of a close pair.
const profiles: Record<string, [string, string, string]> = {
  "0": [
    "The Playful Shield|Fine. I saved you a seat.",
    "嘴硬心软|行吧，旁边这座给你留的。",
    "嘴硬心軟|好啦，旁邊這個位子留給你。",
  ],
  "1": [
    "The Quiet Constant|You said it once. I remembered.",
    "安静的行动派|你说过一次，我就记住了。",
    "默默行動派|你只說過一次，我就記得了。",
  ],
  "2": [
    "The Late-Night Note|I’ll tell you when it’s just us.",
    "慢热写信人|等只剩我们俩，我再告诉你。",
    "慢熟寫信人|等只剩我們兩個，我再跟你說。",
  ],
  "3": [
    "The Open Heart|I’m so glad you’re here!",
    "直球小太阳|你来了，我好开心！",
    "直球小太陽|你來了，我超開心！",
  ],
  "0/1": [
    "The Reluctant Regular|Extra coffee. Your usual, somehow.",
    "嘴硬行动派|多买了一杯，碰巧是你常点的。",
    "嘴硬行動派|多買了一杯，剛好是你常點的。",
  ],
  "0/2": [
    "The Bashful Tease|Nice try. Check your inbox later.",
    "害羞嘴硬派|想套我话？晚点看私信吧。",
    "害羞嘴硬派|想套我的話？晚點看私訊啦。",
  ],
  "0/3": [
    "The Giveaway Grin|Oh, you again! I missed you.",
    "三秒破功派|怎么又是你！好想你啊。",
    "三秒破功派|怎麼又是你！好想你喔。",
  ],
  "1/0": [
    "The Deadpan Tease|Still warm. You owe me a cup.",
    "冷面吐槽役|还热着呢。下杯你请。",
    "冷面吐槽役|還熱的。下杯換你請。",
  ],
  "1/2": [
    "The Quiet Guardian|I saved that song. Just for us.",
    "沉默守护者|那首歌我存了，等我们单独听。",
    "沉默守護者|那首歌我存好了，改天兩個人聽。",
  ],
  "1/3": [
    "The Steady Cheer|Track three. You’ll love it!",
    "冷面暖心派|第三首，你一定会喜欢！",
    "冷面暖心派|第三首，你一定會喜歡！",
  ],
  "2/0": [
    "The Secret Softie|Psst. You forgot your umbrella. Again.",
    "偷偷在意派|嘘，你又忘带伞了。",
    "偷偷在意派|欸，你又忘了帶傘。",
  ],
  "2/1": [
    "The Quiet Observer|I marked your favorite track.",
    "安静观察者|悄悄标好了你最爱的那首。",
    "安靜觀察家|我偷偷把你最愛的那首標起來了。",
  ],
  "2/3": [
    "The Shy Sunshine|Just between us, you made my day.",
    "私下小太阳|悄悄说，见到你真好。",
    "私下小太陽|偷偷跟你說，見到你真好。",
  ],
  "3/0": [
    "The Playful Sweetheart|I missed you! Hands off my cone.",
    "爱逗人的甜心|好想你！冰淇淋可不分你。",
    "愛鬧的甜心|好想你！冰淇淋可不分你喔。",
  ],
  "3/1": [
    "The Thoughtful Fan|You did it! I saved the replay.",
    "靠谱小太阳|你做到了！回放我存好啦。",
    "可靠小太陽|你做到了！我把重播存起來了。",
  ],
  "3/2": [
    "The Blushing Burst|I’m proud of you! More in the note.",
    "脸红直球派|真为你骄傲！剩下的写在卡里。",
    "害羞直球派|我好以你為榮！其他的寫在卡片裡。",
  ],
  "0+1": [
    "The Quiet Tease|No big deal. I got your usual.",
    "嘴硬的温柔|别多想，你那杯我照旧点了。",
    "嘴硬的溫柔|別想太多，你那杯我照舊點了。",
  ],
  "0+2": [
    "The Umbrella Pact|Fine, share mine. Just us two.",
    "藏不住的心事|行吧，一起撑，只限我们俩。",
    "藏不住的心事|好啦，一起撐，只限我們兩個。",
  ],
  "0+3": [
    "The Failed Poker Face|I tried to play it cool. Then you came.",
    "藏不住的笑|本想装冷淡，见到你就忘了。",
    "藏不住的笑|本來想裝酷，一見到你就忘了。",
  ],
  "1+2": [
    "The Hidden Track|Side B. I saved it for us.",
    "无声的偏爱|唱片的另一面，留给我们听。",
    "無聲的偏愛|唱片的另一面，留著一起聽。",
  ],
  "1+3": [
    "The Warm Signal|Your song’s on. Come sing with me!",
    "恒温小太阳|你的歌到了，来一起唱吧！",
    "恆溫小太陽|輪到你的歌了，一起唱吧！",
  ],
  "2+3": [
    "The Private Encore|Just us? Now I can cheer out loud!",
    "限定版热情|就我们俩？那我可要欢呼啦！",
    "限定版熱情|只剩我們？那我要大聲歡呼囉！",
  ],
  "0+1+2": [
    "The Folded Note|A bookmark? Look inside the fold.",
    "折起来的温柔|以为是书签？打开看看。",
    "摺起來的溫柔|以為是書籤？打開看看。",
  ],
  "0+1+3": [
    "The Firework Crew|Fine, I planned it. Look up!",
    "冷暖切换派|好吧，是我安排的。快抬头！",
    "冷暖切換派|好啦，是我安排的。快抬頭！",
  ],
  "0+2+3": [
    "The Window Seat|Not telling. Okay, I missed you!",
    "藏不住的想念|不告诉你。好吧，我想你了！",
    "藏不住的想念|不跟你說。好啦，我想你了！",
  ],
  "1+2+3": [
    "The Picnic Club|I packed your favorite. Come see!",
    "安静发光的人|装了你爱吃的，快来看！",
    "安靜發光的人|帶了你愛吃的，快來看！",
  ],
  "0+1+2+3": [
    "The Four-Way Balance|Same feeling. Four ways to say it.",
    "全属性平衡型|同一份在意，我有四种说法。",
    "全屬性平衡型|同一份在乎，我有四種說法。",
  ],
};

export function dereProfile(
  result: Pick<DereResult, "counts" | "profileIds">,
  locale: DereLocale,
) {
  const top = ids
    .map((_, i) => i)
    .filter((i) => result.profileIds.includes(ids[i]));
  const count = (i: number) => result.counts[ids[i]];
  const rest = ids
    .map((_, i) => i)
    .filter((i) => !top.includes(i))
    .sort((a, b) => count(b) - count(a));
  const close =
    top.length === 1 &&
    count(rest[0]) >= 4 &&
    count(rest[0]) > count(rest[1]) &&
    count(top[0]) - count(rest[0]) <= 2;
  const cast = close ? [top[0], rest[0]] : top;
  const key = cast.join(close ? "/" : "+");
  const [title, quote] = profiles[key][localeIndex(locale)].split("|");
  const scene = [...cast].sort().join("");
  const labels = cast.map((i) => names[locale][i]);
  const tie = top.length > 1;
  const badge = (
    close
      ? [
          "LEAD / CLOSE SECOND",
          "主属性 / 接近的次属性",
          "主屬性 / 接近的次屬性",
        ]
      : tie
        ? [
            ["", "", "TWO", "THREE", "FOUR"][top.length] + "-WAY TIE",
            top.length + " 项并列最高",
            top.length + " 項並列最高",
          ]
        : ["MY DERE TYPE", "本次主属性", "本次主屬性"]
  )[localeIndex(locale)];
  return { top, cast, labels, key, close, scene, title, quote, badge, tie };
}
