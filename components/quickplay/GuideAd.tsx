import { EntertainmentDisplayAd } from "@/components/entertainment/EntertainmentDisplayAd";
import styles from "./GuideAd.module.css";

export function GuideAd({ slot, locale }: { slot: string; locale: string }) {
  const label = locale === "en" ? "Advertisements" : locale === "zh-TW" ? "廣告" : "广告";
  return (
    <div className={styles.frame} data-quick-guide-ad="">
      <span>{label}</span>
      <EntertainmentDisplayAd slot={slot} label={label} />
    </div>
  );
}
