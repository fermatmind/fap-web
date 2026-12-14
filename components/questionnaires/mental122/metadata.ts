export const meta = [
  [
    "免费心理年龄测试（30 题）｜测测你心里住着几岁的自己（免注册） - 费马测试",
    "心里住着几岁的自己？免注册 4 分钟完成 30 题免费心理年龄测试，不用填实际年龄也能看完整结果：获取 1–122 岁专属动物图卡、心理年龄差解读与好友问号猜猜卡。",
  ],
  [
    "免費心理年齡測驗（30 題）｜測測你的心理與心智年齡（免註冊） - 費馬測試",
    "你心裡住著幾歲的自己？免註冊 4 分鐘完成 30 題免費心理年齡測驗，不填實際年齡也能看完整結果：獲得 1–122 歲專屬動物圖卡、年齡差解讀與好友問號猜猜卡。",
  ],
  [
    "Free Mental Age Test (30 Questions): How Old Are You Mentally? | FermatMind",
    "How old are you mentally? Take our free 30-question mental age test in 4 minutes—no sign-up, real age optional. Get your 1–122 animal card, age gap insights, and shareable guessing card.",
  ],
];

export const languages = ["zh", "zh-TW", "en"] as const;
export function mentalMeta(locale: string) {
  const [metaTitle, description] =
    meta[languages.findIndex((x) => x === locale)];
  return { metaTitle, description };
}

export const mentalGuideDescription = {
  zh: "看懂 30 题心理年龄测试的五档计分、0–120 分与 1–122 岁的换算，了解动物卡风格、实际年龄差和好友互猜玩法。",
  "zh-TW": "看懂 30 題心理年齡測驗的五級計分、0–120 分與 1–122 歲的換算，了解動物圖卡風格、實際年齡差和好友互猜玩法。",
  en: "See how 30 five-choice answers become a score of 0–120 and an animal card for ages 1–122. Learn how to read your age gap and share a mystery card.",
};
