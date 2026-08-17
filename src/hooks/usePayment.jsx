import { useState, useCallback } from "react";

/**
 * usePayment - Custom hook for Razorpay payment integration.
 *
 * Usage:
 *   const { pay, loading, error } = usePayment();
 *   pay({ amount, currency, name, email, contact, onSuccess, onFailure });
 *
 * Provides:
 *   pay: function to initiate Razorpay payment
 *   loading: boolean (payment in progress)
 *   error: string|null (error message)
 */
export default function usePayment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load Razorpay script dynamically
  const loadRazorpayScript = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (window.Razorpay) {
        return resolve(true);
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => reject("Razorpay SDK failed to load.");
      document.body.appendChild(script);
    });
  }, []);

  /**
   * pay - Initiates Razorpay payment
   * @param {object} params
   *   amount: number (in paise, e.g. 50000 for ₹500)
   *   currency: string (e.g. "INR")
   *   name: string (business name)
   *   email: string (customer email)
   *   contact: string (customer phone)
   *   orderId: string (Razorpay order_id, recommended)
   *   onSuccess: function(response)
   *   onFailure: function(error)
   */
  const pay = useCallback(
    async ({
      amount,
      currency = "INR",
      name,
      email,
      contact,
      orderId,
      onSuccess,
      onFailure,
      description = "",
      prefill = {},
      ...rest
    }) => {
      setLoading(true);
      setError(null);

      try {
        await loadRazorpayScript();

        // Options for Razorpay checkout
        const options = {
          key: rest.key || process.env.REACT_APP_RAZORPAY_KEY_ID,
          amount: amount,
          currency: currency,
          name: name,
          description: description,
          order_id: orderId,
          handler: function (response) {
            setLoading(false);
            if (onSuccess) onSuccess(response);
          },
          prefill: {
            email: email,
            contact: contact,
            ...prefill,
          },
          theme: {
            color: rest.themeColor || "#0a5fff",
          },
          modal: {
            ondismiss: () => {
              setLoading(false);
              if (onFailure) onFailure("Payment Cancelled");
            },
          },
        };

        const razorpay = new window.Razorpay(options);

        razorpay.on("payment.failed", function (response) {
          setLoading(false);
          setError(response.error.description || "Payment failed");
          if (onFailure) onFailure(response.error);
        });

        razorpay.open();
      } catch (err) {
        setLoading(false);
        setError(typeof err === "string" ? err : "Payment initialization failed");
        if (onFailure) onFailure(err);
      }
    },
    [loadRazorpayScript]
  );

  return { pay, loading, error };
}