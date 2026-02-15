import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
           BellCorp Events
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Browse Events
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link">
                My Events
              </Link>
              <div className="user-profile">
                <div className="user-avatar">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span className="user-name">
                  {user?.name}
                </span>
              </div>
              <button onClick={handleLogout} className="nav-btn logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn login">
                Login
              </Link>
              <Link to="/register" className="nav-btn register">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
