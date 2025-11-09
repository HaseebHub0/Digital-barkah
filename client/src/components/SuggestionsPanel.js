// components/SuggestionsPanel.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import FollowButton from './FollowButton';

const SuggestionsPanel = () => {
  const { user } = useAuth();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = async () => {
    try {
      setLoading(true);
      const result = await userService.getSuggestions();
      setSuggestions(result.suggestions || []);
    } catch (error) {
      console.error('Error loading suggestions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollowChange = (userId, isFollowing) => {
    // Remove from suggestions when followed
    if (isFollowing) {
      setSuggestions(suggestions.filter(s => s.id !== userId));
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          🌿 Find Brothers/Sisters
        </h3>
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-deep-green-500 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          🌿 Find Brothers/Sisters
        </h3>
        <p className="text-gray-500 text-sm text-center py-4">
          No suggestions available. Start following users to see their posts!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        🌿 Find Brothers/Sisters
      </h3>
      <div className="space-y-3">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className="w-10 h-10 rounded-full bg-deep-green-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                {suggestion.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">
                  {suggestion.name}
                </p>
                {suggestion.bio && (
                  <p className="text-xs text-gray-500 truncate">
                    {suggestion.bio}
                  </p>
                )}
                {suggestion.location && (
                  <p className="text-xs text-gray-400">
                    📍 {suggestion.location}
                  </p>
                )}
                {suggestion.interests && suggestion.interests.length > 0 && (
                  <p className="text-xs text-gray-400 mt-1">
                    {suggestion.interests.slice(0, 2).join(', ')}
                  </p>
                )}
              </div>
            </div>
            <div className="ml-2 flex-shrink-0">
              <FollowButton
                userId={suggestion.id}
                initialIsFollowing={false}
                onFollowChange={(isFollowing) => handleFollowChange(suggestion.id, isFollowing)}
                size="sm"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestionsPanel;

