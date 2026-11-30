import { missingInterest } from "@/content/career94/interest-readings.zh-CN";
import { displayScore, interests, interestRules, RIASEC_DIMENSIONS, type BaseReport } from "./model";
import ui from "./result.module.css";

export function InterestBars({ interest, showMissingObservation }: Pick<BaseReport, "interest"> & { showMissingObservation?: boolean }) {
  return <div className={ui.stack} data-interest-bars>
    {RIASEC_DIMENSIONS.map(code => {
      const score = interest[code];
      return <div className={ui.interestRow} key={code} data-axis={code}>
        <b className={ui.code}>{code}</b><span>{interests[code][1]}<small>{interests[code][0]}</small></span>
        {score == null ? <span className={ui.missing}>{missingInterest.label}
          {showMissingObservation && <span className={ui.missingObservation}>{missingInterest.observation}</span>}
        </span> :
          <><span className={ui.track} aria-hidden="true"><i style={{ width: `${displayScore(score)}%` }} /></span><strong>{displayScore(score)}</strong></>}
      </div>;
    })}
    <p className={ui.subtle}>0–100 分是题本内自评转换分。{interestRules}</p>
  </div>;
}
