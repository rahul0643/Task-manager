// ProtectedRoute.jsx
// This component protects routes that require login
// If user is NOT logged in, they are redirected to /login
// If user IS logged in, the page renders normally

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function ProtectedRoute() {
    const { isAuthenticated } = useAuth();

    // If not authenticated, redirect to login page
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // If authenticated, render the child route (Outlet)
    return <Outlet />;
}

export default ProtectedRoute;
