// pages/Profile.js
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import { postService } from '../services/postService';
import PostCard from '../components/PostCard';
import FollowButton from '../components/FollowButton';
import ThemeToggle from '../components/ThemeToggle';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [profileUser, setProfileUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  const isOwnProfile = !id || id === currentUser?.id;

  useEffect(() => {
    loadProfile();
  }, [id]);

  useEffect(() => {
    if (profileUser) {
      loadPosts();
      checkFollowStatus();
    }
  }, [profileUser, id]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const userId = id || currentUser?.id;
      if (!userId) {
        navigate('/login');
        return;
      }
      const data = await userService.getUser(userId);
      setProfileUser(data.user);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadPosts = async () => {
    try {
      setPostsLoading(true);
      const userId = id || currentUser?.id;
      // Get all posts and filter by userId on frontend, or create a backend route
      const result = await postService.getPosts('', 1, 50, false);
      const userPosts = result.posts.filter(post => 
        post.userId?._id === userId || post.userId === userId
      );
      setPosts(userPosts);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setPostsLoading(false);
    }
  };

  const checkFollowStatus = async () => {
    if (!id || id === currentUser?.id) return;
    try {
      const data = await userService.getFollowStatus(id);
      setIsFollowing(data.isFollowing);
    } catch (error) {
      console.error('Error checking follow status:', error);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-desert-beige-50 to-crescent-blue-50 dark:from-crescent-blue-900 dark:to-deep-green-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-desert-beige-50 to-crescent-blue-50 dark:from-crescent-blue-900 dark:to-deep-green-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 text-xl">User not found</p>
          <Link to="/feed" className="text-deep-green-500 dark:text-deep-green-400 mt-4 inline-block">
            ← Back to Feed
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-desert-beige-50 to-crescent-blue-50 dark:from-crescent-blue-900 dark:to-deep-green-900">
      {/* Header */}
      <nav className="bg-white dark:bg-crescent-blue-800 shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/feed" className="text-2xl font-bold text-deep-green-500 dark:text-deep-green-400">
              🌙 Digital Barkah
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                to="/feed"
                className="text-gray-700 dark:text-gray-300 hover:text-deep-green-500 dark:hover:text-deep-green-400"
              >
                Feed
              </Link>
              <Link
                to="/islamic-features"
                className="text-gray-700 dark:text-gray-300 hover:text-deep-green-500 dark:hover:text-deep-green-400 hidden md:block"
              >
                Islamic Features
              </Link>
              <ThemeToggle />
              {isOwnProfile && (
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-lg p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            {/* Profile Picture */}
            <div className="relative">
              {profileUser.profilePic ? (
                <img
                  src={profileUser.profilePic}
                  alt={profileUser.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-deep-green-500 dark:border-deep-green-400"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-deep-green-400 to-deep-green-600 flex items-center justify-center border-4 border-deep-green-500 dark:border-deep-green-400">
                  <span className="text-white text-4xl font-bold">
                    {profileUser.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                {profileUser.name}
              </h1>
              
              {profileUser.bio && (
                <p className="text-gray-600 dark:text-gray-300 mb-4">{profileUser.bio}</p>
              )}

              {profileUser.location && (
                <p className="text-gray-500 dark:text-gray-400 mb-2">
                  📍 {profileUser.location}
                </p>
              )}

              {profileUser.favAyah && (
                <div className="bg-deep-green-50 dark:bg-deep-green-900/30 rounded-lg p-4 mb-4">
                  <p className="text-deep-green-800 dark:text-deep-green-200 font-arabic text-right text-lg mb-2">
                    {profileUser.favAyah}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Favorite Ayah</p>
                </div>
              )}

              {/* Stats */}
              <div className="flex space-x-6 justify-center md:justify-start">
                <div className="text-center">
                  <div className="text-2xl font-bold text-deep-green-600 dark:text-deep-green-400">
                    {profileUser.postsCount || 0}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-deep-green-600 dark:text-deep-green-400">
                    {profileUser.followersCount || 0}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-deep-green-600 dark:text-deep-green-400">
                    {profileUser.followingCount || 0}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Following</div>
                </div>
              </div>

              {/* Follow Button (if not own profile) */}
              {!isOwnProfile && (
                <div className="mt-4">
                  <FollowButton
                    userId={id}
                    isFollowing={isFollowing}
                    onFollowChange={(following) => setIsFollowing(following)}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Additional Info */}
          {(profileUser.madhhab || profileUser.interests?.length > 0) && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-4">
                {profileUser.madhhab && (
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Madhhab:</span>
                    <span className="ml-2 text-gray-800 dark:text-gray-200 font-semibold">
                      {profileUser.madhhab}
                    </span>
                  </div>
                )}
                {profileUser.interests?.length > 0 && (
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Interests:</span>
                    <span className="ml-2 text-gray-800 dark:text-gray-200">
                      {profileUser.interests.join(', ')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>

        {/* Posts Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Posts ({posts.length})
          </h2>

          {postsLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-green-500 mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">Loading posts...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-lg p-12 text-center">
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {isOwnProfile ? "You haven't posted anything yet." : "This user hasn't posted anything yet."}
              </p>
              {isOwnProfile && (
                <Link
                  to="/feed"
                  className="mt-4 inline-block btn-primary"
                >
                  Create Your First Post
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  onUpdate={loadPosts}
                  onDelete={loadPosts}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;

