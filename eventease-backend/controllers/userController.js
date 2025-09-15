const db = require('../db');

exports.getMyRegistrations = (req, res) => {
  const userId = req.user.userId;

  const query = `
    SELECT 
      e.eventId,
      e.title,
      e.description,
      e.location,
      e.dateTime,
      e.capacity,
      r.registeredAt
    FROM registrations r
    JOIN events e ON r.eventId = e.eventId
    WHERE r.userId = ?
    ORDER BY e.dateTime ASC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error('Error fetching attendee registrations:', err);
      return res.status(500).json({ message: 'Database error.' });
    }

    res.json({ myEvents: results });
  });
};
