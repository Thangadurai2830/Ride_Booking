import React, { useState } from "react";

/**
 * LocationForm component
 * Used for inputting pickup and drop locations.
 * Props:
 *   onSubmit: function({ pickup, drop }) => void
 *   initialPickup: string (optional)
 *   initialDrop: string (optional)
 */
export default function LocationForm({
  onSubmit,
  initialPickup = "",
  initialDrop = "",
}) {
  const [pickup, setPickup] = useState(initialPickup);
  const [drop, setDrop] = useState(initialDrop);
  const [error, setError] = useState("");

  // Handles form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pickup.trim() || !drop.trim()) {
      setError("Both pickup and drop locations are required.");
      return;
    }
    setError("");
    if (onSubmit) {
      onSubmit({ pickup, drop });
    }
  };

  return (
    <form
      className="bg-white rounded shadow p-4 flex flex-col gap-4 max-w-md w-full mx-auto"
      onSubmit={handleSubmit}
    >
      <h2 className="text-lg font-semibold text-blue-700 mb-2">
        Enter Your Ride Details
      </h2>
      <div>
        <label className="block text-gray-700 mb-1" htmlFor="pickup">
          Pickup Location
        </label>
        <input
          id="pickup"
          type="text"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          placeholder="Enter pickup location"
          className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500"
          required
        />
      </div>
      <div>
        <label className="block text-gray-700 mb-1" htmlFor="drop">
          Drop Location
        </label>
        <input
          id="drop"
          type="text"
          value={drop}
          onChange={(e) => setDrop(e.target.value)}
          placeholder="Enter drop location"
          className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500"
          required
        />
      </div>
      {error && (
        <div className="text-red-600 text-sm mb-2">{error}</div>
      )}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Search Ride
      </button>
    </form>
  );
}