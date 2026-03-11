// LoginPage.jsx
// This is the first page users see
// They enter a username and the password "password123" to log in

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate(); // Used to redirect after login

    function handleSubmit(e) {
        e.preventDefault(); // Prevent the page from reloading
        setErrorMsg("");

        const result = login(username, password);

        if (result.success) {
            navigate("/dashboard"); // Go to dashboard after login
        } else {
            setErrorMsg(result.message);
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <h1>📋 Task Manager</h1>
                    <p>Please log in to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {/* Show error message if login fails */}
                    {errorMsg && <p className="error-msg">{errorMsg}</p>}

                    <button type="submit" className="btn btn-primary btn-full">
                        Login
                    </button>

                    <p className="hint">Hint: Password is <strong>password123</strong></p>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;
