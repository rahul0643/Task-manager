// useAuth.js — Custom Hook #1
// Instead of writing useContext(AuthContext) in every file,
// we wrap it in this simple custom hook

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export function useAuth() {
    const context = useContext(AuthContext);

    // Safety check: this hook must be used inside AuthProvider
    if (!context) {
        throw new Error("useAuth must be used inside an AuthProvider");
    }

    return context; // returns { user, isAuthenticated, login, logout }
}
