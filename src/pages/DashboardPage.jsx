// DashboardPage.jsx
// First page after login
// Shows a welcome message and summary stats about tasks

import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function DashboardPage({ tasks }) {
    const { user } = useAuth();

    // Count tasks by status for the summary cards
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === "done").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const todo = tasks.filter((t) => t.status === "todo").length;

    return (
        <div className="page">
            <div className="dashboard-header">
                <h2> Welcome, <span className="highlight">{user?.username}</span>!</h2>
                <p>summary of your tasks.</p>
            </div>

            {/* Summary Cards */}
            <div className="stats-grid">
                <div className="stat-card stat-total">
                    <h3>{total}</h3>
                    <p>Total Tasks</p>
                </div>
                <div className="stat-card stat-todo">
                    <h3>{todo}</h3>
                    <p>To Do</p>
                </div>
                <div className="stat-card stat-inprogress">
                    <h3>{inProgress}</h3>
                    <p>In Progress</p>
                </div>
                <div className="stat-card stat-done">
                    <h3>{done}</h3>
                    <p>Completed</p>
                </div>
            </div>

            <div className="dashboard-action">
                <Link to="/tasks" className="btn btn-primary">
                    Go to My Tasks →
                </Link>
            </div>
        </div>
    );
}

export default DashboardPage;
