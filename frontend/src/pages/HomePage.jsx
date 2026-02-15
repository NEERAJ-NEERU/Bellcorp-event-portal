import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>🎉 BellCorp Event Portal</h1>
          <p>Discover, explore, and register for amazing events happening around you</p>
          <button
            onClick={() => navigate('/events')}
            className="cta-button"
          >
            Browse Events
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose BellCorp Events?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Easy Search</h3>
            <p>Find events by category, location, or keywords</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Manage Events</h3>
            <p>Keep track of all your registrations in one place</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Secure & Safe</h3>
            <p>Your data is protected with modern security</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📲</div>
            <h3>User Friendly</h3>
            <p>Simple and intuitive interface for everyone</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2>Ready to find your next event?</h2>
        {isAuthenticated ? (
          <p>Start exploring events and make the most of your time!</p>
        ) : (
          <p>Sign up or login to register for events and manage your schedule</p>
        )}
        <div className="cta-buttons">
          <button onClick={() => navigate('/events')} className="primary-btn">
            Explore Events
          </button>
          {!isAuthenticated && (
            <button onClick={() => navigate('/register')} className="secondary-btn">
              Create Account
            </button>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
