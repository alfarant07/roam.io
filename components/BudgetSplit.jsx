import React from "react";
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
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Person</th>
            <th>Stay</th>
            <th>Food</th>
            <th>Travel</th>
            <th>Entertainment</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {friends.map((friend) => (
            <tr key={friend}>
              <th scope="row">{friend}</th>
              {categories.map((category) => (
                <td key={category.name}>
                  <button>{getShare(category, friend)}</button>
                </td>
              ))}
              <td>{getTotal(friend)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BudgetSplit;
