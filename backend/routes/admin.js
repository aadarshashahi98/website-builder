const express = require('express');
const router = express.Router();
const ContentFlag = require('../models/ContentFlag');
const Website = require('../models/Website');
const User = require('../models/User');
const auth = require('../middleware/auth');
const AIService = require('../services/aiService');

const adminAuth = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

router.get('/flags', auth, adminAuth, async (req, res) => {
  try {
    const { status = 'pending', page = 1, limit = 20 } = req.query;
    
    const flags = await ContentFlag.find({ status })
      .populate('websiteId', 'name domain')
      .populate('userId', 'fullName email')
      .populate('reviewedBy', 'fullName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await ContentFlag.countDocuments({ status });
    
    res.json({
      flags,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get flags error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/flags/:id/review', auth, adminAuth, async (req, res) => {
  try {
    const { action, reviewNotes } = req.body;
    
    const flag = await ContentFlag.findById(req.params.id)
      .populate('websiteId')
      .populate('userId');
    
    if (!flag) {
      return res.status(404).json({ message: 'Flag not found' });
    }
    
    flag.status = 'reviewed';
    flag.reviewedBy = req.user._id;
    flag.reviewNotes = reviewNotes || '';
    flag.action = action;
    
    await flag.save();
    
    switch (action) {
      case 'warning':
        break;
        
      case 'content_removed':
        if (flag.websiteId) {
          await Website.findByIdAndUpdate(flag.websiteId._id, {
            $set: { 'pages.$[].content.blocks': [] }
          });
        }
        break;
        
      case 'website_suspended':
        if (flag.websiteId) {
          await Website.findByIdAndUpdate(flag.websiteId._id, {
            isPublished: false,
            suspended: true
          });
        }
        break;
        
      case 'user_banned':
        if (flag.userId) {
          await User.findByIdAndUpdate(flag.userId._id, {
            status: 'banned',
            bannedAt: new Date(),
            bannedBy: req.user._id
          });
        }
        break;
    }
    
    res.json({ message: 'Flag reviewed successfully', flag });
  } catch (error) {
    console.error('Review flag error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/flags', auth, adminAuth, async (req, res) => {
  try {
    const { websiteId, userId, flagType, flaggedContent, severity } = req.body;
    
    const flag = new ContentFlag({
      websiteId,
      userId,
      flagType,
      flaggedContent,
      severity: severity || 'medium'
    });
    
    await flag.save();
    
    res.status(201).json({ message: 'Flag created successfully', flag });
  } catch (error) {
    console.error('Create flag error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/scan-website/:id', auth, adminAuth, async (req, res) => {
  try {
    const website = await Website.findById(req.params.id).populate('owner');
    
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }
    
    const flags = [];
    
    for (const page of website.pages) {
      if (page.content && page.content.blocks) {
        for (const block of page.content.blocks) {
          if (block.content && block.content.text) {
            const analysis = AIService.analyzeContent(block.content.text);
            
            if (!analysis.isClean) {
              for (const flagData of analysis.flags) {
                const flag = new ContentFlag({
                  websiteId: website._id,
                  userId: website.owner._id,
                  flagType: flagData.type,
                  flaggedContent: block.content.text,
                  severity: flagData.severity
                });
                
                await flag.save();
                flags.push(flag);
              }
            }
          }
        }
      }
    }
    
    res.json({ 
      message: `Scan completed. Found ${flags.length} potential issues.`,
      flags: flags.length
    });
  } catch (error) {
    console.error('Scan website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/stats', auth, adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalWebsites = await Website.countDocuments();
    const pendingFlags = await ContentFlag.countDocuments({ status: 'pending' });
    const bannedUsers = await User.countDocuments({ status: 'banned' });
    
    const recentFlags = await ContentFlag.find({ status: 'pending' })
      .populate('websiteId', 'name')
      .populate('userId', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(5);
    
    res.json({
      stats: {
        totalUsers,
        totalWebsites,
        pendingFlags,
        bannedUsers
      },
      recentFlags
    });
  } catch (error) {
    console.error('Get admin stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
