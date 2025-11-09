// components/FollowButton.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';

const FollowButton = ({ userId, initialIsFollowing, onFollowChange, size = 'md' }) => {
  const { user } = useAuth();
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing || false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsFollowing(initialIsFollowing || false);
  }, [initialIsFollowing]);

  // Don't show button if it's the current user
  if (user?.id === userId) {
    return null;
  }

  const handleFollow = async () => {
    setLoading(true);
    try {
      const result = await userService.followUser(userId);
      setIsFollowing(result.isFollowing);
      if (onFollowChange) {
        onFollowChange(result.isFollowing, result.followersCount);
      }
    } catch (error) {
      console.error('Follow error:', error);
    } finally {
      setLoading(false);
    }
  };

  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      onClick={handleFollow}
      disabled={loading}
      className={`${sizeClasses[size]} font-medium rounded-lg transition-colors disabled:opacity-50 ${
        isFollowing
          ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          : 'bg-deep-green-500 dark:bg-deep-green-600 text-white hover:bg-deep-green-600 dark:hover:bg-deep-green-700'
      }`}
    >
      {loading ? '...' : isFollowing ? 'Following' : 'Follow'}
    </button>
  );
};

export default FollowButton;

