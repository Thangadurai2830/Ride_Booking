import React, { useState } from "react";

/**
 * PaymentOptions component
 * Allows user to select and enter payment method details.
 * Props:
 *   onPayment: function({ method, details }) => void
 *   amount: number (optional)
 */

const paymentMethods = [
  { value: "card", label: "Credit/Debit Card" },
  { value: "upi", label: "UPI" },
  { value: "wallet", label: "Wallet" },
  { value: "cash", label: "Cash" },
];

export default function PaymentOptions({ onPayment, amount }) {
  const [selected, setSelected] = useState(paymentMethods[0].value);
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handlePayment = e => {
    e.preventDefault();
    if (
      (selected === "card" && details.length < 12) ||
      (selected === "upi" && !details.includes("@")) ||
      (selected === "wallet" && details.length < 4)
    ) {
      setError("Please enter valid payment details.");
      setSuccess(false);
      return;
    }
    setError("");
    setSuccess(true);
    if (onPayment) {
      onPayment({ method: selected, details });
    }
  };

  return (
    <form
      className="bg-white rounded shadow p-6 max-w-md mx-auto flex flex-col gap-4"
      onSubmit={handlePayment}
    >
      <h2 className="text-lg font-bold text-blue-700 mb-2">Choose Payment Option</h2>
      {typeof amount === "number" && (
        <div className="mb-2 text-gray-700">
          <span className="font-medium">Amount to Pay: </span>
          <span className="text-green-600 font-semibold">₹{amount.toFixed(2)}</span>
        </div>
      )}

      <div>
        <label className="block text-gray-700 mb-1" htmlFor="payment-method">
          Payment Method
        </label>
        <select
          id="payment-method"
          value={selected}
          onChange={e => {
            setSelected(e.target.value);
            setDetails("");
            setError("");
            setSuccess(false);
          }}
          className="border rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500"
        >
          {paymentMethods.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Conditional input for each payment type */}
      {selected === "card" && (
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="card-num">
            Card Number
          </label>
          <input
            id="card-num"
            type="text"
            inputMode="numeric"
            pattern="\d*"
            maxLength={16}
            placeholder="Enter 12-16 digit card number"
            value={details}
            onChange={e => setDetails(e.target.value.replace(/\D/g, ""))}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500"
            required
          />
        </div>
      )}

      {selected === "upi" && (
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="upi-id">
            UPI ID
          </label>
          <input
            id="upi-id"
            type="text"
            placeholder="Enter UPI ID (e.g. example@upi)"
            value={details}
            onChange={e => setDetails(e.target.value)}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500"
            required
          />
        </div>
      )}

      {selected === "wallet" && (
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="wallet-id">
            Wallet ID / Mobile Number
          </label>
          <input
            id="wallet-id"
            type="text"
            placeholder="Enter wallet ID or mobile number"
            value={details}
            onChange={e => setDetails(e.target.value)}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500"
            required
          />
        </div>
      )}

      {selected === "cash" && (
        <div className="text-green-700 font-medium py-2">
          Please pay cash directly to the driver at the end of your ride.
        </div>
      )}

      {error && <div className="text-red-600 text-sm">{error}</div>}
      {success && (
        <div className="text-green-600 text-sm">Payment option submitted successfully!</div>
      )}

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        disabled={success}
      >
        {selected === "cash" ? "Confirm Cash Payment" : "Pay Now"}
      </button>
    </form>
  );
}