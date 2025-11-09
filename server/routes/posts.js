// routes/posts.js
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Post = require('../models/Post');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');
const cloudinary = require('../config/cloudinary');
const { moderateText } = require('../utils/moderation');
const { sendNotification, createNotification } = require('../utils/notifications');
const { Readable } = require('stream');

// Helper function to upload to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'digital-barkah/posts',
        resource_type: 'image',
        transformation: [
          { width: 1200, height: 1200, crop: 'limit' },
          { quality: 'auto' }
        ]
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    Readable.from(buffer).pipe(uploadStream);
  });
};

// @route   POST /api/posts
// @desc    Create a new post
// @access  Private
router.post('/', authMiddleware, upload.single('media'), [
  body('caption')
    .trim()
    .notEmpty().withMessage('Caption is required')
    .isLength({ max: 1000 }).withMessage('Caption cannot be more than 1000 characters'),
  body('category')
    .isIn(['Verse', 'Dua', 'Reflection', 'Motivation']).withMessage('Invalid category')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { caption, category } = req.body;
    const userId = req.user.userId;

    // Moderate caption text
    const moderationResult = moderateText(caption);
    if (!moderationResult.isClean) {
      return res.status(400).json({
        success: false,
        message: moderationResult.reason
      });
    }

    // Get user info
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    let mediaUrl = '';

    // Upload image to Cloudinary if provided
    if (req.file) {
      try {
        const result = await uploadToCloudinary(req.file.buffer);
        mediaUrl = result.secure_url;
      } catch (error) {
        console.error('Cloudinary upload error:', error);
        return res.status(500).json({
          success: false,
          message: 'Failed to upload image'
        });
      }
    }

    // Create post
    const post = await Post.create({
      userId,
      caption,
      mediaUrl,
      category: category || 'Reflection',
      userName: user.name,
      userProfilePic: user.profilePic || ''
    });

    // Populate user info
    await post.populate('userId', 'name profilePic');

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      post
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/posts
// @desc    Get all posts (with optional category filter and following filter)
// @access  Public (following filter requires auth)
router.get('/', authMiddleware.optional, async (req, res) => {
  try {
    const { category, limit = 20, page = 1, following } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = {};
    
    // Category filter
    if (category && ['Verse', 'Dua', 'Reflection', 'Motivation'].includes(category)) {
      query.category = category;
    }

    // Following filter - only show posts from users the current user follows
    if (following === 'true' && req.user?.userId) {
      const currentUser = await User.findById(req.user.userId);
      if (currentUser && currentUser.following.length > 0) {
        query.userId = { $in: currentUser.following };
      } else {
        // User follows no one, return empty array
        return res.json({
          success: true,
          posts: [],
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: 0,
            pages: 0
          }
        });
      }
    }

    const posts = await Post.find(query)
      .populate('userId', 'name profilePic')
      .populate('likes', 'name')
      .populate('duas', 'name')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Post.countDocuments(query);

    res.json({
      success: true,
      posts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/posts/:id
// @desc    Get a single post by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('userId', 'name profilePic')
      .populate('likes', 'name')
      .populate('duas', 'name')
      .populate('comments.userId', 'name profilePic');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.json({
      success: true,
      post
    });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   PUT /api/posts/:id/like
// @desc    Like or unlike a post
// @access  Private
router.put('/:id/like', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const userId = req.user.userId;
    const isLiked = post.likes.some(likeId => likeId.toString() === userId.toString());

    if (isLiked) {
      // Unlike
      post.likes = post.likes.filter(id => id.toString() !== userId.toString());
    } else {
      // Like
      post.likes.push(userId);
    }

    await post.save();

    res.json({
      success: true,
      message: isLiked ? 'Post unliked' : 'Post liked',
      likes: post.likes.length,
      isLiked: !isLiked
    });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   PUT /api/posts/:id/dua
// @desc    Send "Dua for you" or remove it
// @access  Private
router.put('/:id/dua', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const userId = req.user.userId;
    const hasDua = post.duas.some(duaId => duaId.toString() === userId.toString());

    if (hasDua) {
      // Remove Dua
      post.duas = post.duas.filter(id => id.toString() !== userId.toString());
    } else {
      // Add Dua
      post.duas.push(userId);
    }

    await post.save();

    // Send notification to post owner
    const io = req.app.get('io');
    const userSockets = req.app.get('userSockets');
    if (io && userSockets && post.userId.toString() !== userId.toString()) {
      const notification = createNotification(
        'dua',
        `🤲 Someone made dua for you!`,
        { postId: post._id, postCaption: post.caption.substring(0, 50) }
      );
      sendNotification(io, userSockets, post.userId, notification);
    }

    res.json({
      success: true,
      message: hasDua ? 'Dua removed' : 'Dua sent',
      duas: post.duas.length,
      hasDua: !hasDua
    });
  } catch (error) {
    console.error('Dua post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/posts/:id/updates
// @desc    Get real-time updates for a post (likes, duas, comments count)
// @access  Public
router.get('/:id/updates', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .select('likes duas comments')
      .populate('likes', 'name')
      .populate('duas', 'name');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.json({
      success: true,
      likes: post.likes.length,
      duas: post.duas.length,
      comments: post.comments.length,
      likesList: post.likes,
      duasList: post.duas,
      commentsList: post.comments.map(c => ({
        _id: c._id,
        text: c.text,
        userName: c.userName,
        createdAt: c.createdAt
      }))
    });
  } catch (error) {
    console.error('Get updates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   POST /api/posts/:id/comment
// @desc    Add a comment to a post
// @access  Private
router.post('/:id/comment', authMiddleware, [
  body('text')
    .trim()
    .notEmpty().withMessage('Comment text is required')
    .isLength({ max: 500 }).withMessage('Comment cannot be more than 500 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const userId = req.user.userId;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Moderate comment text
    const moderationResult = moderateText(req.body.text);
    if (!moderationResult.isClean) {
      return res.status(400).json({
        success: false,
        message: moderationResult.reason
      });
    }

    const comment = {
      userId,
      text: req.body.text,
      userName: user.name,
      userProfilePic: user.profilePic || ''
    };

    post.comments.push(comment);
    await post.save();

    // Send notification to post owner
    const io = req.app.get('io');
    const userSockets = req.app.get('userSockets');
    if (io && userSockets && post.userId.toString() !== userId.toString()) {
      const notification = createNotification(
        'comment',
        `💬 ${user.name} commented on your post`,
        { postId: post._id, commentId: post.comments[post.comments.length - 1]._id }
      );
      sendNotification(io, userSockets, post.userId, notification);
    }

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      comment: post.comments[post.comments.length - 1]
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   DELETE /api/posts/:id
// @desc    Delete a post
// @access  Private (only post owner)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if user is the post owner
    if (post.userId.toString() !== req.user.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this post'
      });
    }

    // Delete image from Cloudinary if exists
    if (post.mediaUrl) {
      try {
        const publicId = post.mediaUrl.split('/').slice(-2).join('/').split('.')[0];
        await cloudinary.uploader.destroy(`digital-barkah/posts/${publicId}`);
      } catch (error) {
        console.error('Cloudinary delete error:', error);
        // Continue with post deletion even if image deletion fails
      }
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

