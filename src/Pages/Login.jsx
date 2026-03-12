import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import {
  continueWithGoogleMock,
  loginWithEmail,
  signupWithEmail,
} from '../auth';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = useMemo(() => {
    const fromLoc = location.state?.from;
    if (!fromLoc?.pathname) return '/';
    return `${fromLoc.pathname}${fromLoc.search || ''}`;
  }, [location.state]);

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const setError = (message) => setStatus({ type: 'error', message });
  const setSuccess = (message) => setStatus({ type: 'success', message });

  const onGoogle = () => {
    try {
      continueWithGoogleMock();
      navigate(from, { replace: true });
    } catch (e) {
      setError(e?.message || 'Google sign-in failed.');
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });

    if (!isValidEmail(email)) return setError('Enter a valid email address.');
    if (!password || password.length < 6) return setError('Password must be at least 6 characters.');

    try {
      if (mode === 'signup') {
        if (!name.trim()) return setError('Enter your name.');
        if (password !== confirmPassword) return setError('Passwords do not match.');
        signupWithEmail({ name, email, password });
        setSuccess('Account created. You are now signed in.');
      } else {
        loginWithEmail({ email, password });
        setSuccess('Signed in successfully.');
      }

      navigate(from, { replace: true });
    } catch (e2) {
      setError(e2?.message || 'Authentication failed.');
    }
  };

  return (
    <div className="container">
      <Navbar showSearch={false} />

      <div className="auth-shell">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">
              {mode === 'signup' ? 'Create an account' : 'Sign in'}
            </h1>
            <p className="auth-subtitle">
              {mode === 'signup'
                ? 'Save favorites, build your own recipe list, and pick up where you left off.'
                : 'Welcome back. Let’s get cooking.'}
            </p>
          </div>

          <button type="button" className="auth-google" onClick={onGoogle}>
            <span className="gmark" aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
                focusable="false"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.74 1.22 9.28 3.62l6.9-6.9C36.06 2.36 30.4 0 24 0 14.62 0 6.51 5.38 2.56 13.22l8.02 6.23C12.45 13.02 17.77 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.5 24.5c0-1.64-.15-3.22-.43-4.75H24v9h12.7c-.55 2.97-2.22 5.49-4.74 7.19l7.27 5.63C43.77 37.4 46.5 31.43 46.5 24.5z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.58 28.55A14.9 14.9 0 0 1 9.8 24c0-1.58.27-3.12.78-4.55l-8.02-6.23A23.96 23.96 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l8.02-6.23z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.4 0 12.06-2.11 16.08-5.73l-7.27-5.63c-2.02 1.36-4.6 2.16-8.81 2.16-6.23 0-11.55-3.52-13.42-8.25l-8.02 6.23C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
            </span>
            Continue with Google
          </button>

          <div className="auth-divider" role="separator" aria-label="or">
            <span>or</span>
          </div>

          <form className="auth-form" onSubmit={onSubmit}>
            {mode === 'signup' && (
              <label className="field">
                <span className="label">Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>
            )}

            <label className="field">
              <span className="label">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>

            <label className="field">
              <span className="label">Password</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                placeholder="At least 6 characters"
              />
            </label>

            {mode === 'signup' && (
              <label className="field">
                <span className="label">Confirm password</span>
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                />
              </label>
            )}

            {status.type !== 'idle' && (
              <div className={`auth-alert ${status.type}`} role="status">
                {status.message}
              </div>
            )}

            <button type="submit" className="auth-submit">
              {mode === 'signup' ? 'Sign up' : 'Sign in'}
            </button>

            <p className="auth-switch">
              {mode === 'signup' ? (
                <>
                  Already have an account?{' '}
                  <button type="button" className="linkbtn" onClick={() => setMode('signin')}>
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  New here?{' '}
                  <button type="button" className="linkbtn" onClick={() => setMode('signup')}>
                    Create an account
                  </button>
                </>
              )}
            </p>

            <p className="auth-note">
              This demo uses localStorage for auth. Swap in Firebase or a backend when you’re ready.
            </p>
          </form>

          <p className="auth-back">
            <Link to="/" className="back-btn">← Back to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
