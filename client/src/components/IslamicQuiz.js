// components/IslamicQuiz.js
import React, { useState, useEffect } from 'react';
import { islamicService } from '../services/islamicService';

const IslamicQuiz = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');

  useEffect(() => {
    loadQuizzes();
  }, [category]);

  const loadQuizzes = async () => {
    try {
      setLoading(true);
      const result = await islamicService.getQuizzes(category, '', 10);
      setQuizzes(result.quizzes || []);
      if (result.quizzes && result.quizzes.length > 0) {
        setCurrentQuiz(result.quizzes[0]);
      }
    } catch (error) {
      console.error('Error loading quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (answerIndex) => {
    if (showResult) return;
    
    setSelectedAnswer(answerIndex);
    try {
      const result = await islamicService.submitQuizAnswer(currentQuiz._id, answerIndex);
      setShowResult(true);
      if (result.isCorrect) {
        setScore(score + 1);
      }
      setAnswered(answered + 1);
    } catch (error) {
      console.error('Error submitting answer:', error);
    }
  };

  const handleNext = () => {
    const currentIndex = quizzes.findIndex(q => q._id === currentQuiz._id);
    if (currentIndex < quizzes.length - 1) {
      setCurrentQuiz(quizzes[currentIndex + 1]);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6">
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-deep-green-500 dark:border-deep-green-400 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (!currentQuiz) {
    return (
      <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6">
        <p className="text-gray-600 dark:text-gray-300">No quiz questions available</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">🧠 Islamic Quiz</h3>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Score: {score} / {answered}
        </div>
      </div>

      <div className="mb-4">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-deep-green-500 dark:focus:ring-deep-green-400 bg-white dark:bg-crescent-blue-700 text-gray-800 dark:text-gray-100"
        >
          <option value="">All Categories</option>
          <option value="Quran">Quran</option>
          <option value="Hadith">Hadith</option>
          <option value="Fiqh">Fiqh</option>
          <option value="History">History</option>
          <option value="General">General</option>
        </select>
      </div>

      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            currentQuiz.category === 'Quran' ? 'bg-blue-100 text-blue-800' :
            currentQuiz.category === 'Hadith' ? 'bg-green-100 text-green-800' :
            currentQuiz.category === 'Fiqh' ? 'bg-purple-100 text-purple-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {currentQuiz.category}
          </span>
          <span className="text-xs text-gray-500">{currentQuiz.difficulty}</span>
        </div>
        <p className="text-lg text-gray-800 dark:text-gray-100 mb-4">{currentQuiz.question}</p>

        <div className="space-y-2">
          {currentQuiz.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={showResult}
              className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-colors ${
                showResult
                  ? index === currentQuiz.correctAnswer
                    ? 'border-green-500 bg-green-50 dark:bg-green-900 dark:border-green-400'
                    : selectedAnswer === index && index !== currentQuiz.correctAnswer
                    ? 'border-red-500 bg-red-50 dark:bg-red-900 dark:border-red-400'
                    : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'
                  : selectedAnswer === index
                  ? 'border-deep-green-500 dark:border-deep-green-400 bg-deep-green-50 dark:bg-deep-green-900'
                  : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
              } disabled:opacity-75 text-gray-800 dark:text-gray-100`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {showResult && (
        <div className="mb-4">
          <div className={`p-3 rounded-lg ${
            selectedAnswer === currentQuiz.correctAnswer
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}>
            <p className={`font-semibold ${
              selectedAnswer === currentQuiz.correctAnswer ? 'text-green-800' : 'text-red-800'
            }`}>
              {selectedAnswer === currentQuiz.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
            </p>
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={loadQuizzes}
          className="btn-secondary text-sm"
        >
          New Quiz
        </button>
        {showResult && (
          <button
            onClick={handleNext}
            className="btn-primary text-sm"
          >
            Next Question
          </button>
        )}
      </div>
    </div>
  );
};

export default IslamicQuiz;

