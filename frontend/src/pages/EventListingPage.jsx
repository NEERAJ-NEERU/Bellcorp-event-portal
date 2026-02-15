import React, { useState, useEffect } from 'react';
import { eventAPI, registrationAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';
import './EventListingPage.css';

// Define categories outside component to prevent recreation
const CATEGORIES = [
  'Technology',
  'Business',
  'Sports',
  'Arts',
  'Music',
  'Education',
  'Health',
  'Social',
];

const EventListingPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [userRegistrations, setUserRegistrations] = useState(new Set());
  const { isAuthenticated } = useAuth();

  // Fetch events
  const fetchEvents = async (pageNum = 1, searchVal, catVal, locVal) => {
    setLoading(true);
    setError('');

    try {
      const response = await eventAPI.getAll({
        search: searchVal || search,
        category: catVal || category,
        location: locVal || location,
        page: pageNum,
        limit: 12,
      });

      setEvents(response.data.data);
      setTotalPages(response.data.pages);
      setPage(pageNum);
    } catch (err) {
      setError('Failed to fetch events');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user registrations if authenticated
  const fetchUserRegistrations = async () => {
    if (!isAuthenticated) return;

    try {
      const response = await registrationAPI.getUserEvents();
      const registeredEventIds = new Set(
        response.data.data.upcomingEvents.map((e) => e._id),
        ...response.data.data.pastEvents.map((e) => e._id)
      );
      setUserRegistrations(registeredEventIds);
    } catch (err) {
      console.error('Failed to fetch user registrations:', err);
    }
  };

  // Initial load
  useEffect(() => {
    fetchEvents(1, search, category, location);
    fetchUserRegistrations();
  }, []);

  // Handle search and filter changes
  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
    fetchEvents(1, value, category, location);
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setPage(1);
    fetchEvents(1, search, value, location);
  };

  const handleLocationChange = (value) => {
    setLocation(value);
    setPage(1);
    fetchEvents(1, search, category, value);
  };

  const handleRegister = async (eventId) => {
    if (!isAuthenticated) {
      alert('Please login to register for events');
      return;
    }

    try {
      await registrationAPI.register(eventId);
      setUserRegistrations((prev) => new Set(prev).add(eventId));
      alert('Successfully registered for the event!');

      // Refresh events to update registered count
      fetchEvents(page, search, category, location);
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="event-listing-container">
      <div className="listing-header">
        <h1>Discover Events</h1>
        <p>Browse and manage your event registrations</p>
      </div>

      {/* Search and Filters */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-row">
          <select
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Filter by location..."
            value={location}
            onChange={(e) => handleLocationChange(e.target.value)}
            className="filter-select"
          />
        </div>
      </div>

      {/* Error Message */}
      {error && <div className="error-message">{error}</div>}

      {/* Events Grid */}
      {loading ? (
        <LoadingSpinner />
      ) : events.length === 0 ? (
        <div className="no-events">
          <p>No events found. Try adjusting your search criteria.</p>
        </div>
      ) : (
        <>
          <div className="events-grid">
            {events.map((event) => (
              <EventCard
                key={event._id}
                event={event}
                onRegister={handleRegister}
                isRegistered={userRegistrations.has(event._id)}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button
              onClick={() => fetchEvents(page - 1, search, category, location)}
              disabled={page === 1}
              className="page-btn"
            >
              ← Previous
            </button>

            <div className="page-info">
              Page {page} of {totalPages}
            </div>

            <button
              onClick={() => fetchEvents(page + 1, search, category, location)}
              disabled={page === totalPages}
              className="page-btn"
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default EventListingPage;
