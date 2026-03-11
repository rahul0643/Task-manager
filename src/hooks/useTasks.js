// useTasks.js — Custom Hook #5
// This hook holds ALL the task-related logic in one place
// It fetches tasks from the API on first load, and lets you add/edit/delete tasks

import { useState, useEffect } from "react";
import { useFetch } from "./useFetch";

// This is what a task looks like in our app
// { id, title, description, status, priority }

export function useTasks() {
    const [tasks, setTasks] = useState([]);

    // Fetch todos from the free fake API (only first 10 to keep things simple)
    const { data, loading, error } = useFetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10"
    );

    // When API data arrives, convert it to our task format
    useEffect(() => {
        if (data) {
            // Map the API response to our task model
            const mappedTasks = data.map((todo) => ({
                id: todo.id,
                title: todo.title,
                description: `This task was loaded from an API. (API id: ${todo.id})`,
                // Map the boolean 'completed' to our status strings
                status: todo.completed ? "done" : "todo",
                priority: todo.id % 3 === 0 ? "high" : todo.id % 3 === 1 ? "medium" : "low",
            }));
            setTasks(mappedTasks);
        }
    }, [data]);

    // ADD a new task
    function addTask(taskData) {
        const newTask = {
            id: Date.now(), // Use timestamp as a simple unique ID
            ...taskData,
        };
        setTasks((prevTasks) => [newTask, ...prevTasks]); // Add to top of list
    }

    // EDIT an existing task
    function editTask(id, updatedData) {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, ...updatedData } : task
            )
        );
    }

    // DELETE a task by its ID
    function deleteTask(id) {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    }

    // GET a single task by ID (used in TaskDetailPage)
    function getTaskById(id) {
        return tasks.find((task) => task.id === Number(id));
    }

    return {
        tasks,
        loading,
        error,
        addTask,
        editTask,
        deleteTask,
        getTaskById,
    };
}
