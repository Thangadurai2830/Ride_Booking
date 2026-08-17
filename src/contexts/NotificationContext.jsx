import React, { createContext, useContext, useState, useCallback } from "react";

// Create and export the NotificationContext
export const NotificationContext = createContext();

/**
 * useNotification
 * Custom hook for accessing notification context.
 */
export function useNotification() {
  return useContext(NotificationContext);
}

/**
 * NotificationProvider
 * Provides global notification (toast/alert) management.
 *
 * Provides:
 *   notifications: array of { id, type, message }
 *   showNotification: (message, type) => void
 *   removeNotification: (id) => void
 *
 * Types: "success", "error", "info", "warning"
 */
export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  // Add new notification
  const showNotification = useCallback((message, type = "info", duration = 3000) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 5);
    const notification = { id, type, message };
    setNotifications((prev) => [...prev, notification]);
    // Auto-remove after duration
    setTimeout(() => removeNotification(id), duration);
  }, [setNotifications]);

  // Remove notification by id
  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, [setNotifications]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        showNotification,
        removeNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}