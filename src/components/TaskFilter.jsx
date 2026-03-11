// TaskFilter.jsx
// Filter tasks by status and search by text
// Gets its state and setters from TasksPage (passed as props)

function TaskFilter({ statusFilter, setStatusFilter, searchText, setSearchText }) {
    return (
        <div className="task-filter">
            {/* Search input - user types here, useDebounce in TasksPage handles the delay */}
            <input
                type="text"
                placeholder="🔍 Search tasks..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="search-input"
            />

            {/* Status filter dropdown */}
            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="filter-select"
            >
                <option value="all">All Statuses</option>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
            </select>
        </div>
    );
}

export default TaskFilter;
