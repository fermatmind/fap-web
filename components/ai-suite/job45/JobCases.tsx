import { HistoryCases } from "@/components/tests/master/HistoryCases";
import type { ComponentProps } from "react";

type Task = readonly [string,string,string,string];
type Props = Omit<ComponentProps<typeof HistoryCases>, "children"> & {
  locale:"zh-TW"|"en";
  columns:Task;
  caption:string;
  rows:Record<string,Task>;
  jobs:readonly (readonly string[])[];
};

export function JobCases({locale,columns,caption,rows,jobs,...props}:Props){
  return <HistoryCases {...props}>
    <div className="r5-table">
      <table aria-label={caption}>
        <thead><tr>{columns.map(col => <th key={col} scope="col">{col}</th>)}</tr></thead>
        <tbody>{jobs.map(([,,,,path]) => {
          const [name,...steps]=rows[path];
          return <tr key={path}>
            <th scope="row"><a href={`/${locale}/career/jobs/${path}`}>{name} ↗</a></th>
            {steps.map((cell,index) => <td key={columns[index+1]}><b>{columns[index+1]}</b>{cell}</td>)}
          </tr>;
        })}</tbody>
      </table>
    </div>
  </HistoryCases>;
}
