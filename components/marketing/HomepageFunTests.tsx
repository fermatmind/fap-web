import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { homeQuizzes, quickCards } from "@/components/entertainment/popularQuizzes";
import type { DisplayLocale } from "@/lib/i18n/locales";
import questionnaires from "@/lib/questionnaires/catalog.json";

type CardCopy = Record<DisplayLocale, string>;

const descriptions = {
  "spirit-animal": {
    zh: "回答 18 道情境题，看看九种动物原型里，哪些最像你。",
    "zh-TW": "回答 18 道情境題，看看九種動物原型中，哪些最像你。",
    en: "Explore nine animal archetypes and see which ones match your everyday choices.",
  },
  "political-coordinates": {
    zh: "回答 36 道公共议题选择题，看看你在两条坐标轴上的位置。",
    "zh-TW": "回答 36 道公共議題選擇題，看看你在兩條座標軸上的位置。",
    en: "Explore 36 public policy questions and see where your views fall on two axes.",
  },
  "seven-sins-virtues-test": {
    zh: "看看你的七宗罪与七美德各得几分，查看雷达图和七组对照解读。",
    "zh-TW": "看看你的七宗罪與七美德各得幾分，查看雷達圖與七組對照解讀。",
    en: "See how you score on each of the seven sins and virtues, with a radar chart and seven paired guides.",
  },
  "friendship-quiz": {
    zh: "先选出关于你的答案，发给朋友来猜。逐题揭晓，看看谁最懂你。",
    "zh-TW": "先選出關於你的答案，再把連結傳給朋友猜。逐題揭曉，看看誰最懂你。",
    en: "Make a quiz about yourself, send it to your friends, and see who knows you best.",
  },
  "mental-age": {
    zh: "用日常习惯和偏好测一个趣味心理年龄，还能生成分享卡和朋友比一比。",
    "zh-TW": "用日常習慣和偏好測出趣味心理年齡，再做一張分享卡和朋友比一比。",
    en: "Answer questions about your everyday preferences, get a playful mental age, and share your result with friends.",
  },
  "tsundere-dere-type": {
    zh: "你会怎样表达关心？用日常情境比较傲娇、冷娇、闷娇和热娇四种表达方式。",
    "zh-TW": "你會怎麼表達關心？用日常情境比較傲嬌、冷嬌、悶嬌和熱嬌四種表達方式。",
    en: "How do you show you care? Compare four fictional archetypes in everyday situations.",
  },
};

const taiwanTitles = {
  "seven-sins-virtues-test": "七宗罪與七美德測驗",
  "friendship-quiz": "朋友默契測驗",
  "mental-age": "心理年齡測驗",
  "tsundere-dere-type": "傲嬌類型測驗",
  "spirit-animal": "精神動物測驗",
  "political-coordinates": "政治座標測驗",
};

function quizMeta(questions: number, minutes: number): CardCopy {
  return {
    zh: `${questions}题 · 约${minutes}分钟`,
    "zh-TW": `${questions} 題 · 約 ${minutes} 分鐘`,
    en: `${questions} questions · About ${minutes} minutes`,
  };
}

export function HomepageFunTests({ locale }: { locale: DisplayLocale }) {
  const taiwan = locale === "zh-TW";
  const sourceLocale = taiwan ? "zh" : locale;
  const zh = locale === "zh";
  const action = taiwan ? "開始免費測驗。" : zh ? "开始免费测试。" : "Start the free quiz.";
  const friendshipAction = taiwan ? "建立我的挑戰。" : zh ? "创建我的挑战。" : "Make my friendship quiz.";
  const games = quickCards(locale);
  const cards = homeQuizzes.map(slug => {
    if (slug === "reaction-time-test" || slug === "cps-test" || slug === "would-you-rather") {
      return games.find(game => game.slug === slug)!;
    }
    const quiz = questionnaires.find(item => item.slug === slug);
    const friendship = slug === "friendship-quiz";
    const title = friendship
      ? { zh: "朋友默契测试", en: "How Well Do You Know Me? Friendship Quiz" }
      : quiz!.title;
    const meta = friendship
      ? { zh: "30–150题 · 双人及多人", "zh-TW": "30–150 題 · 雙人及多人", en: "30–150 questions · Play with friends" }
      : quizMeta(quiz!.questionCount, quiz!.minutes);
    return {
      slug, href: `/${locale}/tests/explore/${slug}`,
      title: taiwan ? taiwanTitles[slug] : title[sourceLocale],
      description: descriptions[slug][locale], meta: meta[locale],
    };
  });
  return <section className="fm-page-background pb-10 md:pb-12" aria-labelledby="homepage-fun-tests-title">
    <Container className="max-w-[82rem] px-6 md:px-8">
      <div className="border-t border-[var(--fm-border-soft)] pt-8 md:pt-10">
        <h2 id="homepage-fun-tests-title" className="m-0 text-center text-3xl font-semibold text-slate-950 md:text-4xl">{taiwan ? "熱門娛樂測驗" : zh ? "热门娱乐测试" : "Popular Entertainment Quizzes"}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center leading-7 text-slate-600">{taiwan ? "和朋友玩一輪，或換個輕鬆的角度認識自己。完整結果免費，無須註冊。" : zh ? "和朋友玩一轮，或换个轻松的角度看看自己。完整结果免费，无需注册。" : "A friendship challenge to share, or a playful personality quiz just for you. Full results are free, with no signup."}</p>
        <div className="mt-8 grid gap-x-8 gap-y-7 md:grid-cols-2 xl:grid-cols-3">
          {cards.map(item => (
              <Link
                key={item.slug}
                prefetch={false}
                href={item.href}
                className="group block min-w-0 rounded-md bg-white px-5 py-5 text-slate-950 shadow-[0_6px_22px_rgba(15,23,42,0.09)] transition hover:shadow-[0_12px_28px_rgba(15,23,42,0.13)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007c9b] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                <h3 className="m-0 text-lg font-semibold leading-6 tracking-normal text-[#007c9b] underline underline-offset-4 transition [overflow-wrap:anywhere] group-hover:text-slate-950">
                  {item.title}
                </h3>
                <p className="m-0 mt-5 text-base font-normal leading-7 tracking-normal text-slate-700">
                  {item.description}{" "}
                  <span className="text-[#007c9b] underline underline-offset-4">
                    {item.slug === "friendship-quiz" ? friendshipAction : action}
                  </span>
                </p>
                <p className="m-0 mt-4 text-sm font-medium text-slate-500">{item.meta}</p>
              </Link>
          ))}
        </div>
        <p className="mt-3 text-center text-sm leading-6 text-slate-500"><Link prefetch={false} className="inline-block min-h-11 py-2 text-[#007c9b] underline underline-offset-4" href={`/${locale}/tests#more-tests`}>{taiwan ? "瀏覽全部娛樂測驗" : zh ? "浏览全部娱乐测试" : "Browse all fun quizzes"} →</Link></p>
      </div>
    </Container>
  </section>;
}
