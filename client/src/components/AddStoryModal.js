// components/AddStoryModal.js
import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { storyService } from '../services/storyService';

const AddStoryModal = ({ isOpen, onClose, onStoryCreated }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    content: '',
    mediaType: 'text',
    media: null
  });
  const [preview, setPreview] = useState(null);
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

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
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }
      setFormData({
        ...formData,
        media: file,
        mediaType: file.type.startsWith('audio/') ? 'voice' : 'image'
      });
      
      if (file.type.startsWith('image/')) {
        setPreview(URL.createObjectURL(file));
      }
      setError('');
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioBlob(audioBlob);
        setFormData({
          ...formData,
          media: audioBlob,
          mediaType: 'voice'
        });
      };

      mediaRecorder.start();
      setRecording(true);
    } catch (error) {
      setError('Microphone access denied');
      console.error('Recording error:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setRecording(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.content.trim() && !formData.media) {
      setError('Please add text content or media');
      return;
    }

    if (formData.content.length > 500) {
      setError('Story cannot be more than 500 characters');
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      if (formData.content) {
        data.append('content', formData.content);
      } else {
        data.append('content', 'Shared a reminder');
      }
      data.append('mediaType', formData.mediaType);
      if (formData.media) {
        data.append('media', formData.media);
      }

      await storyService.createStory(data);
      
      // Reset form
      setFormData({
        content: '',
        mediaType: 'text',
        media: null
      });
      setPreview(null);
      setAudioBlob(null);
      
      if (onStoryCreated) {
        onStoryCreated();
      }
      
      onClose();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to create story';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      stopRecording();
      setFormData({
        content: '',
        mediaType: 'text',
        media: null
      });
      setPreview(null);
      setAudioBlob(null);
      setError('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Share a Story</h2>
            <button
              onClick={handleClose}
              disabled={loading}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Share a reminder, good deed, or reflection. Stories expire in 24 hours.
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content (Optional)
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows="4"
                placeholder="Share a reminder, good deed, or reflection..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-green-500 dark:focus:ring-deep-green-400"
                disabled={loading}
                maxLength={500}
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.content.length}/500 characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add Media (Optional)
              </label>
              <div className="space-y-2">
                <input
                  type="file"
                  accept="image/*,audio/*"
                  onChange={handleFileChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-green-500 dark:focus:ring-deep-green-400"
                  disabled={loading || recording}
                />
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">OR</span>
                  {recording ? (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                      disabled={loading}
                    >
                      <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
                      Stop Recording
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={startRecording}
                      className="flex items-center space-x-2 px-4 py-2 bg-deep-green-500 text-white rounded-lg hover:bg-deep-green-600"
                      disabled={loading}
                    >
                      🎤 Record Voice
                    </button>
                  )}
                </div>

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

                {audioBlob && (
                  <div className="mt-2">
                    <audio controls src={URL.createObjectURL(audioBlob)} className="w-full">
                      Your browser does not support audio.
                    </audio>
                    <button
                      type="button"
                      onClick={() => {
                        setAudioBlob(null);
                        setFormData({ ...formData, media: null });
                      }}
                      className="mt-2 text-sm text-red-600 hover:text-red-800"
                      disabled={loading}
                    >
                      Remove audio
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                disabled={loading || recording}
                className="flex-1 btn-secondary disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || recording || (!formData.content.trim() && !formData.media)}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                {loading ? 'Sharing...' : 'Share Story'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddStoryModal;

