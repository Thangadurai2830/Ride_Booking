import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

/**
 * useAuth - Custom hook for authentication logic.
 * Provides:
 *   user: object|null
 *   token: string|null
 *   isAuthenticated: boolean
 *   login: (userInfo, token) => void
 *   logout: () => void
 */
export default function useAuth() {
  // Access AuthContext
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}