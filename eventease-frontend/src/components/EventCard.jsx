import React from 'react';

function EventCard({ event }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{event.title}</h5>
        <p className="card-text">{event.description}</p>
        <p className="card-text text-muted">
          <strong>Location:</strong> {event.location}<br />
          <strong>Date:</strong> {new Date(event.dateTime).toLocaleString()}
        </p>
        {/* Edit/Delete buttons will go here later */}
      </div>
    </div>
  );
}

export default EventCard;
