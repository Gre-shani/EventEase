import React, { useEffect, useState } from 'react';
import { getMyEvents } from '../services/eventService';
import EventCard from '../components/EventCard';

function OrganizerDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getMyEvents(user.userId, token);
        setEvents(data);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [user.userId, token]);

  return (
    <div className="container mt-4">
      <h2>My Events</h2>
      {loading ? (
        <p>Loading...</p>
      ) : events.length === 0 ? (
        <p>You haven't created any events yet.</p>
      ) : (
        <div className="row">
          {events.map((event) => (
            <div className="col-md-4 mb-3" key={event.eventId}>
              <EventCard event={event} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrganizerDashboard;
