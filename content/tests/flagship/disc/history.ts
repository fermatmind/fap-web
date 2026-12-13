import type { EvidenceTimeline } from "../editorial";

const archive = "https://www.discprofiles4u.com/app/uploads/2023/07/History-of-DiSC-Excerpt.pdf";
const history = "https://www.disc-partners.com/documents/Everything-DiSC-resources-historyofdisc-timeline.pdf";

export function discHistory(events: readonly [string, string, string, string, string, string]): EvidenceTimeline["nodes"] {
  return [1928, 1956, 1994, 2009, 2011, 2017].map((year, i) => ({
    year, title: events[i], text: events[i],
    source: {
      label: ["W. M. Marston", "W. V. Clarke", "PPS 2800", "Comparison Reports", "Work of Leaders", "Productive Conflict"][i],
      href: i < 2 ? archive : history,
    },
  }));
}

export const historyLink = (label: string) => ({ label, href: history });
