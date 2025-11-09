// pages/IslamicFeatures.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PrayerTimes from '../components/PrayerTimes';
import DailyContent from '../components/DailyContent';
import RamadanMode from '../components/RamadanMode';
import QiblaDirection from '../components/QiblaDirection';
import IslamicQuiz from '../components/IslamicQuiz';

const IslamicFeatures = () => {
  const { user } = useAuth();
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState('');

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
        setLocationError('');
      },
      (error) => {
        setLocationError('Location access denied. Please enable location services.');
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-50">
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-deep-green-500 dark:text-deep-green-400">
              🌙 Digital Barkah - Islamic Features
            </h1>
            <Link to="/feed" className="text-gray-700 dark:text-gray-300 hover:text-deep-green-500 dark:hover:text-deep-green-400">
              ← Back to Feed
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <PrayerTimes
              latitude={location?.latitude}
              longitude={location?.longitude}
            />
            
            <DailyContent />

            <RamadanMode />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <QiblaDirection />

            <IslamicQuiz />
          </div>
        </div>

        {locationError && (
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800 text-sm mb-2">{locationError}</p>
            <button
              onClick={getLocation}
              className="btn-secondary text-sm"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default IslamicFeatures;

