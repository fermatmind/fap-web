import { reflection } from "./reflection";
import { VisualFinish } from "./VisualSections";
import { StartTestButton } from "@/components/tests/StartTestButton";
export function CollectionFinish({
  slug,
  lang,
}: {
  slug: string;
  lang: string;
}) {
  const t = (en: string, zh: string, tw: string) =>
    lang === "en" ? en : lang === "zh-TW" ? tw : zh;
  const scene = reflection(slug, lang);
  if (!scene) throw Error("Missing closing copy: " + slug);
  const arena = slug === "autobattler-playstyle-quiz",
    tool = slug === "natal-chart" || slug === "life-path-number";
  const action =
    tool || arena ? (
      <a href={arena ? "#ent-arena" : "#ent-calculator"}>
        {arena
          ? t("Play now", "开始对局", "開始對局")
          : t("Enter date", "输入日期", "輸入日期")}{" "}
        ↑
      </a>
    ) : (
      <StartTestButton href={"/" + lang + "/tests/explore/" + slug + "/take"}>
        {t("Start free", "免费开始测试", "免費開始測驗")} →
      </StartTestButton>
    );
  return (
    <VisualFinish
      title={scene[0]}
      intro={scene[1]}
      action={action}
      facts={[
        t("No sign-up", "免注册", "免註冊"),
        t("Free results", "免费查看结果", "免費查看結果"),
      ]}
    />
  );
}
