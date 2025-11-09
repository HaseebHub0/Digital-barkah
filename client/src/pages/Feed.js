// pages/Feed.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { postService } from '../services/postService';
import PostCard from '../components/PostCard';
import AddPostModal from '../components/AddPostModal';
import SuggestionsPanel from '../components/SuggestionsPanel';
import StoriesSection from '../components/StoriesSection';
import NotificationBell from '../components/NotificationBell';
import ThemeToggle from '../components/ThemeToggle';

const Feed = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showFollowing, setShowFollowing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const categories = ['', 'Verse', 'Dua', 'Reflection', 'Motivation'];

  useEffect(() => {
    loadPosts();
  }, [selectedCategory, showFollowing, page]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const result = await postService.getPosts(selectedCategory, page, 20, showFollowing);
      if (page === 1) {
        setPosts(result.posts);
      } else {
        setPosts([...posts, ...result.posts]);
      }
      setHasMore(result.pagination.page < result.pagination.pages);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = () => {
    setPage(1);
    loadPosts();
  };

  const handlePostUpdate = () => {
    loadPosts();
  };

  const handlePostDelete = (postId) => {
    setPosts(posts.filter(post => post._id !== postId));
  };

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setPage(page + 1);
    }
  };

  const handleFilterChange = (following) => {
    setShowFollowing(following);
    setSelectedCategory('');
    setPage(1);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-desert-beige-50 to-crescent-blue-50 dark:from-crescent-blue-900 dark:to-deep-green-900">
      {/* Header */}
      <nav className="bg-white dark:bg-crescent-blue-800 shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-deep-green-500 dark:text-deep-green-400">
              🌙 Digital Barkah
            </h1>
            <div className="flex items-center space-x-4">
              <Link
                to="/islamic-features"
                className="text-gray-700 dark:text-gray-300 hover:text-deep-green-500 dark:hover:text-deep-green-400 hidden md:block"
              >
                Islamic Features
              </Link>
              <Link
                to={`/profile/${user?.id}`}
                className="text-gray-700 dark:text-gray-300 hover:text-deep-green-500 dark:hover:text-deep-green-400 hidden md:block"
              >
                Profile
              </Link>
              <ThemeToggle />
              <NotificationBell />
              <span className="text-gray-700 dark:text-gray-300 hidden md:block">Welcome, {user?.name}</span>
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary"
              >
                + New Post
              </button>
              <button
                onClick={handleLogout}
                className="btn-secondary text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2">
            {/* Stories Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <StoriesSection />
            </motion.div>

            {/* Feed Filter Toggle */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="card mb-6"
            >
              <div className="flex items-center space-x-4 mb-4">
                <button
                  onClick={() => handleFilterChange(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    !showFollowing
                      ? 'bg-deep-green-500 dark:bg-deep-green-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  All Posts
                </button>
                <button
                  onClick={() => handleFilterChange(true)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    showFollowing
                      ? 'bg-deep-green-500 dark:bg-deep-green-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  Following
                </button>
              </div>

              {/* Category Filter */}
              {!showFollowing && (
                <div className="flex flex-wrap gap-2">
                  {categories.slice(1).map(category => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setPage(1);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                        selectedCategory === category
                          ? 'bg-deep-green-500 dark:bg-deep-green-600 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Posts Feed */}
            {loading && posts.length === 0 ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-green-500 dark:border-deep-green-400 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading posts...</p>
              </div>
            ) : posts.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg mb-4">
                  {showFollowing 
                    ? 'No posts from users you follow. Start following users to see their posts!'
                    : 'No posts yet'}
                </p>
                {!showFollowing && (
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn-primary"
                  >
                    Create the first post!
                  </button>
                )}
              </div>
            ) : (
              <>
                {posts.map((post, index) => (
                  <motion.div
                    key={post._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <PostCard
                      post={post}
                      onUpdate={handlePostUpdate}
                      onDelete={handlePostDelete}
                      useDuaButton={true}
                    />
                  </motion.div>
                ))}

                {hasMore && (
                  <div className="text-center mt-6">
                    <button
                      onClick={handleLoadMore}
                      disabled={loading}
                      className="btn-secondary disabled:opacity-50"
                    >
                      {loading ? 'Loading...' : 'Load More'}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sidebar - Suggestions */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <SuggestionsPanel />
            </div>
          </div>
        </div>
      </div>

      {/* Add Post Modal */}
      <AddPostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPostCreated={handlePostCreated}
      />
    </div>
  );
};

export default Feed;
