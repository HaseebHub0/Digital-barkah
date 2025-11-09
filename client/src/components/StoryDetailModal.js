// components/StoryDetailModal.js
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { storyService } from '../services/storyService';

const StoryDetailModal = ({ story, isOpen, onClose, onNext, onPrevious, hasNext, hasPrevious }) => {
  const { user } = useAuth();
  const [viewed, setViewed] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('');

  const handleView = useCallback(async () => {
    if (!viewed && user?.id && story) {
      try {
        await storyService.viewStory(story._id);
        setViewed(true);
      } catch (error) {
        console.error('Error viewing story:', error);
      }
    }
  }, [viewed, user?.id, story]);

  useEffect(() => {
    if (!isOpen || !story) return;

    // Check if user has viewed
    if (user?.id && story.views) {
      const hasViewed = story.views.some(view => {
        const viewId = typeof view === 'object' && view._id ? view._id.toString() : view.toString();
        return viewId === user.id.toString();
      });
      setViewed(hasViewed);
      
      // Mark as viewed if not already
      if (!hasViewed) {
        handleView();
      }
    }

    // Calculate time remaining
    const updateTimeRemaining = () => {
      const now = new Date();
      const expires = new Date(story.expiresAt);
      const diff = expires - now;

      if (diff <= 0) {
        setTimeRemaining('Expired');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      if (hours > 0) {
        setTimeRemaining(`${hours}h ${minutes}m left`);
      } else {
        setTimeRemaining(`${minutes}m left`);
      }
    };

    updateTimeRemaining();
    const interval = setInterval(updateTimeRemaining, 60000);

    // Keyboard navigation
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight' && hasNext) {
        onNext();
      } else if (e.key === 'ArrowLeft' && hasPrevious) {
        onPrevious();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [isOpen, story, hasNext, hasPrevious, onNext, onPrevious, onClose, user?.id, handleView]);

  if (!isOpen || !story) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 text-3xl z-10"
      >
        ×
      </button>

      {/* Navigation Arrows */}
      {hasPrevious && (
        <button
          onClick={onPrevious}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 text-4xl z-10"
        >
          ‹
        </button>
      )}
      {hasNext && (
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 text-4xl z-10"
        >
          ›
        </button>
      )}

      {/* Story Content */}
      <div className="max-w-md w-full bg-gradient-to-br from-desert-beige-200 to-crescent-blue-200 rounded-2xl overflow-hidden shadow-2xl">
        {/* Story Header */}
        <div className="p-4 bg-gradient-to-b from-black/50 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-deep-green-500 flex items-center justify-center text-white font-semibold text-lg">
                {story.userName?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="text-white font-semibold">{story.userName}</h3>
                <p className="text-white/80 text-xs">{timeRemaining}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Story Body */}
        <div className="aspect-[9/16] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-desert-beige-100 to-crescent-blue-100">
          {story.mediaType === 'voice' && story.mediaUrl ? (
            <div className="w-full">
              <audio controls className="w-full mb-6">
                <source src={story.mediaUrl} type="audio/mpeg" />
                Your browser does not support audio.
              </audio>
              <p className="text-gray-800 text-center text-lg leading-relaxed">{story.content}</p>
            </div>
          ) : story.mediaType === 'image' && story.mediaUrl ? (
            <div className="w-full h-full">
              <img
                src={story.mediaUrl}
                alt="Story"
                className="w-full h-full object-cover rounded-lg"
              />
              {story.content && (
                <p className="text-gray-800 text-center mt-4 text-lg">{story.content}</p>
              )}
            </div>
          ) : (
            <p className="text-gray-800 text-center text-2xl leading-relaxed font-medium">
              {story.content}
            </p>
          )}
        </div>

        {/* Story Footer */}
        <div className="p-4 bg-white/90">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{story.views?.length || 0} views</span>
            {viewed && (
              <span className="text-deep-green-600 flex items-center space-x-1">
                <span>✓</span>
                <span>Viewed</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryDetailModal;

