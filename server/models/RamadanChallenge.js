// models/RamadanChallenge.js
const mongoose = require('mongoose');

const ramadanChallengeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  day: {
    type: Number,
    required: true,
    min: 1,
    max: 30
  },
  year: {
    type: Number,
    required: true
  },
  dua: {
    text: {
      type: String,
      required: true
    },
    arabic: {
      type: String,
      default: ''
    },
    translation: {
      type: String,
      default: ''
    }
  },
  completed: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Unique constraint: one challenge per user per day per year
ramadanChallengeSchema.index({ userId: 1, day: 1, year: 1 }, { unique: true });

module.exports = mongoose.model('RamadanChallenge', ramadanChallengeSchema);

