import React, { useState } from "react";

function CustomerForm({ onCustomerAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const addCustomer = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error("Failed to add customer");
      await res.json();
      setName("");
      setEmail("");
      onCustomerAdded();
    } catch (err) {
      console.error("❌ Error adding customer:", err);
    }
  };

  return (
    <form className="form" onSubmit={addCustomer}>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default CustomerForm;
