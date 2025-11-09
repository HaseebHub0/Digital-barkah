// models/Quiz.js
const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question is required'],
    maxlength: [500, 'Question cannot be more than 500 characters']
  },
  options: [{
    type: String,
    required: true
  }],
  correctAnswer: {
    type: Number,
    required: [true, 'Correct answer index is required'],
    min: 0
  },
  explanation: {
    type: String,
    maxlength: [1000, 'Explanation cannot be more than 1000 characters']
  },
  category: {
    type: String,
    enum: ['Quran', 'Hadith', 'Fiqh', 'History', 'General'],
    default: 'General'
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Quiz', quizSchema);

