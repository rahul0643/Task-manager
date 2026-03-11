// TaskForm.jsx
// Form for adding OR editing a task
// If editingTask is provided, it pre-fills the form (edit mode)
// If editingTask is null, it's an empty form (add mode)

import { useState, useEffect } from "react";

function TaskForm({ editingTask, onSubmit, onCancel }) {
    // Form field states
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("todo");
    const [priority, setPriority] = useState("medium");
    const [error, setError] = useState("");

    // When editingTask changes (user clicks Edit), pre-fill the form
    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
            setStatus(editingTask.status);
            setPriority(editingTask.priority);
        } else {
            // Reset form for adding
            setTitle("");
            setDescription("");
            setStatus("todo");
            setPriority("medium");
        }
    }, [editingTask]);

    function handleSubmit(e) {
        e.preventDefault();
        setError("");

        // Validation
        if (!title.trim()) {
            setError("Title is required!");
            return;
        }
        if (!description.trim()) {
            setError("Description is required!");
            return;
        }

        // Pass the form data up to the parent (TasksPage)
        onSubmit({ title: title.trim(), description: description.trim(), status, priority });
    }

    const isEditing = editingTask !== null;

    return (
        <div className="task-form-container">
            <h3>{isEditing ? "✏️ Edit Task" : "➕ Add New Task"}</h3>
            <form onSubmit={handleSubmit} className="task-form">
                <div className="form-row">
                    <div className="form-group">
                        <label>Title *</label>
                        <input
                            type="text"
                            placeholder="Task title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Description *</label>
                    <textarea
                        placeholder="Describe the task..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                    />
                </div>

                <div className="form-row two-col">
                    <div className="form-group">
                        <label>Status</label>
                        <select value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="todo">To Do</option>
                            <option value="in-progress">In Progress</option>
                            <option value="done">Done</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Priority</label>
                        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                </div>

                {error && <p className="error-msg">{error}</p>}

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {isEditing ? "Save Changes" : "Add Task"}
                    </button>
                    <button type="button" onClick={onCancel} className="btn btn-secondary">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default TaskForm;
