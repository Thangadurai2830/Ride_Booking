import React, { createContext, useContext, useState, useEffect } from "react";

// Create and export the AuthContext
export const AuthContext = createContext();

// Custom hook for easy use
export function useAuth() {
  return useContext(AuthContext);
}

/**
 * AuthProvider
 * Wrap your app with this provider to share authentication state.
 *
 * Provides:
 *   user: object|null (user info)
 *   isAuthenticated: boolean
 *   login: (userInfo, authToken) => void
 *   logout: () => void
 *   token: string|null
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Load user/token from localStorage on mount (persist session)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  // Save to localStorage when user or token changes
  useEffect(() => {
    if (user && token) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }
  }, [user, token]);

  // Login function
  const login = (userInfo, authToken) => {
    setUser(userInfo);
    setToken(authToken);
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}