const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const userController = require('../controllers/userController');

// Only attendees can view their registrations
router.get('/me/registrations', verifyToken, userController.getMyRegistrations);

module.exports = router;
