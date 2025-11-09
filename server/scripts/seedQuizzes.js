// scripts/seedQuizzes.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Quiz = require('../models/Quiz');

dotenv.config();

const sampleQuizzes = [
  {
    question: "What is the first Surah of the Quran?",
    options: ["Al-Fatiha", "Al-Baqarah", "Al-Ikhlas", "An-Nas"],
    correctAnswer: 0,
    explanation: "Al-Fatiha is the opening chapter of the Quran and is recited in every prayer.",
    category: "Quran",
    difficulty: "Easy"
  },
  {
    question: "How many pillars of Islam are there?",
    options: ["4", "5", "6", "7"],
    correctAnswer: 1,
    explanation: "There are 5 pillars of Islam: Shahadah, Salah, Zakat, Sawm, and Hajj.",
    category: "General",
    difficulty: "Easy"
  },
  {
    question: "Which prayer is performed at dawn?",
    options: ["Dhuhr", "Fajr", "Asr", "Maghrib"],
    correctAnswer: 1,
    explanation: "Fajr is the dawn prayer, performed before sunrise.",
    category: "Fiqh",
    difficulty: "Easy"
  },
  {
    question: "What is the meaning of 'Bismillah'?",
    options: ["In the name of Allah", "Allah is Great", "Praise be to Allah", "There is no god but Allah"],
    correctAnswer: 0,
    explanation: "Bismillah means 'In the name of Allah, the Most Gracious, the Most Merciful'.",
    category: "General",
    difficulty: "Easy"
  },
  {
    question: "Which month is Ramadan?",
    options: ["8th month", "9th month", "10th month", "11th month"],
    correctAnswer: 1,
    explanation: "Ramadan is the 9th month of the Islamic lunar calendar.",
    category: "General",
    difficulty: "Easy"
  },
  {
    question: "What is the Qibla direction?",
    options: ["North", "South", "East", "Towards Kaaba in Mecca"],
    correctAnswer: 3,
    explanation: "Muslims pray facing the Kaaba in Mecca, which is the Qibla direction.",
    category: "Fiqh",
    difficulty: "Medium"
  },
  {
    question: "How many Rakat are in Maghrib prayer?",
    options: ["2", "3", "4", "5"],
    correctAnswer: 1,
    explanation: "Maghrib prayer consists of 3 Rakat.",
    category: "Fiqh",
    difficulty: "Medium"
  },
  {
    question: "Who was the first Caliph after Prophet Muhammad (PBUH)?",
    options: ["Umar ibn Al-Khattab", "Abu Bakr As-Siddiq", "Uthman ibn Affan", "Ali ibn Abi Talib"],
    correctAnswer: 1,
    explanation: "Abu Bakr As-Siddiq was the first Caliph (successor) after Prophet Muhammad (PBUH).",
    category: "History",
    difficulty: "Medium"
  },
  {
    question: "What does 'SubhanAllah' mean?",
    options: ["Allah is Great", "Glory be to Allah", "Praise be to Allah", "Allah is One"],
    correctAnswer: 1,
    explanation: "SubhanAllah means 'Glory be to Allah'.",
    category: "General",
    difficulty: "Easy"
  },
  {
    question: "Which Surah is known as the 'Heart of the Quran'?",
    options: ["Al-Fatiha", "Al-Baqarah", "Ya-Sin", "Al-Ikhlas"],
    correctAnswer: 2,
    explanation: "Surah Ya-Sin is often referred to as the 'Heart of the Quran'.",
    category: "Quran",
    difficulty: "Hard"
  }
];

const seedQuizzes = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing quizzes (optional)
    // await Quiz.deleteMany({});
    // console.log('✅ Cleared existing quizzes');

    // Insert sample quizzes
    const inserted = await Quiz.insertMany(sampleQuizzes);
    console.log(`✅ Inserted ${inserted.length} quiz questions`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding quizzes:', error);
    process.exit(1);
  }
};

seedQuizzes();

