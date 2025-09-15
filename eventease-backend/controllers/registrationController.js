const db = require('../db');

exports.registerForEvent = (req, res) => {
  const eventId = req.params.eventId || req.params.id;
  const userId = req.user.userId;

  // Step 1: Check if already registered
  const checkQuery = 'SELECT * FROM registrations WHERE userId = ? AND eventId = ?';
  db.query(checkQuery, [userId, eventId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Error checking registration.' });

    if (results.length > 0) {
      return res.status(400).json({ message: 'You are already registered for this event.' });
    }

    // Step 2: Check if event is full
    const capacityQuery = `
      SELECT capacity, 
        (SELECT COUNT(*) FROM registrations WHERE eventId = ?) AS registeredCount
      FROM events WHERE eventId = ?
    `;

    db.query(capacityQuery, [eventId, eventId], (err2, result) => {
      if (err2) return res.status(500).json({ message: 'Error checking event capacity.' });

      if (result.length === 0) {
        return res.status(404).json({ message: 'Event not found.' });
      }

      const { capacity, registeredCount } = result[0];
      if (registeredCount >= capacity) {
        return res.status(400).json({ message: 'Event is full. No more registrations allowed.' });
      }

      // Step 3: Insert registration
      const insertQuery = 'INSERT INTO registrations (userId, eventId) VALUES (?, ?)';
      db.query(insertQuery, [userId, eventId], (err3, result2) => {
        if (err3) return res.status(500).json({ message: 'Error registering for event.' });

        res.status(201).json({
          message: 'Registration successful.',
          registrationId: result2.insertId
        });
      });
    });
  });
};


exports.getEventRegistrations = (req, res) => {
  const eventId = req.params.id;
  const organizerId = req.user.userId;

  // Verify ownership
  const eventQuery = 'SELECT * FROM events WHERE eventId = ? AND organizerId = ?';
  db.query(eventQuery, [eventId, organizerId], (err, events) => {
    if (err) {
      console.error('Error checking event ownership:', err);
      return res.status(500).json({ message: 'Database error during ownership check.' });
    }

    if (events.length === 0) {
      return res.status(403).json({ message: 'You are not authorized to view registrations for this event.' });
    }

    // Fetch registrations
    const registrationQuery = `
      SELECT users.userId, users.firstName, users.lastName, users.email, registrations.registeredAt
      FROM registrations
      JOIN users ON registrations.userId = users.userId
      WHERE registrations.eventId = ?
    `;

    db.query(registrationQuery, [eventId], (err2, registrations) => {
      if (err2) {
        console.error('Error fetching registrations:', err2);
        return res.status(500).json({ message: 'Database error fetching registrations.' });
      }

      res.json({ registrations });
    });
  });
};

exports.getMyRegistrations = (req, res) => {
  const userId = req.user.userId;

  const query = `
    SELECT events.eventId, events.title, events.dateTime, events.location, events.description
    FROM registrations
    JOIN events ON registrations.eventId = events.eventId
    WHERE registrations.userId = ?
    ORDER BY events.dateTime ASC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error('Error fetching attendee registrations:', err);
      return res.status(500).json({ message: 'Database error fetching registrations.' });
    }

    res.json({ myRegistrations: results });
  });
};

exports.cancelRegistration = (req, res) => {
  const eventId = req.params.id;
  const userId = req.user.userId;

  const deleteQuery = 'DELETE FROM registrations WHERE userId = ? AND eventId = ?';
  db.query(deleteQuery, [userId, eventId], (err, result) => {
    if (err) {
      console.error('Error canceling registration:', err);
      return res.status(500).json({ message: 'Database error.' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'You are not registered for this event.' });
    }

    res.json({ message: 'Registration cancelled successfully.' });
  });
};


