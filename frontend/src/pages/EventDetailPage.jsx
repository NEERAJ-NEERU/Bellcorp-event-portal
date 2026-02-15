import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI, registrationAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import './EventDetailPage.css';

const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        const response = await eventAPI.getById(id);
        setEvent(response.data.data);

        // Check if user is registered
        if (isAuthenticated) {
          const regResponse = await registrationAPI.checkRegistration(id);
          setIsRegistered(regResponse.data.isRegistered);
        }
      } catch (err) {
        setError('Failed to load event details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, isAuthenticated]);

  const handleRegister = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setRegistering(true);
      await registrationAPI.register(id);
      setIsRegistered(true);
      alert('Successfully registered for the event!');

      // Refresh event data
      const response = await eventAPI.getById(id);
      setEvent(response.data.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel your registration?')) {
      return;
    }

    try {
      setRegistering(true);
      await registrationAPI.cancel(id);
      setIsRegistered(false);
      alert('Registration cancelled successfully');

      // Refresh event data
      const response = await eventAPI.getById(id);
      setEvent(response.data.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Cancellation failed');
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !event) {
    return (
      <div className="event-detail-container">
        <div className="error-message">{error || 'Event not found'}</div>
        <button onClick={() => navigate('/')} className="back-btn">
          ← Back to Events
        </button>
      </div>
    );
  }

  const availableSeats = event.capacity - event.registeredCount;
  const isFull = availableSeats <= 0;
  const eventDate = new Date(event.date);
  const isPast = eventDate < new Date();

  return (
    <div className="event-detail-container">
      <button onClick={() => navigate('/')} className="back-btn">
        ← Back to Events
      </button>

      <div className="event-detail">
        <div className="event-detail-image">
          <img src={event.image} alt={event.name} />
          <span className="event-category-badge">{event.category}</span>
        </div>

        <div className="event-detail-content">
          <h1>{event.name}</h1>

          <div className="event-meta">
            <div className="meta-item">
              <span className="label">Organizer</span>
              <span className="value">{event.organizer}</span>
            </div>

            <div className="meta-item">
              <span className="label">Location</span>
              <span className="value">{event.location}</span>
            </div>

            <div className="meta-item">
              <span className="label">Date</span>
              <span className="value">
                {eventDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>

            <div className="meta-item">
              <span className="label">Time</span>
              <span className="value">{event.time}</span>
            </div>

            <div className="meta-item">
              <span className="label">Category</span>
              <span className="value">{event.category}</span>
            </div>
          </div>

          <div className="event-description">
            <h2>About This Event</h2>
            <p>{event.description}</p>
          </div>

          <div className="event-capacity">
            <h3>Capacity Information</h3>
            <div className="capacity-details">
              <div className="capacity-item">
                <span className="label">Total Capacity</span>
                <span className="value">{event.capacity} seats</span>
              </div>
              <div className="capacity-item">
                <span className="label">Registered</span>
                <span className="value">{event.registeredCount} people</span>
              </div>
              <div className="capacity-item">
                <span className="label">Available</span>
                <span
                  className={`value ${isFull ? 'full' : 'available'}`}
                >
                  {availableSeats} seats
                </span>
              </div>
            </div>

            <div className="capacity-bar">
              <div
                className="capacity-filled"
                style={{
                  width: `${(event.registeredCount / event.capacity) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <div className="event-actions">
            {isPast ? (
              <p className="event-past">This event has already passed</p>
            ) : isRegistered ? (
              <button
                onClick={handleCancel}
                disabled={registering}
                className="cancel-btn"
              >
                {registering ? 'Cancelling...' : 'Cancel Registration'}
              </button>
            ) : isFull ? (
              <p className="event-full">This event is full</p>
            ) : (
              <button
                onClick={handleRegister}
                disabled={registering}
                className="register-btn"
              >
                {registering ? 'Registering...' : 'Register Now'}
              </button>
            )}
          </div>

          {!isAuthenticated && !isPast && !isFull && (
            <p className="login-prompt">
              <a href="/login">Login</a> to register for this event
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;
