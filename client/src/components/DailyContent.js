// components/DailyContent.js
import React, { useState, useEffect } from 'react';
import { islamicService } from '../services/islamicService';

const DailyContent = () => {
  const [ayah, setAyah] = useState(null);
  const [hadith, setHadith] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ayah');

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      const [ayahResult, hadithResult] = await Promise.all([
        islamicService.getDailyAyah(),
        islamicService.getDailyHadith()
      ]);
      setAyah(ayahResult.ayah);
      setHadith(hadithResult.hadith);
    } catch (error) {
      console.error('Error loading daily content:', error);
    } finally {
      setLoading(false);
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

  return (
    <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6">
      <div className="flex space-x-2 mb-4 border-b dark:border-gray-700">
        <button
          onClick={() => setActiveTab('ayah')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'ayah'
              ? 'text-deep-green-500 dark:text-deep-green-400 border-b-2 border-deep-green-500 dark:border-deep-green-400'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
          }`}
        >
          📖 Daily Ayah
        </button>
        <button
          onClick={() => setActiveTab('hadith')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'hadith'
              ? 'text-deep-green-500 dark:text-deep-green-400 border-b-2 border-deep-green-500 dark:border-deep-green-400'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
          }`}
        >
          💬 Daily Hadith
        </button>
      </div>

      {activeTab === 'ayah' && ayah && (
        <div>
          <div className="mb-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              {ayah.surah} - Ayah {ayah.number}
            </p>
            <p className="text-lg text-gray-800 dark:text-gray-100 leading-relaxed mb-3">
              {ayah.text}
            </p>
            {ayah.arabic && (
              <p className="text-xl text-right font-arabic text-gray-700 dark:text-gray-200 mb-2 arabic-text" dir="rtl">
                {ayah.arabic}
              </p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'hadith' && hadith && (
        <div>
          <p className="text-lg text-gray-800 dark:text-gray-100 leading-relaxed mb-4">
            "{hadith.text}"
          </p>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p className="font-medium">{hadith.source}</p>
            {hadith.narrator && (
              <p className="mt-1">Narrated by {hadith.narrator}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyContent;

