// App.jsx
// This is the main router file
// It defines ALL routes in the application and which page to show for each URL

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { useTasks } from "./hooks/useTasks";

// Pages
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  // useTasks is called HERE (parent) so tasks state is shared between
  // DashboardPage and TasksPage
  const { tasks, loading, error, addTask, editTask, deleteTask, getTaskById } = useTasks();

  return (
    <BrowserRouter>
      {/* Navbar is shown on every page */}
      <Navbar />

      <main className="main-content">
        <Routes>
          {/* Public route: /login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Redirect / to /dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Protected routes: all wrapped in ProtectedRoute */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<DashboardPage tasks={tasks} />}
            />
            <Route
              path="/tasks"
              element={
                <TasksPage
                  tasks={tasks}
                  loading={loading}
                  error={error}
                  addTask={addTask}
                  editTask={editTask}
                  deleteTask={deleteTask}
                />
              }
            />
            <Route
              path="/tasks/:id"
              element={<TaskDetailPage getTaskById={getTaskById} />}
            />
          </Route>

          {/* 404: anything else shows NotFound */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
