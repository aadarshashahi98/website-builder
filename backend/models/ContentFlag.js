const mongoose = require('mongoose');

const contentFlagSchema = new mongoose.Schema({
  websiteId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Website',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  flagType: {
    type: String,
    enum: ['inappropriate_text', 'spam', 'malicious_content', 'copyright_violation', 'other'],
    required: true
  },
  flaggedContent: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'approved', 'rejected'],
    default: 'pending'
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  reviewNotes: {
    type: String,
    default: ''
  },
  action: {
    type: String,
    enum: ['none', 'warning', 'content_removed', 'website_suspended', 'user_banned'],
    default: 'none'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ContentFlag', contentFlagSchema);
