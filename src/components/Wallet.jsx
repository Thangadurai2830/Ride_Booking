import React, { useState } from "react";

/**
 * Wallet component
 * Displays user's wallet balance, transaction history, and recharge option.
 * Props:
 *   initialBalance: number (optional, default: 0)
 *   transactions: array of { id, date, amount, type, description } (optional)
 *   onRecharge: function(amount) => void (optional)
 */
const dummyTransactions = [
  {
    id: "t1",
    date: "2025-07-25",
    amount: 200,
    type: "credit",
    description: "Wallet Recharge",
  },
  {
    id: "t2",
    date: "2025-07-25",
    amount: 50,
    type: "debit",
    description: "Ride Payment",
  },
  {
    id: "t3",
    date: "2025-07-20",
    amount: 100,
    type: "credit",
    description: "Referral Bonus",
  },
];

export default function Wallet({
  initialBalance = 0,
  transactions = dummyTransactions,
  onRecharge,
}) {
  const [balance, setBalance] = useState(
    initialBalance ||
      dummyTransactions.reduce(
        (acc, tx) =>
          tx.type === "credit" ? acc + tx.amount : acc - tx.amount,
        0
      )
  );
  const [rechargeAmount, setRechargeAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRecharge = (e) => {
    e.preventDefault();
    const amount = parseInt(rechargeAmount, 10);
    if (isNaN(amount) || amount < 10) {
      setError("Please enter a valid amount (minimum ₹10).");
      setSuccess("");
      return;
    }
    setBalance((prev) => prev + amount);
    setError("");
    setSuccess(`₹${amount} added successfully!`);
    setRechargeAmount("");
    if (onRecharge) onRecharge(amount);
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded shadow p-6 my-8 flex flex-col gap-6">
      <h2 className="text-2xl font-bold mb-2 text-blue-700">Wallet</h2>
      {/* Balance */}
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-gray-700">Current Balance</span>
        <span className="text-green-600 font-bold text-xl">₹{balance.toFixed(2)}</span>
      </div>
      {/* Recharge */}
      <form className="flex gap-2 items-center mb-2" onSubmit={handleRecharge}>
        <input
          type="number"
          min={10}
          step={10}
          placeholder="Recharge amount (₹)"
          value={rechargeAmount}
          onChange={(e) => setRechargeAmount(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-32 focus:outline-none focus:border-blue-500"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Recharge
        </button>
      </form>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      {success && <div className="text-green-600 text-sm">{success}</div>}
      {/* Transaction History */}
      <div>
        <h3 className="font-semibold mb-2 text-gray-800">Transaction History</h3>
        <div className="divide-y divide-gray-200">
          {transactions && transactions.length > 0 ? (
            transactions.map((tx) => (
              <div key={tx.id} className="py-2 flex justify-between items-center">
                <div>
                  <div className="font-medium text-gray-700">
                    {tx.type === "credit" ? "+" : "-"}₹{tx.amount}
                  </div>
                  <div className="text-xs text-gray-500">
                    {tx.description}
                  </div>
                </div>
                <div className="text-xs text-gray-400">{tx.date}</div>
              </div>
            ))
          ) : (
            <div className="py-4 text-gray-500 text-center">No transactions yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}