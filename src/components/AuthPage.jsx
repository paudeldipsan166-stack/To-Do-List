/* ==========================================================
   Phase 3: Sign Up, Log In & Custom Validation
   File: src/components/AuthPage.jsx
   Uses: src/utils/storage.js (createUser, findUserByEmail, setCurrentUserId)
   Used by: src/App.jsx (shown whenever no user is logged in)
   ========================================================== */

import { useState } from 'react';
import {
    createUser,
    findUserByEmail,
    setCurrentUserId,
} from '../utils/storage.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass = (hasError) =>
    `w-full rounded-lg border bg-slate-50 px-3 py-2 text-sm text-slate-900 transition outline-none focus:ring-2 focus:ring-blue-500/30 dark:bg-slate-900/60 dark:text-slate-100 ${hasError
        ? 'border-red-500 focus:border-red-500'
        : 'border-slate-300 focus:border-blue-500 dark:border-slate-600'
    }`;

function AuthPage({ onAuthSuccess }) {
    // Switch between "login" and "signup" without reloading the page
    const [mode, setMode] = useState('login');
    const isSignup = mode === 'signup';

    // Controlled form inputs
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Validation feedback
    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState('');

    function switchMode(nextMode) {
        setMode(nextMode);
        setErrors({});
        setFormError('');
        setPassword('');
        setConfirmPassword('');
    }

    // Clear one field's error as soon as the user starts fixing it
    function clearFieldError(field) {
        setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
        setFormError('');
    }

    function validate() {
        const nextErrors = {};
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();

        if (isSignup) {
            if (!trimmedName) {
                nextErrors.name = 'Full name is required.';
            } else if (trimmedName.length < 2) {
                nextErrors.name = 'Name must be at least 2 characters.';
            }
        }

        if (!trimmedEmail) {
            nextErrors.email = 'Email is required.';
        } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
            nextErrors.email = 'Please enter a valid email address.';
        }

        if (!password) {
            nextErrors.password = 'Password is required.';
        } else if (isSignup && password.length < 6) {
            nextErrors.password = 'Password must be at least 6 characters.';
        }

        if (isSignup) {
            if (!confirmPassword) {
                nextErrors.confirmPassword = 'Please confirm your password.';
            } else if (confirmPassword !== password) {
                nextErrors.confirmPassword = 'Passwords do not match.';
            }
        }

        return nextErrors;
    }

    function handleSubmit(event) {
        event.preventDefault();
        setFormError('');

        // 1. Run custom client-side validation
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});

        // 2. Sign Up flow → create user in localStorage & start session
        if (isSignup) {
            const result = createUser({ name, email, password });

            if (!result.ok) {
                setErrors({ email: result.error });
                return;
            }

            setCurrentUserId(result.user.id);
            onAuthSuccess(result.user);
            return;
        }

        // 3. Log In flow → verify email + password against "todo_users"
        const user = findUserByEmail(email);
        if (!user || user.password !== password) {
            setFormError('Invalid email or password.');
            return;
        }

        setCurrentUserId(user.id);
        onAuthSuccess(user);
    }

    return (
        <main className="flex min-h-screen items-center justify-center p-4 sm:p-6">
            <section
                aria-labelledby="auth-heading"
                className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8 dark:border-slate-700 dark:bg-slate-800"
            >
                <h1 id="auth-heading" className="text-2xl font-bold tracking-tight">
                    {isSignup ? 'Create Account' : 'Welcome Back'}
                </h1>
                <p className="mt-1 mb-6 text-sm text-slate-500 dark:text-slate-400">
                    {isSignup
                        ? 'Sign up to get your own private To-Do List.'
                        : 'Log in to view your personal To-Do List.'}
                </p>

                {/* noValidate disables native browser popups so our JS errors show */}
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {isSignup && (
                        <div>
                            <label
                                htmlFor="auth-name"
                                className="mb-1 block text-sm font-semibold"
                            >
                                Full Name
                            </label>
                            <input
                                id="auth-name"
                                type="text"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                    clearFieldError('name');
                                }}
                                placeholder="e.g. Dipsan"
                                autoComplete="name"
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={errors.name ? 'auth-name-error' : undefined}
                                className={inputClass(Boolean(errors.name))}
                            />
                            {errors.name && (
                                <p
                                    id="auth-name-error"
                                    className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                                >
                                    {errors.name}
                                </p>
                            )}
                        </div>
                    )}

                    <div>
                        <label
                            htmlFor="auth-email"
                            className="mb-1 block text-sm font-semibold"
                        >
                            Email
                        </label>
                        <input
                            id="auth-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                clearFieldError('email');
                            }}
                            placeholder="you@example.com"
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'auth-email-error' : undefined}
                            className={inputClass(Boolean(errors.email))}
                        />
                        {errors.email && (
                            <p
                                id="auth-email-error"
                                className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                            >
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="auth-password"
                            className="mb-1 block text-sm font-semibold"
                        >
                            Password
                        </label>
                        <input
                            id="auth-password"
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                clearFieldError('password');
                            }}
                            placeholder={isSignup ? 'At least 6 characters' : 'Enter your password'}
                            autoComplete={isSignup ? 'new-password' : 'current-password'}
                            aria-invalid={Boolean(errors.password)}
                            aria-describedby={errors.password ? 'auth-password-error' : undefined}
                            className={inputClass(Boolean(errors.password))}
                        />
                        {errors.password && (
                            <p
                                id="auth-password-error"
                                className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                            >
                                {errors.password}
                            </p>
                        )}
                    </div>

                    {isSignup && (
                        <div>
                            <label
                                htmlFor="auth-confirm"
                                className="mb-1 block text-sm font-semibold"
                            >
                                Confirm Password
                            </label>
                            <input
                                id="auth-confirm"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    clearFieldError('confirmPassword');
                                }}
                                placeholder="Re-enter your password"
                                autoComplete="new-password"
                                aria-invalid={Boolean(errors.confirmPassword)}
                                aria-describedby={
                                    errors.confirmPassword ? 'auth-confirm-error' : undefined
                                }
                                className={inputClass(Boolean(errors.confirmPassword))}
                            />
                            {errors.confirmPassword && (
                                <p
                                    id="auth-confirm-error"
                                    className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                                >
                                    {errors.confirmPassword}
                                </p>
                            )}
                        </div>
                    )}

                    {formError && (
                        <p
                            role="alert"
                            className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 dark:bg-red-900/30 dark:text-red-300"
                        >
                            {formError}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-500/40 focus:outline-none"
                    >
                        {isSignup ? 'Create Account' : 'Log In'}
                    </button>
                </form>

                <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
                    {isSignup ? 'Already have an account? ' : "Don't have an account? "}
                    <button
                        type="button"
                        onClick={() => switchMode(isSignup ? 'login' : 'signup')}
                        className="cursor-pointer font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                        {isSignup ? 'Log in' : 'Sign up'}
                    </button>
                </p>

                <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-800/60 dark:bg-amber-900/20 dark:text-amber-300">
                    Learning demo only: accounts are stored locally in{' '}
                    <code className="font-semibold">localStorage</code> on this browser.
                </p>
            </section>
        </main>
    );
}

export default AuthPage;
