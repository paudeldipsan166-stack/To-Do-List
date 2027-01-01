/* ==========================================================
   Phase 4: Protected Dashboard & Core To-Do Features
   File: src/components/TodoApp.jsx
   Uses: src/utils/storage.js (generateId, getTasksForUser, saveTasksForUser)
   Used by: src/App.jsx (only rendered when a user is logged in)
   ========================================================== */

import { useEffect, useState } from 'react';
import {
    generateId,
    getTasksForUser,
    saveTasksForUser,
} from '../utils/storage.js';

function TodoApp({ user, onLogout }) {
    // Load ONLY this user's tasks using their unique user.id
    const [tasks, setTasks] = useState(() => getTasksForUser(user.id));

    // Form state for adding a new task
    const [title, setTitle] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState('medium');
    const [error, setError] = useState('');

    // Whenever `tasks` changes, save immediately to "todo_tasks_<user.id>"
    useEffect(() => {
        saveTasksForUser(user.id, tasks);
    }, [user.id, tasks]);

    function handleAddTask(event) {
        event.preventDefault();
        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            setError('Please enter a task title.');
            return;
        }

        const newTask = {
            id: generateId('t'),
            title: trimmedTitle,
            dueDate, // "" if none chosen (styled & checked for overdue in Phase 5)
            priority, // "low" | "medium" | "high" (badges added in Phase 5)
            completed: false,
            createdAt: new Date().toISOString(),
        };

        // Add the newest task at the top without mutating the existing array
        setTasks((prev) => [newTask, ...prev]);

        // Reset form fields
        setTitle('');
        setDueDate('');
        setPriority('medium');
        setError('');
    }

    function handleToggleTask(taskId) {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === taskId ? { ...task, completed: !task.completed } : task
            )
        );
    }

    function handleDeleteTask(taskId) {
        setTasks((prev) => prev.filter((task) => task.id !== taskId));
    }

    return (
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-5 p-4 sm:p-6">
            {/* Header: Greeting + Logout */}
            <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">My To-Do List</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Welcome, <span className="font-semibold text-slate-700 dark:text-slate-200">{user.name}</span>
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onLogout}
                    className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus:ring-2 focus:ring-red-500/40 focus:outline-none"
                >
                    Log Out
                </button>
            </header>

            {/* Add Task Form */}
            <section
                aria-labelledby="add-task-heading"
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
                <h2 id="add-task-heading" className="sr-only">
                    Add a new task
                </h2>

                <form onSubmit={handleAddTask} noValidate className="space-y-4">
                    <div>
                        <label htmlFor="task-title" className="mb-1 block text-sm font-semibold">
                            Task
                        </label>
                        <input
                            id="task-title"
                            type="text"
                            value={title}
                            onChange={(e) => {
                                setTitle(e.target.value);
                                if (error) setError('');
                            }}
                            placeholder="What do you need to do?"
                            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-600 dark:bg-slate-900/60 dark:text-slate-100"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="task-due-date" className="mb-1 block text-sm font-semibold">
                                Due Date
                            </label>
                            <input
                                id="task-due-date"
                                type="date"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-600 dark:bg-slate-900/60 dark:text-slate-100"
                            />
                        </div>

                        <div>
                            <label htmlFor="task-priority" className="mb-1 block text-sm font-semibold">
                                Priority
                            </label>
                            <select
                                id="task-priority"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-600 dark:bg-slate-900/60 dark:text-slate-100"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 dark:bg-red-900/30 dark:text-red-300"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-500/40 focus:outline-none"
                    >
                        Add Task
                    </button>
                </form>
            </section>

            {/* Task List */}
            <section
                aria-labelledby="tasks-heading"
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-700">
                    <h2 id="tasks-heading" className="text-base font-bold">
                        Your Tasks
                    </h2>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                        Key: <code>todo_tasks_{user.id.slice(0, 12)}…</code>
                    </span>
                </div>

                {tasks.length === 0 ? (
                    <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                        No tasks yet. Add one above!
                    </p>
                ) : (
                    <ul className="space-y-3">
                        {tasks.map((task) => (
                            <li
                                key={task.id}
                                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-900/50"
                            >
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => handleToggleTask(task.id)}
                                    aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
                                    className="mt-1 h-4 w-4 cursor-pointer rounded accent-blue-600"
                                />

                                <div className="min-w-0 flex-1">
                                    <p
                                        className={`font-semibold break-words ${
                                            task.completed
                                                ? 'text-slate-400 line-through dark:text-slate-500'
                                                : 'text-slate-900 dark:text-slate-100'
                                        }`}
                                    >
                                        {task.title}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                        Priority: {task.priority}
                                        {task.dueDate ? ` · Due: ${task.dueDate}` : ''}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleDeleteTask(task.id)}
                                    className="shrink-0 cursor-pointer rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    );
}

export default TodoApp;
