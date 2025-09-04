"use client";
import { useState } from "react";
const ranges = ["3d","7d","10d","30d"];
export default function FilterBar({ onChange }:{ onChange: (r:string)=>void }) {
  const [active, setActive] = useState("7d");
  return (
    <div className="flex gap-2 flex-wrap">
      {ranges.map(r => (
        <button
          key={r}
          onClick={() => { setActive(r); onChange(r); }}
          className={`btn ${active===r ? "btn-primary" : ""}`}
        >
          {r.replace("d"," Days")}
        </button>
      ))}
    </div>
  );
}
