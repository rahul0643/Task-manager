// TasksPage.jsx
// Main page for managing tasks
// Parent component: holds all tasks state, passes data and handlers to children

import { useState } from "react";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import TaskFilter from "../components/TaskFilter";
import { useDebounce } from "../hooks/useDebounce";

function TasksPage({ tasks, loading, error, addTask, editTask, deleteTask }) {
    // State for showing/hiding the Add/Edit form
    const [showForm, setShowForm] = useState(false);
    // When editing, we store the task being edited here (null = adding new task)
    const [editingTask, setEditingTask] = useState(null);

    // Filter and search state
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchText, setSearchText] = useState("");

    // Debounce the search so it doesn't filter on every single character
    const debouncedSearch = useDebounce(searchText, 400);

    // Apply filters and search to the tasks list
    const filteredTasks = tasks.filter((task) => {
        // Filter by status
        const statusMatch = statusFilter === "all" || task.status === statusFilter;
        // Filter by search text (case-insensitive)
        const searchMatch =
            debouncedSearch === "" ||
            task.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            task.description.toLowerCase().includes(debouncedSearch.toLowerCase());
        return statusMatch && searchMatch;
    });

    // Open the form to add a new task
    function handleAddClick() {
        setEditingTask(null); // No task = Add mode
        setShowForm(true);
    }

    // Open the form with existing task data to edit
    function handleEditClick(task) {
        setEditingTask(task); // Existing task = Edit mode
        setShowForm(true);
    }

    // Called when the form is submitted
    function handleFormSubmit(formData) {
        if (editingTask) {
            editTask(editingTask.id, formData); // Update existing task
        } else {
            addTask(formData); // Add new task
        }
        setShowForm(false);
        setEditingTask(null);
    }

    function handleFormCancel() {
        setShowForm(false);
        setEditingTask(null);
    }

    // Show loading message while API data is being fetched
    if (loading) {
        return (
            <div className="page">
                <div className="loading-box">
                    <p>⏳ Loading tasks from API...</p>
                </div>
            </div>
        );
    }

    // Show error message if API call failed
    if (error) {
        return (
            <div className="page">
                <div className="error-box">
                    <p>❌ Error: {error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="page-header">
                <h2>📋 My Tasks</h2>
                <button onClick={handleAddClick} className="btn btn-primary">
                    + Add Task
                </button>
            </div>

            {/* Filter & Search bar */}
            <TaskFilter
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                searchText={searchText}
                setSearchText={setSearchText}
            />

            {/* Add/Edit Form (shown as a simple inline section) */}
            {showForm && (
                <TaskForm
                    editingTask={editingTask}
                    onSubmit={handleFormSubmit}
                    onCancel={handleFormCancel}
                />
            )}

            {/* Task List */}
            <div className="task-count">
                Showing {filteredTasks.length} of {tasks.length} tasks
            </div>

            {filteredTasks.length === 0 ? (
                <div className="empty-state">
                    <p>No tasks found. Try changing the filter or add a new task!</p>
                </div>
            ) : (
                <div className="task-list">
                    {filteredTasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={handleEditClick}
                            onDelete={deleteTask}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default TasksPage;
