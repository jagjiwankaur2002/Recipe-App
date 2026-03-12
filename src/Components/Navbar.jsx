import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../auth';
import SearchBar from './SearchBar';

const Navbar = ({ showSearch = true }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(() => getCurrentUser());

  const query =
    location.pathname === '/'
      ? new URLSearchParams(location.search).get('q') || ''
      : '';

  const onSearch = (term) => {
    const next = String(term || '');
    if (!next.trim()) {
      navigate('/');
      return;
    }
    navigate(`/?q=${encodeURIComponent(next)}`);
  };

  const onLogout = () => {
    logout();
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🍳 RecipeApp</Link>

      <div className="nav-right">
        {showSearch && (
          <SearchBar
            key={location.pathname === '/' ? location.search : location.pathname}
            onSearch={onSearch}
            defaultValue={query}
          />
        )}

        <div className="nav-actions">
          {user ? (
            <>
              <span className="nav-user" title={user.email || ''}>
                Hi, {user.name || 'Chef'}
              </span>
              <button type="button" className="nav-btn" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="nav-btn nav-btn-primary"
              state={{ from: location }}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
