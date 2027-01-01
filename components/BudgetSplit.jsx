"use client"

import React from "react";
import {useState} from "react"
const friends = ["You", "Melanie", "Shaheed", "Karen"];
const categories = [
  {
    name: "Stay",
    price: 600,
    participants: ["You", "Melanie", "Shaheed", "Karen"],
  },
  {
    name: "Food",
    price: 360,
    participants: ["You", "Melanie", "Shaheed", "Karen"],
  },
  {
    name: "Travel",
    price: 240,
    participants: ["You", "Melanie", "Shaheed", "Karen"],
  },
  {
    name: "Entertainment",
    price: 360,
    participants: ["You", "Melanie", "Shaheed", "Karen"],
  },
];
function getShare(category, friend) {
  if (category.participants.includes(friend)) {
    return category.price / category.participants.length;
  }
  return 0;
}
function getTotal(person) {
  let sum = 0;
  for (const category of categories) {
    sum += getShare(category, person);
  }
  return sum;
}

const BudgetSplit = () => {
  const [selected,setSelected] = useState("You");
  return (
    <div>
      <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-[14px] border-[1.5px] border-[#1d222d] bg-white tabular-nums">
        <thead>
          <tr className=" bg-blue-100">
            <th className="bg-[#e2e9f3] border-b-[1.5px] border-[#1d222d] pl-4 pr-2 text-left font-bold">Person</th>
            <th className="bg-[#e2e9f3] border-b-[1.5px] border-[#1d222d] pl-4 pr-2 text-left  font-bold">Stay</th>
            <th className="bg-[#e2e9f3] border-b-[1.5px] border-[#1d222d] pl-4 pr-2 text-left  font-bold">Food</th>
            <th className="bg-[#e2e9f3] border-b-[1.5px] border-[#1d222d] pl-4 pr-2 text-left  font-bold">Travel</th>
            <th className="bg-[#e2e9f3] border-b-[1.5px] border-[#1d222d] pl-4 pr-2 text-left  font-bold">Entertainment</th>
            <th className="bg-[#e2e9f3] border-b-[1.5px] border-[#1d222d] pl-4 pr-2 text-left  font-bold">Total</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {friends.map((friend) => (
            <tr key={friend}>
              <th scope="row" className="border-b border-[#c9c8c4] py-2.5 pl-4 pr-2 text-left font-semibold">{friend}</th>
              {categories.map((category) => (
                <td className="border-b border-[#c9c8c4] px-1 py-2.5 text-center"key={category.name}>
                  <button className="w-full max-w-[76px] min-h-11 rounded-[10px] border-[1.5px] border-[#1d222d] bg-white font-semibold">{getShare(category, friend)}</button>
                </td>
              ))}
              <td className="border-b border-[#c9c8c4] py-2.5 pl-1 pr-4 text-right text-lg font-bold">{getTotal(friend)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BudgetSplit;
