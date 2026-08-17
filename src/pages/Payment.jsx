import React, { useState } from "react";

export default function Payment() {
  const [amount, setAmount] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // Simulate Razorpay payment flow
  const handlePayment = (e) => {
    e.preventDefault();
    setPaymentStatus("");
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setPaymentStatus("Please enter a valid amount.");
      return;
    }
    setLoading(true);

    // Simulate Razorpay API call
    setTimeout(() => {
      setLoading(false);
      setPaymentStatus("Payment successful! Thank you for your ride.");
      setAmount("");
    }, 1800);
  };

  return (
    <div className="payment-page" style={{ maxWidth: 400, margin: "2rem auto", padding: "2rem", boxShadow: "0 2px 8px #eee", borderRadius: "8px" }}>
      <h2 style={{ textAlign: "center" }}>Payment</h2>
      <form onSubmit={handlePayment} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div>
          <label htmlFor="amount">Amount (₹):</label>
          <input
            type="number"
            min="1"
            name="amount"
            id="amount"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setPaymentStatus("");
            }}
            required
            style={{ width: "100%", padding: "0.5rem", borderRadius: "4px" }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#1976d2",
            color: "#fff",
            padding: "0.75rem",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: "bold",
          }}
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
        {paymentStatus && (
          <div style={{ color: paymentStatus.includes("successful") ? "green" : "red", marginTop: "0.5rem" }}>
            {paymentStatus}
          </div>
        )}
      </form>
      <div style={{ marginTop: "1.5rem", textAlign: "center", color: "#555" }}>
        <p>
          Payments are processed securely via Razorpay. For support, visit the <a href="/help" style={{ color: "#1976d2", textDecoration: "underline" }}>Help page</a>.
        </p>
      </div>
    </div>
  );
}