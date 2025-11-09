// components/RamadanMode.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { islamicService } from '../services/islamicService';

const RamadanMode = () => {
  const { user } = useAuth();
  const [ramadanStatus, setRamadanStatus] = useState(null);
  const [dailyDua, setDailyDua] = useState(null);
  const [challenges, setChallenges] = useState([]);
  const [isRamadanMode, setIsRamadanMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRamadanData();
  }, []);

  useEffect(() => {
    // Apply Ramadan theme
    if (isRamadanMode) {
      document.documentElement.classList.add('ramadan-mode');
    } else {
      document.documentElement.classList.remove('ramadan-mode');
    }
  }, [isRamadanMode]);

  const loadRamadanData = async () => {
    try {
      setLoading(true);
      const [statusResult, duaResult, challengesResult] = await Promise.all([
        islamicService.getRamadanStatus(),
        islamicService.getDailyDua(),
        user ? islamicService.getRamadanChallenges().catch(() => ({ challenges: [] })) : Promise.resolve({ challenges: [] })
      ]);

      setRamadanStatus(statusResult.ramadan);
      setDailyDua(duaResult.dua);
      setChallenges(challengesResult.challenges || []);
      setIsRamadanMode(statusResult.ramadan.isRamadan);
    } catch (error) {
      console.error('Error loading Ramadan data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteChallenge = async (day) => {
    try {
      await islamicService.completeChallenge(day);
      loadRamadanData();
    } catch (error) {
      console.error('Error completing challenge:', error);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-deep-green-500 dark:border-deep-green-400 mx-auto"></div>
        </div>
      </div>
    );
  }

  const completedCount = challenges.filter(c => c.completed).length;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800">📅 Ramadan Mode</h3>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isRamadanMode}
            onChange={(e) => setIsRamadanMode(e.target.checked)}
            className="rounded border-gray-300 text-deep-green-500 dark:text-deep-green-400 focus:ring-deep-green-500 dark:focus:ring-deep-green-400"
          />
          <span className="text-sm text-gray-700">Enable Ramadan Theme</span>
        </label>
      </div>

      {ramadanStatus && (
        <div className="mb-4">
          {ramadanStatus.isRamadan ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 font-semibold mb-2">
                🌙 Ramadan Mubarak! Day {ramadanStatus.dayOfRamadan} of 30
              </p>
              {dailyDua && (
                <div className="mt-3">
                  <p className="text-sm font-medium text-gray-700 mb-2">Today's Dua:</p>
                  <p className="text-gray-800 mb-2">{dailyDua.text}</p>
                  {dailyDua.arabic && (
                    <p className="text-right font-arabic text-gray-700" dir="rtl">
                      {dailyDua.arabic}
                    </p>
                  )}
                  {user && (
                    <button
                      onClick={() => handleCompleteChallenge(ramadanStatus.dayOfRamadan)}
                      disabled={challenges.some(c => c.day === ramadanStatus.dayOfRamadan && c.completed)}
                      className="mt-3 btn-primary text-sm disabled:opacity-50"
                    >
                      {challenges.some(c => c.day === ramadanStatus.dayOfRamadan && c.completed)
                        ? '✓ Completed'
                        : 'Mark as Complete'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-gray-700">
                Ramadan is not currently active. Enable Ramadan Mode to prepare!
              </p>
            </div>
          )}
        </div>
      )}

      {user && ramadanStatus?.isRamadan && (
        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-2">
            Progress: {completedCount} / {ramadanStatus.dayOfRamadan} days completed
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-deep-green-500 dark:bg-deep-green-600 h-2 rounded-full transition-all"
              style={{ width: `${(completedCount / ramadanStatus.dayOfRamadan) * 100}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RamadanMode;

