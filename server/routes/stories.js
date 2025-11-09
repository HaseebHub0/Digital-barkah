// routes/stories.js
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Story = require('../models/Story');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');
const cloudinary = require('../config/cloudinary');
const { moderateText } = require('../utils/moderation');
const { Readable } = require('stream');

// Helper function to upload to Cloudinary
const uploadToCloudinary = (buffer, folder = 'digital-barkah/stories') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'auto',
        transformation: [
          { width: 1080, height: 1920, crop: 'limit' },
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

// @route   POST /api/stories
// @desc    Create a new story
// @access  Private
router.post('/', authMiddleware, upload.single('media'), [
  body('content')
    .trim()
    .notEmpty().withMessage('Story content is required')
    .isLength({ max: 500 }).withMessage('Story cannot be more than 500 characters')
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

    const { content, mediaType = 'text' } = req.body;
    const userId = req.user.userId;

    // Moderate content
    const moderationResult = moderateText(content);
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
    let finalMediaType = mediaType;

    // Upload media if provided
    if (req.file) {
      try {
        const result = await uploadToCloudinary(req.file.buffer);
        mediaUrl = result.secure_url;
        // Detect media type from file
        if (req.file.mimetype.startsWith('audio/')) {
          finalMediaType = 'voice';
        } else if (req.file.mimetype.startsWith('image/')) {
          finalMediaType = 'image';
        }
      } catch (error) {
        console.error('Cloudinary upload error:', error);
        return res.status(500).json({
          success: false,
          message: 'Failed to upload media'
        });
      }
    }

    // Create story (expiresAt is set automatically in pre-save hook)
    const story = await Story.create({
      userId,
      content,
      mediaUrl,
      mediaType: finalMediaType,
      userName: user.name,
      userProfilePic: user.profilePic || ''
    });

    res.status(201).json({
      success: true,
      message: 'Story created successfully',
      story
    });
  } catch (error) {
    console.error('Create story error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/stories
// @desc    Get all active stories (not expired)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const stories = await Story.find({
      expiresAt: { $gt: new Date() }
    })
      .populate('userId', 'name profilePic')
      .populate('views', 'name')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      stories
    });
  } catch (error) {
    console.error('Get stories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/stories/user/:userId
// @desc    Get stories for a specific user
// @access  Public
router.get('/user/:userId', async (req, res) => {
  try {
    const stories = await Story.find({
      userId: req.params.userId,
      expiresAt: { $gt: new Date() }
    })
      .populate('views', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      stories
    });
  } catch (error) {
    console.error('Get user stories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   PUT /api/stories/:id/view
// @desc    Mark story as viewed
// @access  Private
router.put('/:id/view', authMiddleware, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) {
      return res.status(404).json({
        success: false,
        message: 'Story not found'
      });
    }

    // Check if already viewed
    if (!story.views.includes(req.user.userId)) {
      story.views.push(req.user.userId);
      await story.save();
    }

    res.json({
      success: true,
      viewsCount: story.views.length
    });
  } catch (error) {
    console.error('View story error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   DELETE /api/stories/:id
// @desc    Delete a story (owner only)
// @access  Private
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) {
      return res.status(404).json({
        success: false,
        message: 'Story not found'
      });
    }

    // Check if user is the story owner
    if (story.userId.toString() !== req.user.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this story'
      });
    }

    // Delete media from Cloudinary if exists
    if (story.mediaUrl) {
      try {
        const publicId = story.mediaUrl.split('/').slice(-2).join('/').split('.')[0];
        await cloudinary.uploader.destroy(`digital-barkah/stories/${publicId}`);
      } catch (error) {
        console.error('Cloudinary delete error:', error);
      }
    }

    await Story.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Story deleted successfully'
    });
  } catch (error) {
    console.error('Delete story error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

