// components/PrayerTimes.js
import React, { useState, useEffect } from 'react';
import { islamicService } from '../services/islamicService';

const PrayerTimes = ({ latitude, longitude }) => {
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (latitude && longitude) {
      loadPrayerTimes();
    }
  }, [latitude, longitude]);

  const loadPrayerTimes = async () => {
    try {
      setLoading(true);
      setError('');
      const result = await islamicService.getPrayerTimes(latitude, longitude);
      setPrayerTimes(result.prayerTimes);
    } catch (err) {
      setError('Failed to load prayer times');
      console.error('Prayer times error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (time) => {
    return time || '--:--';
  };

  const getNextPrayer = () => {
    if (!prayerTimes) return null;
    
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    const prayers = [
      { name: 'Fajr', time: prayerTimes.Fajr },
      { name: 'Dhuhr', time: prayerTimes.Dhuhr },
      { name: 'Asr', time: prayerTimes.Asr },
      { name: 'Maghrib', time: prayerTimes.Maghrib },
      { name: 'Isha', time: prayerTimes.Isha }
    ];

    for (const prayer of prayers) {
      const [hours, minutes] = prayer.time.split(':').map(Number);
      const prayerTime = hours * 60 + minutes;
      if (prayerTime > currentTime) {
        return { name: prayer.name, time: prayer.time };
      }
    }
    
    // If all prayers passed, next is Fajr tomorrow
    return { name: 'Fajr', time: prayerTimes.Fajr, isTomorrow: true };
  };

  if (!latitude || !longitude) {
    return (
      <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">🕋 Prayer Times</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Enable location to see prayer times</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">🕋 Prayer Times</h3>
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-deep-green-500 dark:border-deep-green-400 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (error || !prayerTimes) {
    return (
      <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">🕋 Prayer Times</h3>
        <p className="text-red-500 dark:text-red-400 text-sm">{error || 'Failed to load prayer times'}</p>
      </div>
    );
  }

  const nextPrayer = getNextPrayer();

  return (
    <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">🕋 Prayer Times</h3>
      
      {prayerTimes.date && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {prayerTimes.date} {prayerTimes.hijriDate && `(${prayerTimes.hijriDate})`}
        </p>
      )}

      {nextPrayer && (
        <div className="bg-deep-green-50 dark:bg-deep-green-900 rounded-lg p-3 mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Next Prayer:</p>
          <p className="text-lg font-semibold text-deep-green-600 dark:text-deep-green-400">
            {nextPrayer.name} {nextPrayer.time}
            {nextPrayer.isTomorrow && ' (Tomorrow)'}
          </p>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex justify-between items-center py-2 border-b dark:border-gray-700">
          <span className="font-medium text-gray-700 dark:text-gray-300">Fajr</span>
          <span className="text-gray-800 dark:text-gray-100">{formatTime(prayerTimes.Fajr)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b dark:border-gray-700">
          <span className="font-medium text-gray-700 dark:text-gray-300">Dhuhr</span>
          <span className="text-gray-800 dark:text-gray-100">{formatTime(prayerTimes.Dhuhr)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b dark:border-gray-700">
          <span className="font-medium text-gray-700 dark:text-gray-300">Asr</span>
          <span className="text-gray-800 dark:text-gray-100">{formatTime(prayerTimes.Asr)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b dark:border-gray-700">
          <span className="font-medium text-gray-700 dark:text-gray-300">Maghrib</span>
          <span className="text-gray-800 dark:text-gray-100">{formatTime(prayerTimes.Maghrib)}</span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="font-medium text-gray-700 dark:text-gray-300">Isha</span>
          <span className="text-gray-800 dark:text-gray-100">{formatTime(prayerTimes.Isha)}</span>
        </div>
      </div>
    </div>
  );
};

export default PrayerTimes;

