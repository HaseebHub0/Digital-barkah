// components/StoryCard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { storyService } from '../services/storyService';

const StoryCard = ({ story, onClick }) => {
  const { user } = useAuth();
  const [viewed, setViewed] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('');

  useEffect(() => {
    // Check if user has viewed
    if (user?.id && story.views) {
      const hasViewed = story.views.some(view => {
        const viewId = typeof view === 'object' && view._id ? view._id.toString() : view.toString();
        return viewId === user.id.toString();
      });
      setViewed(hasViewed);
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
        setTimeRemaining(`${hours}h ${minutes}m`);
      } else {
        setTimeRemaining(`${minutes}m`);
      }
    };

    updateTimeRemaining();
    const interval = setInterval(updateTimeRemaining, 60000);

    return () => clearInterval(interval);
  }, [story, user?.id]);

  return (
    <div 
      className="relative cursor-pointer group"
      onClick={onClick}
    >
      {/* Circular Story Frame */}
      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-deep-green-500 group-hover:border-deep-green-600 transition-all shadow-lg group-hover:shadow-xl">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-desert-beige-200 to-crescent-blue-200 flex items-center justify-center">
          {/* User Initial */}
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-deep-green-400 to-deep-green-600">
            <span className="text-white font-bold text-xl md:text-2xl">
              {story.userName?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
        </div>

        {/* Viewed Indicator */}
        {viewed && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
        )}
      </div>

      {/* User Name Below */}
      <p className="text-center text-xs mt-2 text-gray-700 dark:text-gray-300 max-w-[80px] truncate">
        {story.userName}
      </p>

      {/* Time Remaining Badge */}
      <div className="absolute -top-1 -right-1 bg-deep-green-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-semibold">
        {timeRemaining}
      </div>
    </div>
  );
};

export default StoryCard;

