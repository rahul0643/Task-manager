// TaskDetailPage.jsx
// Shows full details of a single task
// The task ID comes from the URL: /tasks/:id

import { useParams, useNavigate } from "react-router-dom";

function TaskDetailPage({ getTaskById }) {
    const { id } = useParams(); // Get the :id from the URL
    const navigate = useNavigate();

    // Find the task with this ID
    const task = getTaskById(id);

    // If no task found with that ID, show a message
    if (!task) {
        return (
            <div className="page">
                <div className="error-box">
                    <p>Task not found!</p>
                    <button onClick={() => navigate("/tasks")} className="btn btn-secondary">
                        ← Back to Tasks
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <button onClick={() => navigate("/tasks")} className="btn btn-secondary back-btn">
                ← Back to Tasks
            </button>

            <div className="task-detail-card">
                <div className="task-detail-header">
                    <h2>{task.title}</h2>
                    <div className="badges">
                        <span className={`badge status-${task.status}`}>
                            {task.status === "in-progress" ? "In Progress" : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                        </span>
                        <span className={`badge priority-${task.priority}`}>
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                        </span>
                    </div>
                </div>

                <div className="task-detail-body">
                    <div className="detail-row">
                        <strong>Task ID:</strong>
                        <span>#{task.id}</span>
                    </div>
                    <div className="detail-row">
                        <strong>Description:</strong>
                        <p>{task.description}</p>
                    </div>
                    <div className="detail-row">
                        <strong>Status:</strong>
                        <span>{task.status === "in-progress" ? "In Progress" : task.status.charAt(0).toUpperCase() + task.status.slice(1)}</span>
                    </div>
                    <div className="detail-row">
                        <strong>Priority:</strong>
                        <span>{task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TaskDetailPage;
