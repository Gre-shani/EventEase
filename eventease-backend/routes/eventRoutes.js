// routes/eventRoutes.js
const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const { verifyToken, restrictTo } = require('../middleware/authMiddleware');
const registrationController = require('../controllers/registrationController');


// Create a new event (organizer only)
router.post('/', verifyToken, restrictTo('organizer'), eventController.createEvent);
router.get('/', eventController.getAllEvents);
router.get('/my', verifyToken, restrictTo('organizer'), eventController.getMyEvents);
router.put('/:id', verifyToken, restrictTo('organizer'), eventController.updateEvent);
router.delete('/:id', verifyToken, restrictTo('organizer'), eventController.deleteEvent);

//
router.get('/my-registrations', verifyToken, restrictTo('attendee'), registrationController.getMyRegistrations);

//see all the users who registered to an event
router.get('/:id/registrations', verifyToken, restrictTo('organizer'), registrationController.getEventRegistrations);

//public routes
router.get('/upcoming', eventController.getUpcomingEvents);
router.post('/:id/register', verifyToken, registrationController.registerForEvent);


router.delete('/test', (req, res) => {
  res.json({ message: 'Delete route works!' });
});

router.get('/test', (req, res) => {
  res.send('Event route working!');
});

module.exports = router;
