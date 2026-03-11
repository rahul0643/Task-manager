// AuthContext.jsx
// This file creates a "global state" for authentication
// Any component in the app can access the logged-in user info from here

import { createContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

// Step 1: Create the context
export const AuthContext = createContext(null);

// Step 2: Create the Provider component
// This wraps the whole app and makes auth data available everywhere
export function AuthProvider({ children }) {
  // useLocalStorage keeps user logged in even after page refresh
  const [user, setUser] = useLocalStorage("taskapp_user", null);

  // isAuthenticated is true if user object exists
  const isAuthenticated = user !== null;

  // Mock login function - no real backend needed!
  // In a real app, you would call an API here
  function login(username, password) {
    if (!username || !password) {
      return { success: false, message: "Please fill in all fields" };
    }
    if (password !== "password123") {
      return { success: false, message: "Wrong password! Try: password123" };
    }
    // Save user info
    setUser({ username: username, loginTime: new Date().toLocaleString() });
    return { success: true };
  }

  // Logout clears the user
  function logout() {
    setUser(null);
  }

  // Everything inside "value" can be accessed by any component
  const value = {
    user,
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
