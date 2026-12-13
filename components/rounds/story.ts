import { copy, language } from "../quickplay/copy";
import type { L } from "../quickplay/copy";
import type { Match } from "./match";

type Portrait = { name: string; line: string; body: string[] };
export type Book = Record<string, { basic: boolean } & Record<L, Portrait>>;
export function story({ id }: Match, l: L, book: Book) {
  const page = book[id];
  return { ...page[l], basic: page.basic };
}
export function posterLabel(l: L, m: Match) {
  const t = language(l);
  const label = {
    R: t("Reaction", "反应速度", "反應速度"),
    C: "CPS",
    D: t("Duo", "同机双人", "同機雙人"),
    W: t("Would You Rather", "趣味二选一", "趣味二選一"),
    T: t("Auto Battler", "自走棋", "自走棋"),
  }[m.f];
  return label;
}
export function gameScore(l: L, mode: number, same: number, percent: number) {
  const c = copy(l);
  return mode
    ? c.same + " · " + same + "/" + mode + " (" + percent + "%)"
    : c.you;
}
export function titleScore(l: L, name: string | undefined, isMixed: boolean) {
  const t = language(l);
  return name
    ? (isMixed ? t("Mixed style", "混合打法", "混合打法") + " · " : "") + name
    : t("Balanced", "均衡", "均衡");
}
export function speedScore(
  l: L,
  median: number | null,
  seconds: number,
  rate: number,
) {
  return median === null
    ? seconds + " s · " + rate.toFixed(2) + " CPS"
    : language(l)("Median", "中位数", "中位數") + " " + median + " ms";
}
