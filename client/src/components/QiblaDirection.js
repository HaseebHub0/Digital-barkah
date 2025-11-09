// components/QiblaDirection.js
import React, { useState, useEffect, useRef } from 'react';
import { islamicService } from '../services/islamicService';

const QiblaDirection = () => {
  const [bearing, setBearing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const compassRef = useRef(null);

  useEffect(() => {
    getLocation();
  }, []);

  useEffect(() => {
    if (bearing !== null && compassRef.current) {
      compassRef.current.style.transform = `rotate(${bearing}deg)`;
    }
  }, [bearing]);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        await calculateQibla(latitude, longitude);
      },
      (err) => {
        setError('Unable to retrieve your location');
        setLoading(false);
      }
    );
  };

  const calculateQibla = async (latitude, longitude) => {
    try {
      setLoading(true);
      setError('');
      const result = await islamicService.getQiblaDirection(latitude, longitude);
      setBearing(result.qibla.bearing);
    } catch (err) {
      setError('Failed to calculate Qibla direction');
      console.error('Qibla error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">🧭 Qibla Direction</h3>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-green-500 dark:border-deep-green-400 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-sm">Calculating direction...</p>
        </div>
      ) : bearing !== null ? (
        <div className="text-center">
          <div className="relative w-48 h-48 mx-auto mb-4">
            <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
            <div
              ref={compassRef}
              className="absolute inset-0 flex items-center justify-center transition-transform duration-300"
            >
              <div className="w-2 h-24 bg-deep-green-500 dark:bg-deep-green-400 rounded-full transform origin-bottom"></div>
            </div>
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-gray-600 font-bold">N</div>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-gray-600 font-bold">S</div>
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-600 font-bold">W</div>
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 font-bold">E</div>
          </div>
          <p className="text-lg font-semibold text-gray-800 mb-2">
            Qibla Direction: {bearing}°
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Face this direction to pray towards the Kaaba
          </p>
          <button
            onClick={getLocation}
            className="btn-secondary text-sm"
          >
            Refresh Location
          </button>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">Click to find Qibla direction</p>
          <button
            onClick={getLocation}
            className="btn-primary"
          >
            Find Qibla
          </button>
        </div>
      )}
    </div>
  );
};

export default QiblaDirection;

