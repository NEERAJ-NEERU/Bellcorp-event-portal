const express = require('express');
const {
  registerForEvent,
  cancelRegistration,
  getUserRegistrations,
  checkRegistration,
} = require('../controllers/registrationController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, registerForEvent);
router.delete('/:eventId', protect, cancelRegistration);
router.get('/user/events', protect, getUserRegistrations);
router.get('/:eventId/check', protect, checkRegistration);

module.exports = router;
