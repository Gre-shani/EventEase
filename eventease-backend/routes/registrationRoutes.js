const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');
const { verifyToken, restrictTo } = require('../middleware/authMiddleware');

// Cancel registration
router.delete('/events/:id/register', verifyToken, restrictTo('attendee'), registrationController.cancelRegistration);

module.exports = router;
