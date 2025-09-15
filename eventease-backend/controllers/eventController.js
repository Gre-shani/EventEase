// controllers/eventController.js

const db = require('../db');

// Create a new event (organizer only)
exports.createEvent = (req, res) => {
  const { title, description, dateTime, location, capacity } = req.body;
  const organizerId = req.user.userId;
  const role = req.user.role;

  // Only organizers can create events
  if (role !== 'organizer') {
    return res.status(403).json({ message: 'Only organizers can create events.' });
  }

  // Validate required fields
  if (!title || !dateTime || !location) {
    return res.status(400).json({ message: 'Required fields: title, dateTime, and location.' });
  }

  const query = `
    INSERT INTO events (organizerId, title, description, dateTime, location, capacity)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [organizerId, title, description, dateTime, location, capacity], (err, result) => {
    if (err) {
      console.error('Event creation error:', err);
      return res.status(500).json({ message: 'Database error during event creation.' });
    }

    res.status(201).json({ message: 'Event created successfully.', eventId: result.insertId });
  });
};

// Fetch events created by logged-in organizer
exports.getMyEvents = (req, res) => {
  const organizerId = req.user.userId;
  const role = req.user.role;

  if (role !== 'organizer') {
    return res.status(403).json({ message: 'Only organizers can access their events.' });
  }

  const query = `SELECT * FROM events WHERE organizerId = ? ORDER BY dateTime DESC`;

  db.query(query, [organizerId], (err, results) => {
    if (err) {
      console.error('Error fetching events:', err);
      return res.status(500).json({ message: 'Database error while fetching events.' });
    }

    res.json({ events: results });
  });
};

// Update an event by ID (organizer only + owner check)
exports.updateEvent = (req, res) => {
  const eventId = req.params.id;
  const organizerId = req.user.userId;
  const role = req.user.role;

  if (role !== 'organizer') {
    return res.status(403).json({ message: 'Only organizers can update events.' });
  }

  const { title, description, dateTime, location } = req.body;

  // Validate required fields if you want — or allow partial updates
  if (!title && !description && !dateTime && !location) {
    return res.status(400).json({ message: 'Provide at least one field to update.' });
  }

  // First, verify ownership: Does this event belong to the user?
  const checkQuery = 'SELECT * FROM events WHERE eventId = ? AND organizerId = ?';

  db.query(checkQuery, [eventId, organizerId], (err, results) => {
    if (err) {
      console.error('DB error during ownership check:', err);
      return res.status(500).json({ message: 'Database error during ownership check.' });
    }

    if (results.length === 0) {
      return res.status(403).json({ message: 'You do not have permission to update this event.' });
    }

    // Build dynamic update query based on provided fields
    const fields = [];
    const values = [];

    if (title) {
      fields.push('title = ?');
      values.push(title);
    }
    if (description !== undefined) {
      fields.push('description = ?');
      values.push(description);
    }
    if (dateTime) {
      fields.push('dateTime = ?');
      values.push(dateTime);
    }
    if (location) {
      fields.push('location = ?');
      values.push(location);
    }

    values.push(eventId, organizerId); // for WHERE clause

    const updateQuery = `UPDATE events SET ${fields.join(', ')} WHERE eventId = ? AND organizerId = ?`;

    db.query(updateQuery, values, (err2, result) => {
      if (err2) {
        console.error('DB error during update:', err2);
        return res.status(500).json({ message: 'Database error during update.' });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Event not found or no changes made.' });
      }

      res.json({ message: 'Event updated successfully.' });
    });
  });
};

// Delete an event by ID (organizer only + owner check)
exports.deleteEvent = (req, res) => {
  const eventId = req.params.id;
  const organizerId = req.user.userId;
  const role = req.user.role;

  if (role !== 'organizer') {
    return res.status(403).json({ message: 'Only organizers can delete events.' });
  }

  // Verify ownership before deleting
  const checkQuery = 'SELECT * FROM events WHERE eventId = ? AND organizerId = ?';

  db.query(checkQuery, [eventId, organizerId], (err, results) => {
    if (err) {
      console.error('DB error during ownership check:', err);
      return res.status(500).json({ message: 'Database error during ownership check.' });
    }

    if (results.length === 0) {
      return res.status(403).json({ message: 'You do not have permission to delete this event.' });
    }

    // Delete event
    const deleteQuery = 'DELETE FROM events WHERE eventId = ? AND organizerId = ?';

    db.query(deleteQuery, [eventId, organizerId], (err2, result) => {
      if (err2) {
        console.error('DB error during delete:', err2);
        return res.status(500).json({ message: 'Database error during delete.' });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Event not found or already deleted.' });
      }

      res.json({ message: 'Event deleted successfully.' });
    });
  });
};

// Get all upcoming events (public route)
exports.getUpcomingEvents = (req, res) => {
  const now = new Date();

  const query = `
    SELECT 
      e.eventId,
      e.title,
      e.description,
      e.location,
      e.dateTime,
      e.createdAt,
      u.firstName AS organizerFirstName,
      u.lastName AS organizerLastName
    FROM events e
    JOIN users u ON e.organizerId = u.userId
    WHERE e.dateTime >= ?
    ORDER BY e.dateTime ASC
  `;

  db.query(query, [now], (err, results) => {
    if (err) {
      console.error('Error fetching upcoming events:', err);
      return res.status(500).json({ message: 'Database error while fetching events.' });
    }

    res.json({ events: results });
  });
};

// Get all events (public route)
exports.getAllEvents = (req, res) => {
  const search = req.query.search || '';

  const query = `
    SELECT 
      e.eventId,
      e.title,
      e.description,
      e.location,
      e.dateTime,
      e.capacity,
      e.organizerId,
      e.createdAt,
      u.firstName AS organizerFirstName,
      u.lastName AS organizerLastName,
      COUNT(r.regId) AS registeredCount,
      (e.capacity - COUNT(r.regId)) AS availableSpots
    FROM events e
    JOIN users u ON e.organizerId = u.userId
    LEFT JOIN registrations r ON e.eventId = r.eventId
    WHERE (e.title LIKE ? OR e.location LIKE ?)
    AND e.dateTime > NOW()
    GROUP BY e.eventId
    ORDER BY e.dateTime ASC
  `;

  const searchValue = `%${search}%`;

  db.query(query, [searchValue, searchValue], (err, results) => {
    if (err) {
      console.error('Error fetching filtered events:', err);
      return res.status(500).json({ message: 'Database error.' });
    }

    res.json({ events: results });
  });
};
