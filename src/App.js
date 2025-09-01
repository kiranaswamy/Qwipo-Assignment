import React, { useState, useEffect } from "react";
import CustomerForm from "./components/CustomerForm";
import CustomerList from "./components/CustomerList";
import "./App.css";

function App() {
  const [customers, setCustomers] = useState([]);

  // Fetch customers
  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/customers");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      console.error("❌ Error fetching customers:", err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Customer Management</h1>
      <CustomerForm onCustomerAdded={fetchCustomers} />
      <CustomerList customers={customers} />
    </div>
  );
}

export default App;
