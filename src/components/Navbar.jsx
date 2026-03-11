// Navbar.jsx
// Top navigation bar shown on all pages after login
// Shows app name, nav links, username, and logout button

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/dashboard">📋 Task Manager</Link>
            </div>

            {/* Only show nav links when logged in */}
            {isAuthenticated && (
                <div className="navbar-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/tasks">Tasks</Link>
                </div>
            )}

            {isAuthenticated && (
                <div className="navbar-user">
                    <span>👤 {user?.username}</span>
                    <button onClick={handleLogout} className="btn btn-logout">
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
