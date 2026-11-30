"use client";
import { useState } from "react";
import { steps } from "@/lib/data";
export default function ProcessTabs() {
  const [i, setI] = useState(0);
  const [t, d, chips] = steps[i];
  return (
    <div>
      <div className="ptabs" role="tablist">
        {steps.map(([title], n) => (
          <button key={title} role="tab" aria-selected={n === i} className={"ptab" + (n === i ? " on" : "")} onClick={() => setI(n)}>{title}</button>
        ))}
      </div>
      <div className="ppanel" role="tabpanel">
        <p className="eyebrow">Step {String(i + 1).padStart(2, "0")}</p>
        <h3>{t}</h3>
        <p>{d}</p>
        <ul className="pchips">{chips.map((c) => <li key={c}><span>✓</span>{c}</li>)}</ul>
      </div>
    </div>
  );
}