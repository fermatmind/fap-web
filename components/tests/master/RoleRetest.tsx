"use client";

import { useState } from "react";
import styles from "./changeGuide.module.css";

export function RoleRetest({entries,prompt="选一个原型，看看两次分数和可能的解释"}:{prompt?:string;entries:Record<string,readonly [number,number,string]>}) {
  const roles=Object.entries(entries);
  const [selected,select]=useState(0);
  return <div className={styles.readings} data-role-readings="true">
    <strong>{prompt}</strong>
    <div>{roles.map(([name,[before,after]],index)=>
      <button type="button" key={name} aria-pressed={index===selected} aria-controls="role-reading" onClick={()=>select(index)}>
        <b>{before} → {after}</b>{name}
      </button>
    )}</div>
    <p id="role-reading" aria-live="polite"><strong>{roles[selected][0]} · </strong>{roles[selected][1][2]}</p>
  </div>;
}
