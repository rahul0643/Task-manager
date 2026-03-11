// TaskCard.jsx
// Shows a single task in the task list
// Receives task data and event handlers via props

import { useNavigate } from "react-router-dom";

function TaskCard({ task, onEdit, onDelete }) {
    const navigate = useNavigate();

    // Helper: get a nice label for status
    function getStatusLabel(status) {
        if (status === "in-progress") return "In Progress";
        return status.charAt(0).toUpperCase() + status.slice(1);
    }

    return (
        <div className="task-card">
            <div className="task-card-top">
                {/* Clicking the title goes to the detail page */}
                <h3
                    className="task-title"
                    onClick={() => navigate(`/tasks/${task.id}`)}
                    title="Click to view details"
                >
                    {task.title}
                </h3>
                <div className="task-badges">
                    <span className={`badge status-${task.status}`}>
                        {getStatusLabel(task.status)}
                    </span>
                    <span className={`badge priority-${task.priority}`}>
                        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>
                </div>
            </div>

            <p className="task-description">{task.description}</p>

            <div className="task-card-actions">
                {/* When Edit is clicked, pass this task to the parent */}
                <button onClick={() => onEdit(task)} className="btn btn-edit">
                    ✏️ Edit
                </button>
                {/* When Delete is clicked, pass this task's ID to the parent */}
                <button onClick={() => onDelete(task.id)} className="btn btn-delete">
                    🗑️ Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;
