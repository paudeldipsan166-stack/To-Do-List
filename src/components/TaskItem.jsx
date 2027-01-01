/* ==========================================================
   Phase 5: TaskItem Component (Priority Badges, Due Dates & Inline Editing)
   File: src/components/TaskItem.jsx
   Used by: src/components/TodoApp.jsx
   Props: task, onToggle, onUpdate, onDelete
   ========================================================== */

import { useState } from 'react';

const PRIORITY_STYLES = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
    medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
    high: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
};

// Build today's local date as "YYYY-MM-DD" to avoid UTC timezone off-by-one bugs
function getTodayString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function isTaskOverdue(dueDate, completed) {
    if (!dueDate || completed) return false;
    return dueDate < getTodayString();
}

function TaskItem({ task, onToggle, onUpdate, onDelete }) {
    const [isEditing, setIsEditing] = useState(false);

    // Draft values while editing (so Cancel leaves the original task untouched)
    const [draftTitle, setDraftTitle] = useState(task.title);
    const [draftDueDate, setDraftDueDate] = useState(task.dueDate || '');
    const [draftPriority, setDraftPriority] = useState(task.priority || 'medium');
    const [editError, setEditError] = useState('');

    const overdue = isTaskOverdue(task.dueDate, task.completed);
    const badgeStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium;

    function startEditing() {
        setDraftTitle(task.title);
        setDraftDueDate(task.dueDate || '');
        setDraftPriority(task.priority || 'medium');
        setEditError('');
        setIsEditing(true);
    }

    function cancelEditing() {
        setIsEditing(false);
        setEditError('');
    }

    function handleSave(event) {
        event.preventDefault();
        const trimmedTitle = draftTitle.trim();

        if (!trimmedTitle) {
            setEditError('Task title cannot be empty.');
            return;
        }

        onUpdate(task.id, {
            title: trimmedTitle,
            dueDate: draftDueDate,
            priority: draftPriority,
        });
        setIsEditing(false);
        setEditError('');
    }

    if (isEditing) {
        return (
            <li className="rounded-xl border border-blue-400 bg-slate-50 p-3.5 dark:border-blue-500/70 dark:bg-slate-900/60">
                <form onSubmit={handleSave} noValidate className="space-y-3">
                    <div>
                        <label htmlFor={`edit-title-${task.id}`} className="sr-only">
                            Edit task title
                        </label>
                        <input
                            id={`edit-title-${task.id}`}
                            type="text"
                            value={draftTitle}
                            onChange={(e) => {
                                setDraftTitle(e.target.value);
                                if (editError) setEditError('');
                            }}
                            autoFocus
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor={`edit-date-${task.id}`}
                                className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                            >
                                Due Date
                            </label>
                            <input
                                id={`edit-date-${task.id}`}
                                type="date"
                                value={draftDueDate}
                                onChange={(e) => setDraftDueDate(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor={`edit-priority-${task.id}`}
                                className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                            >
                                Priority
                            </label>
                            <select
                                id={`edit-priority-${task.id}`}
                                value={draftPriority}
                                onChange={(e) => setDraftPriority(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                    </div>

                    {editError && (
                        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                            {editError}
                        </p>
                    )}

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={cancelEditing}
                            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="cursor-pointer rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </li>
        );
    }

    return (
        <li
            className={`flex flex-wrap items-start gap-3 rounded-xl border bg-slate-50 p-3.5 transition sm:flex-nowrap dark:bg-slate-900/50 ${
                overdue
                    ? 'border-red-400 dark:border-red-500/70'
                    : 'border-slate-200 dark:border-slate-700'
            }`}
        >
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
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

                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                    <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-bold tracking-wide uppercase ${badgeStyle}`}
                    >
                        {task.priority}
                    </span>

                    {task.dueDate && (
                        <span
                            className={
                                overdue
                                    ? 'font-bold text-red-600 dark:text-red-400'
                                    : 'text-slate-500 dark:text-slate-400'
                            }
                        >
                            {overdue ? `Overdue · ${task.dueDate}` : `Due: ${task.dueDate}`}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex w-full shrink-0 justify-end gap-2 sm:w-auto">
                <button
                    type="button"
                    onClick={startEditing}
                    className="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                    Edit
                </button>
                <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    className="cursor-pointer rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-red-700"
                >
                    Delete
                </button>
            </div>
        </li>
    );
}

export default TaskItem;
