// routes/users.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Post = require('../models/Post');
const authMiddleware = require('../middleware/auth');
const { sendNotification, createNotification } = require('../utils/notifications');

// @route   PUT /api/users/:id/follow
// @desc    Follow or unfollow a user
// @access  Private
router.put('/:id/follow', authMiddleware, async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user.userId;

    // Can't follow yourself
    if (targetUserId === currentUserId.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot follow yourself'
      });
    }

    const targetUser = await User.findById(targetUserId);
    const currentUser = await User.findById(currentUserId);

    if (!targetUser || !currentUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const isFollowing = currentUser.following.some(
      id => id.toString() === targetUserId
    );

    if (isFollowing) {
      // Unfollow
      currentUser.following = currentUser.following.filter(
        id => id.toString() !== targetUserId
      );
      targetUser.followers = targetUser.followers.filter(
        id => id.toString() !== currentUserId.toString()
      );
    } else {
      // Follow
      currentUser.following.push(targetUserId);
      targetUser.followers.push(currentUserId);
    }

    await currentUser.save();
    await targetUser.save();

    // Send notification to followed user
    const io = req.app.get('io');
    const userSockets = req.app.get('userSockets');
    if (io && userSockets && !isFollowing) {
      const notification = createNotification(
        'follow',
        `👋 ${currentUser.name} started following you`,
        { userId: currentUserId }
      );
      sendNotification(io, userSockets, targetUserId, notification);
    }

    res.json({
      success: true,
      message: isFollowing ? 'Unfollowed successfully' : 'Followed successfully',
      isFollowing: !isFollowing,
      followersCount: targetUser.followers.length,
      followingCount: currentUser.following.length
    });
  } catch (error) {
    console.error('Follow error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/users/suggestions
// @desc    Get user suggestions (Find Brothers/Sisters)
// @access  Private
router.get('/suggestions', authMiddleware, async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const currentUser = await User.findById(currentUserId);

    // Get users that current user is not following and not themselves
    const suggestions = await User.find({
      _id: {
        $ne: currentUserId,
        $nin: currentUser.following
      }
    })
      .select('name profilePic bio location madhhab interests followers')
      .limit(10)
      .sort({ followers: -1, createdAt: -1 }); // Sort by popularity and recency

    // Add follow status
    const suggestionsWithStatus = suggestions.map(user => ({
      id: user._id,
      name: user.name,
      profilePic: user.profilePic,
      bio: user.bio,
      location: user.location,
      madhhab: user.madhhab,
      interests: user.interests,
      followersCount: user.followers.length,
      isFollowing: false
    }));

    res.json({
      success: true,
      suggestions: suggestionsWithStatus
    });
  } catch (error) {
    console.error('Get suggestions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/users/:id
// @desc    Get user profile
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('followers', 'name profilePic')
      .populate('following', 'name profilePic');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get user's posts count
    const postsCount = await Post.countDocuments({ userId: user._id });

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePic: user.profilePic,
        bio: user.bio,
        location: user.location,
        favAyah: user.favAyah,
        madhhab: user.madhhab,
        interests: user.interests,
        followers: user.followers,
        following: user.following,
        followersCount: user.followers.length,
        followingCount: user.following.length,
        postsCount
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/users/:id/follow-status
// @desc    Get follow status for a user
// @access  Private
router.get('/:id/follow-status', authMiddleware, async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user.userId;

    const currentUser = await User.findById(currentUserId);
    const isFollowing = currentUser.following.some(
      id => id.toString() === targetUserId
    );

    res.json({
      success: true,
      isFollowing
    });
  } catch (error) {
    console.error('Get follow status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

