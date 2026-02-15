const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide event name'],
      trim: true,
    },
    organizer: {
      type: String,
      required: [true, 'Please provide organizer name'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Please provide location'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Please provide event date'],
    },
    time: {
      type: String,
      required: [true, 'Please provide event time'],
    },
    description: {
      type: String,
      required: [true, 'Please provide event description'],
    },
    capacity: {
      type: Number,
      required: [true, 'Please provide event capacity'],
      min: [1, 'Capacity must be at least 1'],
    },
    registeredCount: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      enum: ['Technology', 'Business', 'Sports', 'Arts', 'Music', 'Education', 'Health', 'Social'],
      required: [true, 'Please provide event category'],
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/400x200?text=Event',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
