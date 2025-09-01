import React from "react";

function CustomerList({ customers }) {
  return (
    <ul className="list">
      {customers.map((c) => (
        <li key={c.id} className="list-item">
          <span>{c.name}</span> <span>({c.email})</span>
        </li>
      ))}
    </ul>
  );
}

export default CustomerList;
