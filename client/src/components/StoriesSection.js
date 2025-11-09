// components/StoriesSection.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { storyService } from '../services/storyService';
import StoryCard from './StoryCard';
import AddStoryModal from './AddStoryModal';
import StoryDetailModal from './StoryDetailModal';

const StoriesSection = () => {
  const { user } = useAuth();
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  useEffect(() => {
    loadStories();
    // Refresh stories every minute to remove expired ones
    const interval = setInterval(loadStories, 60000);
    return () => clearInterval(interval);
  }, []);

  const loadStories = async () => {
    try {
      setLoading(true);
      const result = await storyService.getStories();
      setStories(result.stories || []);
    } catch (error) {
      console.error('Error loading stories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStoryCreated = () => {
    loadStories();
  };

  const handleStoryClick = (story, index) => {
    setSelectedStoryIndex(index);
    setIsDetailModalOpen(true);
  };

  const handleNextStory = () => {
    const allStories = Object.values(storiesByUser).flatMap(userStories => userStories.stories);
    if (selectedStoryIndex !== null && selectedStoryIndex < allStories.length - 1) {
      setSelectedStoryIndex(selectedStoryIndex + 1);
    }
  };

  const handlePreviousStory = () => {
    if (selectedStoryIndex !== null && selectedStoryIndex > 0) {
      setSelectedStoryIndex(selectedStoryIndex - 1);
    }
  };

  const handleCloseDetail = () => {
    setIsDetailModalOpen(false);
    setSelectedStoryIndex(null);
  };

  // Group stories by user
  const storiesByUser = stories.reduce((acc, story) => {
    const userId = story.userId?._id || story.userId;
    if (!acc[userId]) {
      acc[userId] = {
        user: {
          id: userId,
          name: story.userName,
          profilePic: story.userProfilePic
        },
        stories: []
      };
    }
    acc[userId].stories.push(story);
    return acc;
  }, {});

  // Flatten all stories for navigation
  const allStories = Object.values(storiesByUser).flatMap(userStories => userStories.stories);
  const currentStory = selectedStoryIndex !== null ? allStories[selectedStoryIndex] : null;

  if (loading) {
    return (
      <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center space-x-4 overflow-x-auto">
          <div className="animate-pulse flex space-x-4">
            <div className="w-20 h-20 rounded-full bg-gray-200"></div>
            <div className="w-20 h-20 rounded-full bg-gray-200"></div>
            <div className="w-20 h-20 rounded-full bg-gray-200"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">📖 Stories (24h)</h3>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary text-sm"
          >
            + Add Story
          </button>
        </div>

        {Object.keys(storiesByUser).length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400 mb-4">No active stories</p>
            <p className="text-sm text-gray-400 dark:text-gray-500">
              Share a reminder, good deed, or reflection that expires in 24 hours
            </p>
          </div>
        ) : (
          <div className="flex items-center space-x-4 overflow-x-auto pb-2">
            {/* Add Story Button - Circular */}
            <div className="flex-shrink-0">
              <button
                onClick={() => setIsModalOpen(true)}
                className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center hover:border-deep-green-500 dark:hover:border-deep-green-400 transition-colors bg-gray-50 dark:bg-gray-700 group"
              >
                <div className="text-3xl text-gray-400 dark:text-gray-500 group-hover:text-deep-green-500 dark:group-hover:text-deep-green-400 mb-1">+</div>
                <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">Add Story</div>
              </button>
            </div>

            {/* User Stories - Circular */}
            {Object.values(storiesByUser).map((userStories) => {
              const allStories = Object.values(storiesByUser).flatMap(us => us.stories);
              const storyIndex = allStories.findIndex(s => s._id === userStories.stories[0]._id);
              return (
                <div key={userStories.user.id} className="flex-shrink-0">
                  <StoryCard
                    story={userStories.stories[0]} // Show first story
                    onClick={() => handleStoryClick(userStories.stories[0], storyIndex)}
                  />
                </div>
              );
            })}
          </div>
        )}

        <AddStoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onStoryCreated={handleStoryCreated}
        />
      </div>

      {/* Story Detail Modal */}
      {currentStory && (
        <StoryDetailModal
          story={currentStory}
          isOpen={isDetailModalOpen}
          onClose={handleCloseDetail}
          onNext={handleNextStory}
          onPrevious={handlePreviousStory}
          hasNext={selectedStoryIndex !== null && selectedStoryIndex < allStories.length - 1}
          hasPrevious={selectedStoryIndex !== null && selectedStoryIndex > 0}
        />
      )}
    </>
  );
};

export default StoriesSection;

