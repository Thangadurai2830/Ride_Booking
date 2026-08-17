import React, { useContext } from "react";
import { NotificationContext } from "../contexts/NotificationContext";

/**
 * Notification (Toast) component using Tailwind CSS.
 * Displays messages for success, error, info, or warning.
 *
 * Usage (with context):
 * - To show a notification: call showNotification({type, message})
 * - Types: "success", "error", "info", "warning"
 */
const typeStyles = {
  success: "bg-green-500 text-white",
  error: "bg-red-500 text-white",
  info: "bg-blue-500 text-white",
  warning: "bg-yellow-400 text-gray-800",
};

const Notification = () => {
  const { notification, hideNotification } = useContext(NotificationContext);

  if (!notification || !notification.message) return null;

  return (
    <div
      className={`fixed top-5 right-5 z-50 px-4 py-2 rounded shadow-lg flex items-center space-x-3 transition-all duration-300 ${typeStyles[notification.type] || "bg-gray-700 text-white"}`}
      role="alert"
    >
      {/* Icon (simple emoji for each type, or swap for SVG) */}
      <span>
        {notification.type === "success" && "✅"}
        {notification.type === "error" && "❌"}
        {notification.type === "info" && "ℹ️"}
        {notification.type === "warning" && "⚠️"}
      </span>
      <span className="font-medium">{notification.message}</span>
      <button
        onClick={hideNotification}
        className="ml-2 text-white text-lg font-bold focus:outline-none"
        aria-label="Close"
      >
        &times;
      </button>
    </div>
  );
};

export default Notification;