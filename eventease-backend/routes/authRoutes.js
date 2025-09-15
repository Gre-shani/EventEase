// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken, restrictTo } = require('../middleware/authMiddleware');

router.get('/test', (req, res) => {
  res.send('Auth route working!');
});
// POST /api/auth
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected test route (any logged-in user)
router.get('/protected', verifyToken, (req, res) => {
  res.json({ message: 'Access granted to protected route!', user: req.user });
});

// Protected route for organizers only
router.get('/organizer-only', verifyToken, restrictTo('organizer'), (req, res) => {
  res.json({ message: 'Organizer access granted!' });
});

module.exports = router;
