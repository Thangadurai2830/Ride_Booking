import React, { useState } from "react";

/**
 * RatingReview component
 * Allows users to submit star rating and a text review for a ride, driver, or service.
 * Props:
 *   onSubmit: function({ rating, review }) => void
 *   target: string (optional, e.g., "Ride", "Driver", "Service")
 */
export default function RatingReview({ onSubmit, target = "Ride" }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    if (rating < 1) {
      setError("Please select a rating.");
      setSuccess(false);
      return;
    }
    if (review.trim().length < 5) {
      setError("Please write a review (at least 5 characters).");
      setSuccess(false);
      return;
    }
    setError("");
    setSuccess(true);
    if (onSubmit) {
      onSubmit({ rating, review });
    }
  };

  return (
    <form
      className="bg-white rounded shadow p-6 max-w-md mx-auto flex flex-col gap-4"
      onSubmit={handleSubmit}
    >
      <h2 className="text-lg font-bold text-blue-700 mb-2">
        Rate your {target}
      </h2>
      {/* Star Rating */}
      <div className="flex items-center gap-1 mb-2">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type="button"
            className="focus:outline-none"
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(star)}
            aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
          >
            <svg
              className={`h-8 w-8 transition ${
                (hover || rating) >= star ? "text-yellow-400" : "text-gray-300"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 15.27L16.18 18l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 3.73L3.82 18z" />
            </svg>
          </button>
        ))}
      </div>
      {/* Text Review */}
      <div>
        <label htmlFor="review" className="block text-gray-700 mb-1">
          Write a Review
        </label>
        <textarea
          id="review"
          rows={4}
          value={review}
          onChange={e => setReview(e.target.value)}
          placeholder={`Share your experience about this ${target}...`}
          className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500 resize-none"
          required
        />
      </div>
      {/* Error / Success */}
      {error && <div className="text-red-600 text-sm">{error}</div>}
      {success && (
        <div className="text-green-600 text-sm">
          Thank you for your feedback!
        </div>
      )}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        disabled={success}
      >
        Submit Review
      </button>
    </form>
  );
}