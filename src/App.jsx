/* ==========================================================
   Root Component ("Traffic Controller")
   File: src/App.jsx
   Links:
     - storage.js  (checks who is logged in & loads their theme)
     - AuthPage.jsx (shown when logged out)
     - TodoApp.jsx  (coming in Phase 4 — shown when logged in)
   ========================================================== */

import { useEffect, useState } from 'react';
import AuthPage from './components/AuthPage.jsx';
import {
    clearCurrentUser,
    getCurrentUser,
    getThemeForUser,
} from './utils/storage.js';

function App() {
    // Lazy initializer: reads the saved session from localStorage once on load
    const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

    // Sync <html data-theme="..."> with the current user's saved theme
    useEffect(() => {
        const theme = currentUser ? getThemeForUser(currentUser.id) : 'light';
        document.documentElement.dataset.theme = theme;
    }, [currentUser]);

    function handleAuthSuccess(user) {
        setCurrentUser(user);
    }

    function handleLogout() {
        // Only clears "todo_current_user" — everyone's tasks remain safe!
        clearCurrentUser();
        setCurrentUser(null);
    }

    // Route guard: if nobody is logged in, always show AuthPage
    if (!currentUser) {
        return <AuthPage onAuthSuccess={handleAuthSuccess} />;
    }

    // Temporary Phase 3 screen (replaced by <TodoApp /> in Phase 4!)
    return (
        <main className="flex min-h-screen items-center justify-center p-4 sm:p-6">
            <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">Welcome, {currentUser.name}!</h1>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Signed in as {currentUser.email}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="cursor-pointer rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                        Log Out
                    </button>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-900/50">
                    <p className="font-semibold text-slate-700 dark:text-slate-200">
                        Your personal <code>localStorage</code> task key:
                    </p>
                    <code className="mt-1.5 block rounded bg-white px-3 py-2 text-xs font-semibold break-all text-blue-600 dark:bg-slate-800 dark:text-blue-400">
                        todo_tasks_{currentUser.id}
                    </code>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        Open DevTools → Application → Local Storage to see{' '}
                        <code>todo_users</code>, <code>todo_current_user</code>, and your
                        private task key.
                    </p>
                </div>

                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                    Next up: <strong>Phase 4</strong> — replacing this screen with{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-blue-600 dark:bg-slate-700 dark:text-blue-400">
                        src/components/TodoApp.jsx
                    </code>
                    !
                </p>
            </section>
        </main>
    );
}

export default App;
