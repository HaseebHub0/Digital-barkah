// routes/islamic.js
const express = require('express');
const router = express.Router();
const axios = require('axios');
const authMiddleware = require('../middleware/auth');
const User = require('../models/User');

// Helper function to get prayer times
const getPrayerTimes = async (latitude, longitude, date = new Date()) => {
  try {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // Using Aladhan API (free, no API key required)
    const response = await axios.get(`http://api.aladhan.com/v1/timings/${day}-${month}-${year}`, {
      params: {
        latitude,
        longitude,
        method: 2, // ISNA method
        school: 1 // Hanafi
      }
    });

    if (response.data && response.data.data) {
      const timings = response.data.data.timings;
      return {
        Fajr: timings.Fajr,
        Dhuhr: timings.Dhuhr,
        Asr: timings.Asr,
        Maghrib: timings.Maghrib,
        Isha: timings.Isha,
        date: response.data.data.date.readable,
        hijriDate: response.data.data.date.hijri.date
      };
    }
    return null;
  } catch (error) {
    console.error('Prayer times API error:', error);
    return null;
  }
};

// @route   GET /api/islamic/prayer-times
// @desc    Get prayer times for user's location
// @access  Private
router.get('/prayer-times', authMiddleware, async (req, res) => {
  try {
    const { latitude, longitude } = req.query;
    
    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      });
    }

    const prayerTimes = await getPrayerTimes(parseFloat(latitude), parseFloat(longitude));
    
    if (!prayerTimes) {
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch prayer times'
      });
    }

    res.json({
      success: true,
      prayerTimes
    });
  } catch (error) {
    console.error('Prayer times error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/islamic/daily-ayah
// @desc    Get daily Ayah
// @access  Public
router.get('/daily-ayah', async (req, res) => {
  try {
    // Using Quran.com API or Al-Quran API
    // For simplicity, we'll use a static approach with random ayah
    // In production, you'd want to use a proper API
    
    // Using Al-Quran Cloud API (free)
    const response = await axios.get('https://api.alquran.cloud/v1/ayah/random/en.asad');
    
    if (response.data && response.data.data) {
      const ayah = response.data.data;
      res.json({
        success: true,
        ayah: {
          text: ayah.text,
          surah: ayah.surah.englishName,
          number: ayah.numberInSurah,
          surahNumber: ayah.surah.number,
          arabic: ayah.text
        }
      });
    } else {
      // Fallback static ayah
      res.json({
        success: true,
        ayah: {
          text: "And whoever does righteous deeds - whether male or female - while being a believer, they will enter Paradise and will not be wronged even as much as the speck on a date seed.",
          surah: "An-Nisa",
          number: 124,
          surahNumber: 4,
          arabic: "وَمَن يَعْمَلْ مِنَ الصَّالِحَاتِ مِن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَأُولَٰئِكَ يَدْخُلُونَ الْجَنَّةَ وَلَا يُظْلَمُونَ نَقِيرًا"
        }
      });
    }
  } catch (error) {
    console.error('Daily ayah error:', error);
    // Fallback
    res.json({
      success: true,
      ayah: {
        text: "And whoever does righteous deeds - whether male or female - while being a believer, they will enter Paradise and will not be wronged even as much as the speck on a date seed.",
        surah: "An-Nisa",
        number: 124,
        surahNumber: 4,
        arabic: "وَمَن يَعْمَلْ مِنَ الصَّالِحَاتِ مِن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَأُولَٰئِكَ يَدْخُلُونَ الْجَنَّةَ وَلَا يُظْلَمُونَ نَقِيرًا"
      }
    });
  }
});

// @route   GET /api/islamic/daily-hadith
// @desc    Get daily Hadith
// @access  Public
router.get('/daily-hadith', async (req, res) => {
  try {
    // Using Hadith API (Sunnah.com API or similar)
    // For now, using a curated list approach
    const hadiths = [
      {
        text: "The best of people are those who are most beneficial to others.",
        source: "Sahih al-Bukhari",
        narrator: "Jabir ibn Abdullah"
      },
      {
        text: "None of you truly believes until he loves for his brother what he loves for himself.",
        source: "Sahih al-Bukhari",
        narrator: "Anas ibn Malik"
      },
      {
        text: "The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.",
        source: "Sahih Muslim",
        narrator: "Abu Hurairah"
      },
      {
        text: "Whoever believes in Allah and the Last Day should speak good or remain silent.",
        source: "Sahih al-Bukhari",
        narrator: "Abu Hurairah"
      },
      {
        text: "The best charity is that given in Ramadan.",
        source: "At-Tirmidhi",
        narrator: "Anas ibn Malik"
      }
    ];

    // Select based on day of year for consistency
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const hadith = hadiths[dayOfYear % hadiths.length];

    res.json({
      success: true,
      hadith
    });
  } catch (error) {
    console.error('Daily hadith error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/islamic/qibla-direction
// @desc    Calculate Qibla direction
// @access  Public
router.get('/qibla-direction', async (req, res) => {
  try {
    const { latitude, longitude } = req.query;
    
    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      });
    }

    // Kaaba coordinates
    const kaabaLat = 21.4225;
    const kaabaLon = 39.8262;

    // Calculate bearing (direction) to Kaaba
    const lat1 = parseFloat(latitude) * Math.PI / 180;
    const lat2 = kaabaLat * Math.PI / 180;
    const deltaLon = (kaabaLon - parseFloat(longitude)) * Math.PI / 180;

    const y = Math.sin(deltaLon) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLon);

    let bearing = Math.atan2(y, x);
    bearing = bearing * 180 / Math.PI;
    bearing = (bearing + 360) % 360;

    res.json({
      success: true,
      qibla: {
        bearing: Math.round(bearing),
        kaabaLocation: {
          latitude: kaabaLat,
          longitude: kaabaLon
        }
      }
    });
  } catch (error) {
    console.error('Qibla direction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/islamic/ramadan-status
// @desc    Check if it's Ramadan and get Ramadan info
// @access  Public
router.get('/ramadan-status', async (req, res) => {
  try {
    const today = new Date();
    const year = today.getFullYear();
    
    // Approximate Ramadan dates (should use proper Islamic calendar calculation)
    // Ramadan typically starts around April/March and lasts 29-30 days
    // This is a simplified check - in production, use proper Hijri calendar
    
    // For 2024: Ramadan approximately March 11 - April 9
    // For 2025: Ramadan approximately March 1 - March 30
    const ramadanDates = {
      2024: { start: new Date(2024, 2, 11), end: new Date(2024, 3, 9) },
      2025: { start: new Date(2025, 2, 1), end: new Date(2025, 2, 30) },
      2026: { start: new Date(2026, 1, 19), end: new Date(2026, 2, 20) }
    };

    const ramadan = ramadanDates[year] || ramadanDates[2024];
    const isRamadan = today >= ramadan.start && today <= ramadan.end;
    
    let dayOfRamadan = 0;
    if (isRamadan) {
      dayOfRamadan = Math.floor((today - ramadan.start) / (1000 * 60 * 60 * 24)) + 1;
    }

    res.json({
      success: true,
      ramadan: {
        isRamadan,
        dayOfRamadan,
        startDate: ramadan.start,
        endDate: ramadan.end
      }
    });
  } catch (error) {
    console.error('Ramadan status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

