"use client";
import React from "react";
import { useState } from "react";
const OPTIONS = ["You", "Melanie", "Shaheed", "Karen", "Everyone"];
const OptionsGroup = () => {
  const [selected, setSelected] = useState(OPTIONS[0]);
  return (
    <ul className="flex flex-wrap gap-3 p-2">
      {OPTIONS.map((name) => {
        const isSelected = selected === name;
        return(
        <li key={name}>
          <button
            type="button"
            onClick={()=>setSelected(name)}

            className={`cursor-pointer rounded-full border px-6 py-2 transition-colors ${
              isSelected? "border-cyan-700 bg-cyan-700 text-white"
              : "bg-[#faf8f1] hover:bg-cyan-700"
            }`}
          >
            {name}
          </button>
        </li>
        );
      })}
    </ul>
  );
};

export default OptionsGroup;
