/* ==========================================================
   Phase 2: Multi-User localStorage Helper Layer
   File: src/utils/storage.js
   Used by: AuthPage.jsx (Phase 3), TodoApp.jsx (Phase 4), App.jsx

   HOW MULTI-USER IDENTIFICATION WORKS IN localStorage:
   - "todo_users"            → Array of all registered users
   - "todo_current_user"     → The unique id of the logged-in user (e.g. "u_1735...")
   - "todo_tasks_<userId>"   → That specific user's array of tasks
   - "todo_theme_<userId>"   → That specific user's theme ("light" or "dark")
   ========================================================== */

const USERS_KEY = 'todo_users';
const CURRENT_USER_KEY = 'todo_current_user';

// Builds the unique localStorage key for ONE user's tasks
function getTasksKey(userId) {
    return `todo_tasks_${userId}`;
}

// Builds the unique localStorage key for ONE user's theme
function getThemeKey(userId) {
    return `todo_theme_${userId}`;
}

// Safe JSON reader: returns `fallback` if key is missing or JSON is corrupted
function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

// Safe JSON writer
function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// Generate a unique ID for users and tasks
export function generateId(prefix = 'id') {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return `${prefix}_${crypto.randomUUID()}`;
    }
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

// ---------- USERS ----------

export function getUsers() {
    return readJSON(USERS_KEY, []);
}

export function saveUsers(users) {
    writeJSON(USERS_KEY, users);
}

// Case-insensitive lookup by email (so "Dipsan@Mail.com" matches "dipsan@mail.com")
export function findUserByEmail(email) {
    const normalized = email.trim().toLowerCase();
    return getUsers().find((user) => user.email === normalized) || null;
}

// Create a new user account and store it in "todo_users"
// Note: Learning-only! Real apps must NEVER store plain-text passwords in localStorage.
export function createUser({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();

    if (findUserByEmail(normalizedEmail)) {
        return { ok: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
        id: generateId('u'),
        name: name.trim(),
        email: normalizedEmail,
        password,
        createdAt: new Date().toISOString(),
    };

    const users = getUsers();
    users.push(newUser);
    saveUsers(users);

    // Initialize an empty task list specifically for this new user's ID
    saveTasksForUser(newUser.id, []);

    return { ok: true, user: newUser };
}

// ---------- SESSION (who is logged in right now?) ----------

export function setCurrentUserId(userId) {
    localStorage.setItem(CURRENT_USER_KEY, userId);
}

export function getCurrentUserId() {
    return localStorage.getItem(CURRENT_USER_KEY);
}

// Returns the full logged-in user object, or null if logged out
export function getCurrentUser() {
    const currentId = getCurrentUserId();
    if (!currentId) return null;

    return getUsers().find((user) => user.id === currentId) || null;
}

// Logs out the current user (keeps all users' tasks safe!)
export function clearCurrentUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
}

// ---------- PER-USER TASKS ----------

// Always pass userId so User A can never see or overwrite User B's list
export function getTasksForUser(userId) {
    if (!userId) return [];
    return readJSON(getTasksKey(userId), []);
}

export function saveTasksForUser(userId, tasks) {
    if (!userId) return;
    writeJSON(getTasksKey(userId), tasks);
}

// ---------- PER-USER THEME (light / dark) ----------

export function getThemeForUser(userId) {
    if (!userId) return 'light';
    return localStorage.getItem(getThemeKey(userId)) || 'light';
}

export function saveThemeForUser(userId, theme) {
    if (!userId) return;
    localStorage.setItem(getThemeKey(userId), theme);
}
