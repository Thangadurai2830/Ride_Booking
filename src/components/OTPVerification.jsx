import React, { useState } from "react";

/**
 * OTPVerification component
 * For secure login or ride verification using OTP (One Time Password).
 * Props:
 *   onVerify: function(otp) => void
 *   onResend: () => void (optional)
 *   phone: string (optional)
 */
export default function OTPVerification({ onVerify, onResend, phone }) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Handles OTP input change
  const handleChange = e => {
    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6)); // Only digits, max 6 chars
    setError("");
  };

  // Handles OTP form submit
  const handleSubmit = async e => {
    e.preventDefault();
    if (otp.length < 4) {
      setError("Please enter a valid 4-6 digit OTP.");
      return;
    }
    setLoading(true);
    try {
      if (onVerify) {
        await onVerify(otp);
        setSuccess(true);
        setError("");
      }
    } catch (e) {
      setError("Invalid OTP. Please try again.");
    }
    setLoading(false);
  };

  // Handles resend OTP
  const handleResend = () => {
    if (onResend) {
      onResend();
      setSuccess(false);
      setError("");
      setOtp("");
    }
  };

  return (
    <form
      className="bg-white rounded shadow p-6 max-w-sm mx-auto flex flex-col gap-4"
      onSubmit={handleSubmit}
    >
      <h2 className="text-lg font-semibold text-blue-700 mb-2">
        OTP Verification
      </h2>
      <p className="text-gray-700 text-sm mb-2">
        {phone
          ? `Enter the OTP sent to ${phone}.`
          : "Enter the OTP sent to your mobile number."}
      </p>
      <input
        type="text"
        inputMode="numeric"
        pattern="\d*"
        maxLength={6}
        value={otp}
        onChange={handleChange}
        placeholder="Enter OTP"
        className="border border-gray-300 rounded px-4 py-2 w-full text-center tracking-widest text-lg focus:outline-none focus:border-blue-500"
        disabled={loading || success}
        required
      />
      {error && (
        <div className="text-red-600 text-sm mb-2">{error}</div>
      )}
      {success && (
        <div className="text-green-600 text-sm mb-2">OTP Verified Successfully!</div>
      )}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        disabled={loading || success}
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>
      <button
        type="button"
        className="text-blue-600 underline text-sm"
        onClick={handleResend}
        disabled={loading}
      >
        Resend OTP
      </button>
    </form>
  );
}