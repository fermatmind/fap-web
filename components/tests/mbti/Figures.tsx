import { landingPortraits } from "@/content/tests/iq-master/entries/media";
import type { Copy, Language } from "./copy";
import Image from "next/image";
// Erford et al. (2025), Table 5. Use the percentages as published for both columns.
const samples = [
  ["INTJ", 2.1, 6.9],
  ["INTP", 3.3, 5.5],
  ["ENTJ", 1.8, 6.2],
  ["ENTP", 3.2, 6.0],
  ["INFJ", 1.5, 3.3],
  ["INFP", 4.4, 5.3],
  ["ENFJ", 2.5, 4.3],
  ["ENFP", 8.1, 8.6],
  ["ISTJ", 11.6, 16.2],
  ["ISFJ", 13.8, 5.8],
  ["ESTJ", 8.7, 11.3],
  ["ESFJ", 12.3, 5.5],
  ["ISTP", 5.4, 4.5],
  ["ISFP", 8.8, 2.8],
  ["ESTP", 4.3, 4.1],
  ["ESFP", 8.5, 3.3],
] as const;

function getPortraits(t: Copy["figures"]) {
  return {
    INTJ: [t.intjName, t.intjStory],
    INTP: [t.intpName, t.intpStory],
    ENTJ: [t.entjName, t.entjStory],
    ENTP: [t.entpName, t.entpStory],
    INFJ: [t.infjName, t.infjStory],
    INFP: [t.infpName, t.infpStory],
    ENFJ: [t.enfjName, t.enfjStory],
    ENFP: [t.enfpName, t.enfpStory],
    ISTJ: [t.istjName, t.istjStory],
    ISFJ: [t.isfjName, t.isfjStory],
    ESTJ: [t.estjName, t.estjStory],
    ESFJ: [t.esfjName, t.esfjStory],
    ISTP: [t.istpName, t.istpStory],
    ISFP: [t.isfpName, t.isfpStory],
    ESTP: [t.estpName, t.estpStory],
    ESFP: [t.esfpName, t.esfpStory],
  };
}
export function getGroups(t: Copy["figures"]) {
  return [t.nt, t.nf, t.sj, t.sp];
}
export function Atlas({ lang, t }: { lang: Language; t: Copy["figures"] }) {
  const portraits = getPortraits(t);
  const groups = getGroups(t);
  return groups.map((name, g) => (
    <div key={name} data-cluster={g}>
      <h3>{name}</h3>
      <div className="fm-mbti-main-grid">
        {samples.slice(g * 4, g * 4 + 4).map(([code, pct]) => {
          const [role, line] = portraits[code];
          const slug = code.toLowerCase();
          return (
            <article key={code}>
              <div>
                <Image
                  unoptimized
                  width={108}
                  height={108}
                  src={landingPortraits.mbti.src(code)} alt={landingPortraits.mbti.alt}
                />
                <small>{pct}%</small>
              </div>
              <strong>
                <a className="fm-mbti-main-typeLink" href={`/${lang}/personality/${slug}`}>
                  {code} · {role}
                </a>
              </strong>
              <p>{line}</p>
            </article>
          );
        })}
      </div>
    </div>
  ));
}
export function Letters({ axis }: { axis: string }) {
  return (
    <span className="fm-mbti-main-letters">
      <b>{axis[0]}</b> / <b>{axis[1]}</b>
    </span>
  );
}
export function Distribution({ t }: { t: Copy["figures"] }) {
  return (
    <>
      <div className="fm-mbti-main-facts">
        <div>
          {t.lowest}
          <b>1.5%</b>
        </div>
        <div>
          {t.highest}
          <b>13.8%</b>
        </div>
        <div>
          {t.largest}{" "}
          <b>
            +4.8 <small>{t.points}</small>
          </b>
        </div>
      </div>
      <table className="fm-mbti-main-chart">
        <caption>
          {t.national}
          <strong>{t.pooled}</strong>
        </caption>
        <thead>
          <tr>
            {[t.type, t.distribution, t.nationalLabel, t.pooledLabel].map(
              (x) => (
                <th scope="col" key={x}>
                  {x}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {[...samples]
            .sort((a, b) => a[1] - b[1])
            .map(([code, a, b]) => (
              <tr key={code}>
                <th scope="row">{code}</th>
                <td>
                  <div aria-hidden>
                    <i style={{ width: (a / 18) * 100 + "%" }} />
                    <b style={{ left: (b / 18) * 100 + "%" }} />
                  </div>
                </td>
                <td>{a.toFixed(1)}%</td>
                <td>{b.toFixed(1)}%</td>
              </tr>
            ))}
        </tbody>
      </table>
    </>
  );
}
export function Spectrum({ scores }: { scores?: (number | undefined)[] }) {
  const axes = [
    ["E", "I", 66],
    ["S", "N", 30],
    ["T", "F", 41],
    ["J", "P", 44],
    ["A", "T", 60],
  ] as const;
  return (
    <ul className="fm-mbti-main-spectrum">
      {axes.map(([l, r, fallback], index) => {
        const n = scores ? scores[index] : fallback;
        if (n === undefined) return null;
        return (
          <li key={l}>
            <span>
              {l} {n}%
            </span>
            <div>
              <i style={{ left: n + "%" }} />
            </div>
            <span>
              {100 - n}% {r}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
