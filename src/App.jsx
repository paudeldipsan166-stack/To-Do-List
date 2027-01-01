/* ==========================================================
   Root Component ("Traffic Controller")
   File: src/App.jsx
   Links:
     - storage.js   (checks who is logged in & loads/saves their theme)
     - AuthPage.jsx (shown when logged out)
     - TodoApp.jsx  (shown when logged in)
   ========================================================== */

import { useEffect, useState } from 'react';
import AuthPage from './components/AuthPage.jsx';
import TodoApp from './components/TodoApp.jsx';
import {
    clearCurrentUser,
    getCurrentUser,
    getThemeForUser,
    saveThemeForUser,
} from './utils/storage.js';

function App() {
    // Lazy initializer: reads the saved session from localStorage once on load
    const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

    // Per-user theme ("light" or "dark"), loaded for whoever is logged in
    const [theme, setTheme] = useState(() => {
        const user = getCurrentUser();
        return user ? getThemeForUser(user.id) : 'light';
    });

    // Apply theme to <html data-theme="..."> so Tailwind dark:* utilities react
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    function handleAuthSuccess(user) {
        setCurrentUser(user);
        setTheme(getThemeForUser(user.id));
    }

    function handleToggleTheme() {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        if (currentUser) {
            saveThemeForUser(currentUser.id, nextTheme);
        }
    }

    function handleLogout() {
        // Only clears "todo_current_user" — everyone's tasks & themes remain safe!
        clearCurrentUser();
        setCurrentUser(null);
        setTheme('light');
    }

    // Route guard: if nobody is logged in, always show AuthPage
    if (!currentUser) {
        return <AuthPage onAuthSuccess={handleAuthSuccess} />;
    }

    // key={currentUser.id} guarantees a fresh TodoApp state whenever the user switches
    return (
        <TodoApp
            key={currentUser.id}
            user={currentUser}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onLogout={handleLogout}
        />
    );
}

export default App;
