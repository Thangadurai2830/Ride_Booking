import React, { useState } from "react";

/**
 * RideTypeSelector component
 * Lets user select the type of ride (e.g., Standard, Pool, Outstation, etc.)
 * Props:
 *   onSelect: function(rideType) => void
 *   initialType: string (optional)
 */
const RIDE_TYPES = [
  {
    value: "standard",
    label: "Standard",
    description: "Quick and comfortable ride for everyday travel.",
    icon: "🚗",
  },
  {
    value: "pool",
    label: "Pool",
    description: "Share your ride and save money.",
    icon: "🤝",
  },
  {
    value: "outstation",
    label: "Outstation",
    description: "Long distance travel between cities.",
    icon: "🛣️",
  },
  {
    value: "premium",
    label: "Premium",
    description: "Luxury cars for a premium experience.",
    icon: "🚙",
  },
];

export default function RideTypeSelector({ onSelect, initialType = "standard" }) {
  const [selected, setSelected] = useState(initialType);

  const handleSelect = (type) => {
    setSelected(type);
    if (onSelect) onSelect(type);
  };

  return (
    <div className="bg-white rounded shadow p-6 max-w-md mx-auto">
      <h2 className="text-lg font-bold text-blue-700 mb-4">Select Ride Type</h2>
      <div className="grid grid-cols-1 gap-4">
        {RIDE_TYPES.map((ride) => (
          <button
            key={ride.value}
            type="button"
            onClick={() => handleSelect(ride.value)}
            className={`flex items-center gap-3 p-4 rounded border transition
              ${
                selected === ride.value
                  ? "border-blue-600 bg-blue-50 shadow"
                  : "border-gray-200 bg-white"
              }
              hover:border-blue-400 hover:bg-blue-100`}
            aria-pressed={selected === ride.value}
          >
            <span className="text-2xl">{ride.icon}</span>
            <div className="flex flex-col text-left">
              <span className="font-semibold text-base">{ride.label}</span>
              <span className="text-gray-600 text-sm">{ride.description}</span>
            </div>
            {selected === ride.value && (
              <span className="ml-auto text-blue-600 font-bold">✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}