import React from 'react';
import { useNavigate } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event, onRegister, isRegistered }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/event/${event._id}`);
  };

  const handleRegisterClick = (e) => {
    e.stopPropagation();
    onRegister(event._id);
  };

  const availableSeats = event.capacity - event.registeredCount;
  const isFull = availableSeats <= 0;

  const eventDate = new Date(event.date);
  const dateString = eventDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="event-card" onClick={handleCardClick}>
      <div className="event-image">
        <img src={event.image} alt={event.name} />
        <span className="event-category">{event.category}</span>
      </div>

      <div className="event-content">
        <h3 className="event-name">{event.name}</h3>
        <p className="event-organizer">📍 {event.organizer}</p>
        <p className="event-location">📌 {event.location}</p>
        <p className="event-date">📅 {dateString}</p>
        <p className="event-time">🕐 {event.time}</p>

        <div className="event-footer">
          <div className="availability">
            {isFull ? (
              <span className="sold-out">Sold Out</span>
            ) : (
              <span className="seats-available">{availableSeats} seats left</span>
            )}
          </div>

          {isRegistered ? (
            <button className="btn btn-registered" disabled>
              ✓ Registered
            </button>
          ) : isFull ? (
            <button className="btn btn-disabled" disabled>
              Full
            </button>
          ) : (
            <button className="btn btn-register" onClick={handleRegisterClick}>
              Register
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
