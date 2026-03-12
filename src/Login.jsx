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
  const from = useMemo(() => location.state?.from?.pathname || '/', [location.state]);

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
            <span className="gmark" aria-hidden="true">G</span>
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

