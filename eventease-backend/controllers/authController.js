// controllers/authController.js

const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register new user (organizer or attendee)
exports.register = (req, res) => {
  const { firstName, lastName, email, password, role } = req.body;

  // Simple validation
  if (!firstName || !lastName || !email || !password || !role) {
    return res.status(400).json({ message: 'Please provide all required fields.' });
  }

  // Check role validity
  if (role !== 'organizer' && role !== 'attendee') {
    return res.status(400).json({ message: 'Invalid role specified.' });
  }

  // Check if user already exists
  const checkUserQuery = 'SELECT * FROM users WHERE email = ?';
  db.query(checkUserQuery, [email], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error.', error: err });

    if (results.length > 0) {
      return res.status(400).json({ message: 'Email already registered.' });
    }

    // Hash the password before saving
    bcrypt.hash(password, 10, (hashErr, hashedPassword) => {
      if (hashErr) return res.status(500).json({ message: 'Error hashing password.' });

      // Insert new user
      const insertUserQuery = 'INSERT INTO users (firstName, lastName, email, password, role) VALUES (?, ?, ?, ?, ?)';
      db.query(
        insertUserQuery,
        [firstName, lastName, email, hashedPassword, role],
        (insertErr, insertResult) => {
          if (insertErr) return res.status(500).json({ message: 'Error creating user.', error: insertErr });

          res.status(201).json({ message: 'User registered successfully.' });
        }
      );
    });
  });
};

// Login existing user
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password.' });
  }

  // Find user by email
  const findUserQuery = 'SELECT * FROM users WHERE email = ?';
  db.query(findUserQuery, [email], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error.', error: err });

    if (results.length === 0) {
      return res.status(400).json({ message: 'User not found.' });
    }

    const user = results[0];

    // Compare password
    bcrypt.compare(password, user.password, (compareErr, isMatch) => {
      if (compareErr) return res.status(500).json({ message: 'Error comparing passwords.' });

      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid credentials.' });
      }

      // Create JWT token
      const token = jwt.sign(
        { userId: user.userId, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );

      res.json({
        message: 'Login successful.',
        token,
        user: {
          userId: user.userId,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role
        }
      });
    });
  });
};
