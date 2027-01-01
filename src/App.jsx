/* ==========================================================
   Root Component ("Traffic Controller")
   File: src/App.jsx
   Links:
     - storage.js   (checks who is logged in & loads their theme)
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

    // key={currentUser.id} guarantees a fresh TodoApp state whenever the user switches
    return (
        <TodoApp
            key={currentUser.id}
            user={currentUser}
            onLogout={handleLogout}
        />
    );
}

export default App;
