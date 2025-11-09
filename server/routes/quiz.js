// routes/quiz.js
const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const authMiddleware = require('../middleware/auth');

// @route   GET /api/quiz
// @desc    Get quiz questions
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, difficulty, limit = 10 } = req.query;
    
    const query = {};
    if (category && ['Quran', 'Hadith', 'Fiqh', 'History', 'General'].includes(category)) {
      query.category = category;
    }
    if (difficulty && ['Easy', 'Medium', 'Hard'].includes(difficulty)) {
      query.difficulty = difficulty;
    }

    const quizzes = await Quiz.find(query)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    // Remove correct answer from response
    const quizzesWithoutAnswer = quizzes.map(quiz => ({
      _id: quiz._id,
      question: quiz.question,
      options: quiz.options,
      category: quiz.category,
      difficulty: quiz.difficulty
    }));

    res.json({
      success: true,
      quizzes: quizzesWithoutAnswer
    });
  } catch (error) {
    console.error('Get quiz error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   POST /api/quiz
// @desc    Create a quiz question (admin)
// @access  Private
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { question, options, correctAnswer, explanation, category, difficulty } = req.body;

    if (!question || !options || options.length < 2 || correctAnswer === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Question, options (min 2), and correctAnswer are required'
      });
    }

    if (correctAnswer < 0 || correctAnswer >= options.length) {
      return res.status(400).json({
        success: false,
        message: 'Correct answer index is invalid'
      });
    }

    const quiz = await Quiz.create({
      question,
      options,
      correctAnswer,
      explanation: explanation || '',
      category: category || 'General',
      difficulty: difficulty || 'Medium'
    });

    res.status(201).json({
      success: true,
      message: 'Quiz question created successfully',
      quiz: {
        _id: quiz._id,
        question: quiz.question,
        options: quiz.options,
        category: quiz.category,
        difficulty: quiz.difficulty
      }
    });
  } catch (error) {
    console.error('Create quiz error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   POST /api/quiz/:id/submit
// @desc    Submit quiz answer
// @access  Private
router.post('/:id/submit', authMiddleware, async (req, res) => {
  try {
    const { answer } = req.body;
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found'
      });
    }

    const isCorrect = parseInt(answer) === quiz.correctAnswer;

    res.json({
      success: true,
      isCorrect,
      correctAnswer: quiz.correctAnswer,
      explanation: quiz.explanation
    });
  } catch (error) {
    console.error('Submit quiz error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

