import type { DisplayLocale } from "@/lib/i18n/locales";
export type L = DisplayLocale;
export type Tool = 0 | 1 | 2;
export function language(l: L) {
  return (en: string, zh: string, tw: string) =>
    l === "en" ? en : l === "zh" ? zh : tw;
}
export function copy(l: L) {
  const t = language(l);
  return {
    title: [
      t("Reaction Time Test", "反应速度测试", "反應速度測驗"),
      t("CPS Test", "手速测试", "手速測驗"),
      t("Would You Rather", "趣味二选一", "趣味二選一"),
      t("Autobattler Playstyle Quiz", "自走棋打法人格测试", "自走棋打法人格測驗"),
    ],
    description: [
      t(
        "Wait for green, then click, tap or press Space. See your median after five rounds.",
        "等绿色信号出现再点击或按空格，测出五轮反应时间的中位数。",
        "想測反應力？等畫面變綠再點一下或按空白鍵，玩五回合就能看到反應時間中位數。",
      ),
      t(
        "How fast can you click? Pick a duration for the click speed test. Your first tap starts the timer.",
        "一秒能点多少次？先选时长，第一次点击就开始计时，实时查看手速（CPS）。",
        "一秒能點幾下？先選測驗時間，第一次點按就開始計時，隨時看每秒點擊次數（CPS）。",
      ),
      t(
        "Choose for yourself or compare answers on one device. Explore 120 questions for friends.",
        "选你自己的答案，也可以两人共用一台设备，玩 120 道聚会二选一。",
        "選出自己的答案，也能兩人共用一台裝置，玩 120 道聚會二選一。",
      ),
    ],
    group: [
      t("Funny", "搞笑脑洞", "搞笑創意"),
      t("Deep", "深度思考", "深度思考"),
      t("Friends", "朋友", "朋友"),
      t("Couples", "情侣", "情侶"),
      t("Work icebreakers", "职场破冰", "職場破冰"),
      t("Money & powers", "金钱与超能力", "金錢與超能力"),
    ],
    again: t("Play again", "再玩一局", "再玩一局"),
    save: t("Download PNG", "下载分享图", "下載分享圖"),
    copy: t("Copy", "复制", "複製"),
    copied: t("Copied", "已复制", "已複製"),
    ms: t("ms", "毫秒", "毫秒"),
    s: t("s", "秒", "秒"),
    next: t("Next", "下一题", "下一題"),
    home: t("Free games", "免费小游戏", "免費小遊戲"),
    you: t("Your choices", "你的选择", "你的選擇"),
    same: t("Same picks", "相同选择", "相同選擇"),
    diff: t("Different picks", "不同选择", "不同選擇"),
    input: [
      t("Mouse / trackpad", "鼠标或触控板", "滑鼠或觸控板"),
      t("Touch", "触屏", "觸控"),
      t("Keyboard", "键盘", "鍵盤"),
      t("Pen", "触控笔", "觸控筆"),
      t("Mixed", "混合输入", "混合輸入"),
    ],
  };
}
