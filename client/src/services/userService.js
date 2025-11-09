// services/userService.js
import api from '../utils/api';

export const userService = {
  followUser: async (userId) => {
    const response = await api.put(`/users/${userId}/follow`);
    return response.data;
  },

  unfollowUser: async (userId) => {
    const response = await api.put(`/users/${userId}/follow`);
    return response.data;
  },

  getSuggestions: async () => {
    const response = await api.get('/users/suggestions');
    return response.data;
  },

  getUser: async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

  getFollowStatus: async (userId) => {
    const response = await api.get(`/users/${userId}/follow-status`);
    return response.data;
  }
};

