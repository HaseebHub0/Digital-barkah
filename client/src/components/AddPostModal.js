// components/AddPostModal.js
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { postService } from '../services/postService';

const AddPostModal = ({ isOpen, onClose, onPostCreated }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    caption: '',
    category: 'Reflection',
    media: null
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = ['Verse', 'Dua', 'Reflection', 'Motivation'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }
      setFormData({
        ...formData,
        media: file
      });
      setPreview(URL.createObjectURL(file));
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.caption.trim()) {
      setError('Caption is required');
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append('caption', formData.caption);
      data.append('category', formData.category);
      if (formData.media) {
        data.append('media', formData.media);
      }

      await postService.createPost(data);
      
      // Reset form
      setFormData({
        caption: '',
        category: 'Reflection',
        media: null
      });
      setPreview(null);
      
      if (onPostCreated) {
        onPostCreated();
      }
      
      onClose();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to create post';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setFormData({
        caption: '',
        category: 'Reflection',
        media: null
      });
      setPreview(null);
      setError('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Create New Post</h2>
            <button
              onClick={handleClose}
              disabled={loading}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-green-500 dark:focus:ring-deep-green-400"
                disabled={loading}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Caption *
              </label>
              <textarea
                name="caption"
                value={formData.caption}
                onChange={handleChange}
                rows="4"
                placeholder="Share your thoughts, a verse, dua, or reflection..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-green-500 dark:focus:ring-deep-green-400"
                disabled={loading}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.caption.length}/1000 characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image (Optional)
              </label>
              <div className="space-y-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-green-500 dark:focus:ring-deep-green-400"
                  disabled={loading}
                />
                {preview && (
                  <div className="mt-2">
                    <img
                      src={preview}
                      alt="Preview"
                      className="max-w-full h-auto max-h-64 rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setPreview(null);
                        setFormData({ ...formData, media: null });
                      }}
                      className="mt-2 text-sm text-red-600 hover:text-red-800"
                      disabled={loading}
                    >
                      Remove image
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                disabled={loading}
                className="flex-1 btn-secondary disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !formData.caption.trim()}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                {loading ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPostModal;

