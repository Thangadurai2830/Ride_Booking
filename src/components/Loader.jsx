import React from "react";

/**
 * Loader component using Tailwind CSS
 * Shows a spinner and optional loading text.
 *
 * Props:
 * - text: Optional loading message below spinner
 */
const Loader = ({ text = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center min-h-[120px]">
    <div
      className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600 mb-3"
      aria-label="Loading"
    />
    {text && <div className="text-base text-gray-600">{text}</div>}
  </div>
);

export default Loader;