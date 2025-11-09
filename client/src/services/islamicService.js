// services/islamicService.js
import api from '../utils/api';

export const islamicService = {
  getPrayerTimes: async (latitude, longitude) => {
    const response = await api.get(`/islamic/prayer-times?latitude=${latitude}&longitude=${longitude}`);
    return response.data;
  },

  getDailyAyah: async () => {
    const response = await api.get('/islamic/daily-ayah');
    return response.data;
  },

  getDailyHadith: async () => {
    const response = await api.get('/islamic/daily-hadith');
    return response.data;
  },

  getQiblaDirection: async (latitude, longitude) => {
    const response = await api.get(`/islamic/qibla-direction?latitude=${latitude}&longitude=${longitude}`);
    return response.data;
  },

  getRamadanStatus: async () => {
    const response = await api.get('/islamic/ramadan-status');
    return response.data;
  },

  getRamadanChallenges: async () => {
    const response = await api.get('/ramadan/challenges');
    return response.data;
  },

  getDailyDua: async (day) => {
    const params = day ? `?day=${day}` : '';
    const response = await api.get(`/ramadan/daily-dua${params}`);
    return response.data;
  },

  completeChallenge: async (day) => {
    const response = await api.post('/ramadan/challenge/complete', { day });
    return response.data;
  },

  getQuizzes: async (category, difficulty, limit = 10) => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (difficulty) params.append('difficulty', difficulty);
    params.append('limit', limit);
    
    const response = await api.get(`/quiz?${params.toString()}`);
    return response.data;
  },

  submitQuizAnswer: async (quizId, answer) => {
    const response = await api.post(`/quiz/${quizId}/submit`, { answer });
    return response.data;
  }
};

