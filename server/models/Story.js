// models/Story.js
const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: [true, 'Story content is required'],
    maxlength: [500, 'Story cannot be more than 500 characters']
  },
  mediaUrl: {
    type: String,
    default: ''
  },
  mediaType: {
    type: String,
    enum: ['text', 'image', 'voice'],
    default: 'text'
  },
  views: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  userName: {
    type: String,
    required: true
  },
  userProfilePic: {
    type: String,
    default: ''
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expireAfterSeconds: 0 } // Auto-delete after expiration
  }
}, {
  timestamps: true
});

// Set expiration to 24 hours from creation
storySchema.pre('save', function(next) {
  if (!this.expiresAt) {
    this.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
  }
  next();
});

module.exports = mongoose.model('Story', storySchema);

