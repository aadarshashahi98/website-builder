const templates = require('../data/templates');

class AIService {
  static getChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    const faqResponses = {
      'pricing': 'We offer three plans: Free (1 website), Basic ($9.99/month for 3 websites), and Standard ($19.99/month for 10 websites with ecommerce features).',
      'price': 'We offer three plans: Free (1 website), Basic ($9.99/month for 3 websites), and Standard ($19.99/month for 10 websites with ecommerce features).',
      'cost': 'We offer three plans: Free (1 website), Basic ($9.99/month for 3 websites), and Standard ($19.99/month for 10 websites with ecommerce features).',
      'free': 'Yes! We offer a free plan that allows you to create 1 website. You can upgrade anytime to access more features.',
      'template': 'We have 12 beautiful templates across 4 categories: Portfolio (3), Educational (3), Travel (3), and Ecommerce (3). Ecommerce templates with inventory management are available for Standard users.',
      'ecommerce': 'Ecommerce templates with full inventory management are available exclusively for Standard plan subscribers ($19.99/month).',
      'support': 'You can contact our support team through the contact form on our website or email us at support@websitebuilder.com',
      'help': 'I can help you with questions about pricing, templates, features, and getting started. What would you like to know?',
      'feature': 'Our website builder includes drag-and-drop editing, mobile/desktop preview, customizable templates, and for Standard users - ecommerce with inventory management.',
      'mobile': 'Yes! All our templates are mobile-responsive and you can preview your website in both desktop and mobile views while editing.',
      'domain': 'Each website gets a unique subdomain. Custom domains are available with paid plans.',
      'payment': 'We accept payments through PayPal for secure and easy transactions.',
      'limit': 'Free: 1 website, Basic: 3 websites, Standard: 10 websites. You can upgrade anytime to increase your limit.'
    };
    
    for (const [keyword, response] of Object.entries(faqResponses)) {
      if (lowerMessage.includes(keyword)) {
        return response;
      }
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'Hello! Welcome to our Website Builder. I\'m here to help you with any questions about our platform, pricing, or features. What would you like to know?';
    }
    
    if (lowerMessage.includes('thank')) {
      return 'You\'re welcome! Is there anything else I can help you with today?';
    }
    
    return 'I\'m here to help! You can ask me about our pricing plans, available templates, features, or how to get started. For specific technical support, please contact our support team.';
  }
  
  static getTemplateRecommendations(userProfile) {
    const { industry, businessType, features, subscription } = userProfile;
    const recommendations = [];
    
    const allTemplates = [];
    Object.keys(templates).forEach(category => {
      templates[category].forEach(template => {
        allTemplates.push(template);
      });
    });
    
    allTemplates.forEach(template => {
      let score = 0;
      
      if (industry) {
        if (industry.toLowerCase().includes('portfolio') && template.category === 'portfolio') score += 30;
        if (industry.toLowerCase().includes('education') && template.category === 'educational') score += 30;
        if (industry.toLowerCase().includes('travel') && template.category === 'travel') score += 30;
        if (industry.toLowerCase().includes('ecommerce') && template.category === 'ecommerce') score += 30;
        if (industry.toLowerCase().includes('business') && template.category === 'portfolio') score += 20;
      }
      
      if (businessType) {
        if (businessType.toLowerCase().includes('creative') && template.id === 'portfolio-creative') score += 25;
        if (businessType.toLowerCase().includes('minimal') && template.id === 'portfolio-minimal') score += 25;
        if (businessType.toLowerCase().includes('modern') && template.id === 'portfolio-modern') score += 25;
        if (businessType.toLowerCase().includes('university') && template.id === 'education-university') score += 25;
        if (businessType.toLowerCase().includes('course') && template.id === 'education-course') score += 25;
        if (businessType.toLowerCase().includes('school') && template.id === 'education-school') score += 25;
      }
      
      if (features && features.includes('ecommerce')) {
        if (template.category === 'ecommerce') score += 40;
      }
      
      if (template.category === 'ecommerce' && subscription !== 'standard') {
        score = 0; // Can't recommend restricted templates
      }
      
      score += Math.random() * 10;
      
      if (score > 0) {
        recommendations.push({
          ...template,
          score: Math.round(score),
          reason: this.getRecommendationReason(template, userProfile)
        });
      }
    });
    
    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }
  
  static getRecommendationReason(template, userProfile) {
    const { industry, businessType, features } = userProfile;
    
    if (industry && industry.toLowerCase().includes(template.category)) {
      return `Perfect match for ${industry} industry`;
    }
    
    if (businessType && template.id.includes(businessType.toLowerCase())) {
      return `Ideal for ${businessType} businesses`;
    }
    
    if (features && features.includes('ecommerce') && template.category === 'ecommerce') {
      return 'Includes ecommerce features you requested';
    }
    
    return `Popular choice for ${template.category} websites`;
  }
  
  static analyzeContent(content) {
    const flags = [];
    const lowerContent = content.toLowerCase();
    
    const inappropriateKeywords = [
      'spam', 'scam', 'fraud', 'illegal', 'hack', 'virus', 'malware',
      'phishing', 'fake', 'counterfeit', 'pirated', 'stolen'
    ];
    
    const spamKeywords = [
      'buy now', 'limited time', 'act fast', 'guaranteed', 'free money',
      'make money fast', 'work from home', 'no experience needed'
    ];
    
    inappropriateKeywords.forEach(keyword => {
      if (lowerContent.includes(keyword)) {
        flags.push({
          type: 'inappropriate_text',
          keyword,
          severity: 'high',
          message: `Potentially inappropriate content detected: "${keyword}"`
        });
      }
    });
    
    spamKeywords.forEach(keyword => {
      if (lowerContent.includes(keyword)) {
        flags.push({
          type: 'spam',
          keyword,
          severity: 'medium',
          message: `Potential spam content detected: "${keyword}"`
        });
      }
    });
    
    const capsRatio = (content.match(/[A-Z]/g) || []).length / content.length;
    if (capsRatio > 0.5 && content.length > 50) {
      flags.push({
        type: 'spam',
        keyword: 'excessive_caps',
        severity: 'low',
        message: 'Excessive use of capital letters detected'
      });
    }
    
    if (/(.)\1{4,}/.test(content)) {
      flags.push({
        type: 'spam',
        keyword: 'repeated_chars',
        severity: 'low',
        message: 'Repeated characters detected'
      });
    }
    
    return {
      isClean: flags.length === 0,
      flags,
      riskScore: this.calculateRiskScore(flags)
    };
  }
  
  static calculateRiskScore(flags) {
    let score = 0;
    flags.forEach(flag => {
      switch (flag.severity) {
        case 'critical': score += 100; break;
        case 'high': score += 50; break;
        case 'medium': score += 25; break;
        case 'low': score += 10; break;
      }
    });
    return Math.min(score, 100);
  }
}

module.exports = AIService;
