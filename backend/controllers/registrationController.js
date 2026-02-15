const Registration = require('../models/Registration');
const Event = require('../models/Event');

// @desc    Register user for event
// @route   POST /api/registrations
// @access  Private
exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const userId = req.user._id;

    if (!eventId) {
      return res.status(400).json({ success: false, message: 'Event ID is required' });
    }

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Check if event has available seats
    if (event.registeredCount >= event.capacity) {
      return res.status(400).json({ success: false, message: 'Event is full' });
    }

    // Check if user is already registered
    const existingRegistration = await Registration.findOne({ userId, eventId });
    if (existingRegistration) {
      return res.status(400).json({ success: false, message: 'You are already registered for this event' });
    }

    // Create registration
    const registration = await Registration.create({ userId, eventId });

    // Update event registered count
    await Event.findByIdAndUpdate(
      eventId,
      { $inc: { registeredCount: 1 } },
      { new: true }
    );

    res.status(201).json({
      success: true,
      message: 'Successfully registered for the event',
      data: registration,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel registration
// @route   DELETE /api/registrations/:eventId
// @access  Private
exports.cancelRegistration = async (req, res) => {
  try {
    const { eventId } = req.params;
    const userId = req.user._id;

    // Find and delete registration
    const registration = await Registration.findOneAndDelete({ userId, eventId });

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }

    // Update event registered count
    await Event.findByIdAndUpdate(
      eventId,
      { $inc: { registeredCount: -1 } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Registration cancelled successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's registered events
// @route   GET /api/registrations/user/events
// @access  Private
exports.getUserRegistrations = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get all registrations for the user and populate event details
    const registrations = await Registration.find({ userId })
      .populate('eventId')
      .sort({ registrationDate: -1 });

    // Separate into upcoming and past events
    const now = new Date();
    const upcomingEvents = [];
    const pastEvents = [];

    registrations.forEach((reg) => {
      const eventDate = new Date(reg.eventId.date);
      if (eventDate > now) {
        upcomingEvents.push(reg.eventId);
      } else {
        pastEvents.push(reg.eventId);
      }
    });

    res.status(200).json({
      success: true,
      data: {
        upcomingEvents,
        pastEvents,
        totalRegistrations: registrations.length,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Check if user is registered for an event
// @route   GET /api/registrations/:eventId/check
// @access  Private
exports.checkRegistration = async (req, res) => {
  try {
    const { eventId } = req.params;
    const userId = req.user._id;

    const registration = await Registration.findOne({ userId, eventId });

    res.status(200).json({
      success: true,
      isRegistered: !!registration,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
