// components/PostCard.js
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { postService } from '../services/postService';
import { userService } from '../services/userService';
import FollowButton from './FollowButton';

const PostCard = ({ post, onUpdate, onDelete, useDuaButton = true }) => {
  const { user } = useAuth();
  const [isFollowingAuthor, setIsFollowingAuthor] = useState(false);
  
  // Check if user has liked the post
  const checkIsLiked = () => {
    if (!user?.id || !post.likes) return false;
    return post.likes.some(like => {
      const likeId = typeof like === 'object' && like._id ? like._id.toString() : like.toString();
      return likeId === user.id.toString();
    });
  };

  // Check if user has sent Dua
  const checkHasDua = () => {
    if (!user?.id || !post.duas) return false;
    return post.duas.some(dua => {
      const duaId = typeof dua === 'object' && dua._id ? dua._id.toString() : dua.toString();
      return duaId === user.id.toString();
    });
  };

  const [isLiked, setIsLiked] = useState(checkIsLiked());
  const [hasDua, setHasDua] = useState(checkHasDua());
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [duasCount, setDuasCount] = useState(post.duas?.length || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post.comments || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [commentError, setCommentError] = useState('');
  const updateIntervalRef = useRef(null);

  // Check follow status on mount
  useEffect(() => {
    const checkFollowStatus = async () => {
      if (user?.id && (post.userId?._id || post.userId)) {
        try {
          const result = await userService.getFollowStatus(post.userId?._id || post.userId);
          setIsFollowingAuthor(result.isFollowing);
        } catch (error) {
          console.error('Error checking follow status:', error);
        }
      }
    };
    checkFollowStatus();
  }, [user?.id, post.userId]);

  // Real-time updates polling
  useEffect(() => {
    if (showComments || isLiked || hasDua) {
      // Poll for updates every 5 seconds when comments are open or user has interacted
      updateIntervalRef.current = setInterval(async () => {
        try {
          const updates = await postService.getPostUpdates(post._id);
          setLikesCount(updates.likes);
          setDuasCount(updates.duas);
          
          // Update comments if comments section is open
          if (showComments) {
            setComments(updates.commentsList || []);
          }
          
          // Update like/dua status
          if (user?.id) {
            const userLiked = updates.likesList?.some(like => {
              const likeId = typeof like === 'object' && like._id ? like._id.toString() : like.toString();
              return likeId === user.id.toString();
            });
            setIsLiked(userLiked || false);

            const userHasDua = updates.duasList?.some(dua => {
              const duaId = typeof dua === 'object' && dua._id ? dua._id.toString() : dua.toString();
              return duaId === user.id.toString();
            });
            setHasDua(userHasDua || false);
          }
        } catch (error) {
          console.error('Update polling error:', error);
        }
      }, 5000);
    }

    return () => {
      if (updateIntervalRef.current) {
        clearInterval(updateIntervalRef.current);
      }
    };
  }, [showComments, isLiked, hasDua, post._id, user?.id]);

  const handleLike = async () => {
    try {
      setError('');
      const result = await postService.likePost(post._id);
      setIsLiked(result.isLiked);
      setLikesCount(result.likes);
      if (onUpdate) onUpdate();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to like post');
      console.error('Like error:', error);
    }
  };

  const handleDua = async () => {
    try {
      setError('');
      const result = await postService.sendDua(post._id);
      setHasDua(result.hasDua);
      setDuasCount(result.duas);
      if (onUpdate) onUpdate();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to send Dua');
      console.error('Dua error:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setLoading(true);
    setCommentError('');
    try {
      const result = await postService.addComment(post._id, commentText);
      setComments([...comments, result.comment]);
      setCommentText('');
      if (onUpdate) onUpdate();
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to add comment';
      setCommentError(errorMsg);
      console.error('Comment error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postService.deletePost(post._id);
        if (onDelete) onDelete(post._id);
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  const isOwner = user?.id === post.userId?._id || user?.id === post.userId;

  const categoryColors = {
    Verse: 'bg-blue-100 text-blue-800',
    Dua: 'bg-green-100 text-green-800',
    Reflection: 'bg-purple-100 text-purple-800',
    Motivation: 'bg-orange-100 text-orange-800'
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white dark:bg-crescent-blue-800 rounded-lg shadow-md overflow-hidden mb-6"
    >
      {/* Post Header */}
      <div className="p-4 border-b dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-deep-green-500 dark:bg-deep-green-600 flex items-center justify-center text-white font-semibold">
              {post.userName?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-100">{post.userName}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {new Date(post.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <FollowButton
              userId={post.userId?._id || post.userId}
              initialIsFollowing={isFollowingAuthor}
              onFollowChange={(isFollowing) => setIsFollowingAuthor(isFollowing)}
              size="sm"
            />
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[post.category] || categoryColors.Reflection}`}>
              {post.category}
            </span>
            {isOwner && (
              <button
                onClick={handleDelete}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="p-4">
        <p className="text-gray-800 dark:text-gray-100 whitespace-pre-wrap mb-4">{post.caption}</p>
        
        {post.mediaUrl && (
          <div className="mb-4 rounded-lg overflow-hidden">
            <img
              src={post.mediaUrl}
              alt="Post media"
              className="w-full h-auto max-h-96 object-cover"
            />
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="px-4 pb-2">
          <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-red-700 text-sm">
            {error}
          </div>
        </div>
      )}

      {/* Post Actions */}
      <div className="px-4 py-3 border-t dark:border-gray-700 bg-gray-50 dark:bg-crescent-blue-900">
        <div className="flex items-center space-x-6 mb-3">
            {useDuaButton ? (
            // Show Dua button instead of Like
            <button
              onClick={handleDua}
              className={`flex items-center space-x-2 transition-colors ${
                hasDua 
                  ? 'text-deep-green-600 dark:text-deep-green-400 hover:text-deep-green-700' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-deep-green-600 dark:hover:text-deep-green-400'
              }`}
              title="Send Dua for you"
            >
              <span className="text-xl">{hasDua ? '🌿' : '🌱'}</span>
              <span className="text-sm font-medium">
                {hasDua ? 'Dua sent' : 'Dua for you'} ({duasCount})
              </span>
            </button>
          ) : (
            // Show Like button
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 transition-colors ${
                isLiked 
                  ? 'text-red-500 hover:text-red-600' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-red-500'
              }`}
            >
              <span className="text-xl">{isLiked ? '❤️' : '🤍'}</span>
              <span className="text-sm font-medium">{likesCount}</span>
            </button>
          )}
          
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
          >
            <span className="text-xl">💬</span>
            <span className="text-sm font-medium">{comments.length}</span>
          </button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-4 space-y-3">
            {commentError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-red-700 text-sm">
                {commentError}
              </div>
            )}

            {comments.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-2">No comments yet. Be the first to comment!</p>
            ) : (
              comments.map((comment, idx) => (
                <div key={comment._id || idx} className="flex items-start space-x-2 bg-white p-2 rounded">
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-semibold">
                    {comment.userName?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-semibold text-gray-800">{comment.userName}</p>
                      <p className="text-xs text-gray-400">
                        {new Date(comment.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <p className="text-sm text-gray-700">{comment.text}</p>
                  </div>
                </div>
              ))
            )}

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="flex space-x-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => {
                  setCommentText(e.target.value);
                  setCommentError('');
                }}
                placeholder="Add a respectful comment..."
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-green-500 dark:focus:ring-deep-green-400 text-sm bg-white dark:bg-crescent-blue-700 text-gray-800 dark:text-gray-100"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !commentText.trim()}
                className="btn-primary text-sm px-4 py-2 disabled:opacity-50"
              >
                {loading ? '...' : 'Post'}
              </button>
            </form>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PostCard;
