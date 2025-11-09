// services/postService.js
import api from '../utils/api';

export const postService = {
  createPost: async (formData) => {
    const response = await api.post('/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  getPosts: async (category = '', page = 1, limit = 20, following = false) => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (following) params.append('following', 'true');
    params.append('page', page);
    params.append('limit', limit);
    
    const response = await api.get(`/posts?${params.toString()}`);
    return response.data;
  },

  getPost: async (postId) => {
    const response = await api.get(`/posts/${postId}`);
    return response.data;
  },

  likePost: async (postId) => {
    const response = await api.put(`/posts/${postId}/like`);
    return response.data;
  },

  sendDua: async (postId) => {
    const response = await api.put(`/posts/${postId}/dua`);
    return response.data;
  },

  getPostUpdates: async (postId) => {
    const response = await api.get(`/posts/${postId}/updates`);
    return response.data;
  },

  addComment: async (postId, text) => {
    const response = await api.post(`/posts/${postId}/comment`, { text });
    return response.data;
  },

  deletePost: async (postId) => {
    const response = await api.delete(`/posts/${postId}`);
    return response.data;
  }
};

