// Contextual corrections only for the archive landing projection. Keep the
// source item text, code exercises, result pages and original paths intact.
const computing = new Set([
  "javascript-test",
  "java-test",
  "sql-test",
  "python-test",
]);
const connection: Record<string, string> = {
  "apocalypse-survival-type-test": "連結",
  "big-fish-energy-test": "連結",
  "city-wanderer": "連結",
  "competency-test": "連結",
  "connection-belonging-check-in": "連結",
  "deep-desire": "連結",
  "euphoria-character-quiz": "連結",
  "floating-house": "連結",
  "house-of-doors": "連結",
  "leadership-style": "連結",
  "museum-visitor": "連結",
  "personal-museum": "連結",
  "reading-ritual": "連結",
  "cloud-drift": "串聯",
  "escape-room-role": "串聯",
  "forest-soundtrack": "串聯",
  "grit-test": "串聯",
  "moon-market": "串聯",
  "rainy-window": "串聯",
  "road-trip-dj": "串聯",
  "weather-in-a-bottle": "串聯",
  "paper-world": "連接",
  "work-activity-interests": "連接",
  "spanish-proficiency": "對應",
  "river-crossing": "聯繫",
};
const wording = {
  畫格里: "畫格裡",
  題本里: "題本裡",
  節慶里: "節慶裡",
  普通東西里: "普通東西裡",
  安靜的連線者: "默默牽線的人",
  話題與連線: "話題與牽線",
  連線者也: "牽線的人也",
  連線聊天軟體: "連接聊天軟體",
  結賬: "結帳",
  賣家連線: "聯絡賣家",
  連結歸屬: "連結與歸屬",
  分割槽檢視者: "分區觀察者",
  分區檢視者: "分區觀察者",
  服務物件: "服務對象",
  工作聯絡: "工作關聯",
  分割槽: "分區",
  參照物件: "參照對象",
  混合不同物件: "混合不同對象",
  混用物件: "混用對象",
  測量物件: "測量對象",
  參照人群程式: "常模群體的換算程序",
  標準分程式: "標準分數換算程序",
  不評價程式: "不評價保養習慣",
  干預程式: "介入方案",
  合適證據和程式: "適當的證據和程序",
  監測物件: "監測對象",
  程式核宣告標準: "程式會核對明列的標準",
  條數里: "條數裡",
  指南里: "指南裡",
  樣本里: "樣本裡",
  四選一里: "四選一裡",
  網格里: "網格裡",
  "克里斯托弗·羅賓": "克里斯多弗羅賓",
  賬戶: "帳戶",
  賬號: "帳號",
  賬單: "帳單",
  電子郵箱: "電子信箱",
  郵箱: "信箱",
  反饋: "回饋",
};
export function archiveText(slug: string, lang: string, value: string) {
  if (slug === "sake-type")
    return value
      .replace("题本、结果读法与使用范围", "展开详细解读")
      .replace("題本、結果讀法與使用範圍", "展開詳細解讀")
      .replace("Questionnaire, reading guide and scope", "More detail");
  if (lang !== "zh-TW") return value;
  if (slug === "written-coordination-practice")
    value = value
      .replaceAll("A至E列", "A 至 E 欄")
      .replaceAll("1至5行", "1 至 5 列")
      .replaceAll("同列從第4行向第2行", "同一欄從第 4 列向第 2 列")
      .replaceAll("第1行在北", "第 1 列在北")
      .replaceAll("A列在西", "A 欄在西")
      .replaceAll("列字母和行數字", "欄的字母和列的數字");
  let text = connection[slug]
    ? value.replaceAll("連線", connection[slug])
    : value;
  for (const [source, target] of Object.entries(wording))
    text = text.replaceAll(source, target);
  return computing.has(slug)
    ? text
    : text.replaceAll("型別", "類型").replaceAll("程式碼", "代碼");
}
