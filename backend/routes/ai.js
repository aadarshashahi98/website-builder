const express = require('express');
const router = express.Router();
const ChatMessage = require('../models/ChatMessage');
const AIService = require('../services/aiService');
const auth = require('../middleware/auth');

router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    
    if (!message || !sessionId) {
      return res.status(400).json({ message: 'Message and session ID are required' });
    }
    
    const response = AIService.getChatbotResponse(message);
    
    const chatMessage = new ChatMessage({
      sessionId,
      message,
      response,
      isVisitor: true
    });
    
    await chatMessage.save();
    
    res.json({ response });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/recommend-templates', auth, async (req, res) => {
  try {
    const { industry, businessType, features } = req.body;
    
    const userProfile = {
      industry,
      businessType,
      features,
      subscription: req.user.subscription
    };
    
    const recommendations = AIService.getTemplateRecommendations(userProfile);
    
    res.json({ recommendations });
  } catch (error) {
    console.error('Template recommendation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/analyze-content', auth, async (req, res) => {
  try {
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }
    
    const analysis = AIService.analyzeContent(content);
    
    res.json({ analysis });
  } catch (error) {
    console.error('Content analysis error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
