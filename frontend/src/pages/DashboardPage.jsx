import React, { useState, useEffect } from 'react';
import { registrationAPI } from '../api/endpoints';
import LoadingSpinner from '../components/LoadingSpinner';
import './DashboardPage.css';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserEvents = async () => {
      try {
        setLoading(true);
        const response = await registrationAPI.getUserEvents();
        setUpcomingEvents(response.data.data.upcomingEvents);
        setPastEvents(response.data.data.pastEvents);
      } catch (err) {
        setError('Failed to load your events');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserEvents();
  }, []);

  const handleEventClick = (eventId) => {
    navigate(`/event/${eventId}`);
  };

  const handleCancelRegistration = async (eventId) => {
    if (!window.confirm('Are you sure you want to cancel this registration?')) {
      return;
    }

    try {
      await registrationAPI.cancel(eventId);
      alert('Registration cancelled successfully');
      // Refresh the list
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.message || 'Cancellation failed');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>My Dashboard</h1>
        <p>Manage your event registrations and view your history</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Upcoming Events Section */}
      <section className="dashboard-section">
        <h2>📅 Upcoming Events</h2>
        {upcomingEvents.length === 0 ? (
          <div className="empty-state">
            <p>You have no upcoming events.</p>
            <a href="/" className="browse-link">
              Browse available events →
            </a>
          </div>
        ) : (
          <div className="events-list">
            {upcomingEvents.map((event) => (
              <div key={event._id} className="event-item">
                <div className="event-item-image">
                  <img src={event.image} alt={event.name} />
                </div>
                <div className="event-item-content">
                  <h3>{event.name}</h3>
                  <p className="event-meta">
                    📌 {event.location} • 📅{' '}
                    {new Date(event.date).toLocaleDateString()} • 🕐{' '}
                    {event.time}
                  </p>
                  <p className="event-organizer">Organizer: {event.organizer}</p>
                  <div className="event-item-actions">
                    <button
                      onClick={() => handleEventClick(event._id)}
                      className="view-btn"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleCancelRegistration(event._id)}
                      className="cancel-btn"
                    >
                      Cancel Registration
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Past Events Section */}
      <section className="dashboard-section">
        <h2>📜 Past Events</h2>
        {pastEvents.length === 0 ? (
          <div className="empty-state">
            <p>You haven't attended any events yet.</p>
          </div>
        ) : (
          <div className="events-list">
            {pastEvents.map((event) => (
              <div key={event._id} className="event-item past">
                <div className="event-item-image">
                  <img src={event.image} alt={event.name} />
                  <div className="past-badge">Completed</div>
                </div>
                <div className="event-item-content">
                  <h3>{event.name}</h3>
                  <p className="event-meta">
                    📌 {event.location} • 📅{' '}
                    {new Date(event.date).toLocaleDateString()} • 🕐{' '}
                    {event.time}
                  </p>
                  <p className="event-organizer">Organizer: {event.organizer}</p>
                  <button
                    onClick={() => handleEventClick(event._id)}
                    className="view-btn"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Summary Stats */}
      {(upcomingEvents.length > 0 || pastEvents.length > 0) && (
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <span className="stat-label">Upcoming Events</span>
              <span className="stat-value">{upcomingEvents.length}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✓</div>
            <div className="stat-info">
              <span className="stat-label">Completed Events</span>
              <span className="stat-value">{pastEvents.length}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎉</div>
            <div className="stat-info">
              <span className="stat-label">Total Registrations</span>
              <span className="stat-value">
                {upcomingEvents.length + pastEvents.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
