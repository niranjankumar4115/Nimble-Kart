import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const countries = [
  "United States",
  "India",
  "United Kingdom",
  "Canada",
  "Australia",
];

const PaymentPage = () => {
  const [form, setForm] = useState({
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardName: "",
    country: countries[0],
    zip: "",
  });

  const [status, setStatus] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePay = (e) => {
    e.preventDefault();

    for (let key of ["email", "cardNumber", "expiry", "cvv", "cardName", "country", "zip"]) {
      if (!form[key]) {
        setStatus("Please fill all fields");
        return;
      }
    }

    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    const newOrder = {
      id: Date.now(),
      date: new Date().toISOString(),
      form,
      products: cartItems,
    };

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");
    setStatus("Payment Successful! Thank you for your purchase.");

    setTimeout(() => navigate("/order-confirmation"), 2000);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <form className="card p-4 shadow" style={{ width: 370 }} onSubmit={handlePay}>
        {/* form fields */}
        {/* ... as you wrote ... */}
      </form>
      {status && <div className="mt-3 text-center text-success fw-bold">{status}</div>}
    </div>
  );
};

export default PaymentPage;
