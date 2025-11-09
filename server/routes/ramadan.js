// routes/ramadan.js
const express = require('express');
const router = express.Router();
const RamadanChallenge = require('../models/RamadanChallenge');
const authMiddleware = require('../middleware/auth');

// Daily duas for Ramadan (30 days)
const dailyDuas = [
  { day: 1, text: "O Allah, make my fasts a shield against sins and my prayers a means of Your pleasure.", arabic: "اللهم اجعل صيامي فيه صيام الصائمين وقيامي فيه قيام القائمين", translation: "Allahumma aj'al siyami fihi siyam as-sa'imina wa qiyami fihi qiyam al-qa'imina" },
  { day: 2, text: "O Allah, bring me near to Your approval and distance me from Your anger and punishment.", arabic: "اللهم قربني فيه إلى مرضاتك وجنبني فيه من سخطك ونقماتك", translation: "Allahumma qarribni fihi ila mardatika wa jannibni fihi min sakhatika wa niqamatika" },
  { day: 3, text: "O Allah, grant me mindfulness of You, fear of You, and abstinence from worldly desires.", arabic: "اللهم ارزقني فيه الذكر والتفكر والاعتبار", translation: "Allahumma arzuqni fihi adh-dhikr wa at-tafakkur wa al-i'tibar" },
  // Add more duas for all 30 days...
];

// @route   GET /api/ramadan/challenges
// @desc    Get Ramadan challenges for current user
// @access  Private
router.get('/challenges', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const year = new Date().getFullYear();
    
    const challenges = await RamadanChallenge.find({ userId, year })
      .sort({ day: 1 });

    res.json({
      success: true,
      challenges
    });
  } catch (error) {
    console.error('Get challenges error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/ramadan/daily-dua
// @desc    Get daily dua for today
// @access  Public
router.get('/daily-dua', async (req, res) => {
  try {
    const { day } = req.query;
    const dayNumber = day ? parseInt(day) : new Date().getDate();
    
    if (dayNumber < 1 || dayNumber > 30) {
      return res.status(400).json({
        success: false,
        message: 'Day must be between 1 and 30'
      });
    }

    const dua = dailyDuas[dayNumber - 1] || dailyDuas[0];

    res.json({
      success: true,
      dua: {
        day: dayNumber,
        ...dua
      }
    });
  } catch (error) {
    console.error('Get daily dua error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   POST /api/ramadan/challenge/complete
// @desc    Mark daily challenge as complete
// @access  Private
router.post('/challenge/complete', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { day } = req.body;
    const year = new Date().getFullYear();

    if (!day || day < 1 || day > 30) {
      return res.status(400).json({
        success: false,
        message: 'Valid day (1-30) is required'
      });
    }

    let challenge = await RamadanChallenge.findOne({ userId, day, year });

    if (!challenge) {
      const dua = dailyDuas[day - 1] || dailyDuas[0];
      challenge = await RamadanChallenge.create({
        userId,
        day,
        year,
        dua: {
          text: dua.text,
          arabic: dua.arabic,
          translation: dua.translation
        },
        completed: true,
        completedAt: new Date()
      });
    } else {
      challenge.completed = true;
      challenge.completedAt = new Date();
      await challenge.save();
    }

    res.json({
      success: true,
      message: 'Challenge completed successfully',
      challenge
    });
  } catch (error) {
    console.error('Complete challenge error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

