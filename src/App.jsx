// Starter root component for Phases 1-2 (now styled with Tailwind CSS!)
// In Phases 3-6 we will connect AuthPage.jsx, TodoApp.jsx, and TaskItem.jsx here.

function App() {
    return (
        <main className="flex min-h-screen items-center justify-center p-6">
            <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800">
                <h1 className="mb-1 text-2xl font-bold">To-Do List (React + Vite)</h1>
                <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                    Tailwind CSS v4 is connected! Your files are linked:
                    index.html → vite.config.js → src/main.jsx → src/style.css → src/App.jsx
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                    Next up: Phase 3 — building{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-blue-600 dark:bg-slate-700 dark:text-blue-400">
                        src/components/AuthPage.jsx
                    </code>{' '}
                    for Sign Up, Log In, and validation.
                </p>
            </section>
        </main>
    );
}

export default App;
