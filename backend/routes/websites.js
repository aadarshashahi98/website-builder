const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Website = require('../models/Website');
const User = require('../models/User');
const auth = require('../middleware/auth');
const templates = require('../data/templates');

const router = express.Router();

router.get('/templates', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const userSubscription = user.subscription;
    const allTemplates = [];
    
    Object.keys(templates).forEach(category => {
      templates[category].forEach(template => {
        if (template.category === 'ecommerce' && userSubscription !== 'standard') {
          allTemplates.push({
            ...template,
            restricted: true,
            restrictionMessage: 'Upgrade to Standard plan to access ecommerce templates with inventory management'
          });
        } else {
          allTemplates.push({
            ...template,
            restricted: false
          });
        }
      });
    });
    
    res.json({ templates: allTemplates });
  } catch (error) {
    console.error('Get templates error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const websites = await Website.find({ owner: req.user._id })
      .select('name domain template isPublished publishedAt createdAt updatedAt')
      .sort({ createdAt: -1 });

    res.json({ websites });
  } catch (error) {
    console.error('Get websites error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { name, template = 'blank' } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Website name is required' });
    }

    const user = await User.findById(req.user._id);
    const websiteCount = await Website.countDocuments({ owner: req.user._id });
    const websiteLimit = user.getWebsiteLimit();

    if (websiteCount >= websiteLimit) {
      return res.status(403).json({ 
        message: `You have reached your website limit of ${websiteLimit}. Please upgrade your subscription.`,
        limit: websiteLimit,
        current: websiteCount
      });
    }

    const selectedTemplate = findTemplateById(template);
    if (selectedTemplate && selectedTemplate.category === 'ecommerce' && user.subscription !== 'standard') {
      return res.status(403).json({ 
        message: 'Ecommerce templates with inventory management are only available for Standard plan users' 
      });
    }

    const domain = `${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${uuidv4().slice(0, 8)}`;

    let pages = [{
      name: 'Home',
      slug: 'home',
      content: {
        blocks: []
      },
      isHomePage: true
    }];
    
    let inventory = [];
    let templateCategory = 'blank';
    
    if (selectedTemplate) {
      pages = selectedTemplate.pages;
      templateCategory = selectedTemplate.category;
      if (selectedTemplate.inventory) {
        inventory = selectedTemplate.inventory;
      }
    }

    const website = new Website({
      name,
      domain,
      owner: req.user._id,
      template,
      templateCategory,
      pages,
      inventory
    });

    await website.save();

    res.status(201).json({
      message: 'Website created successfully',
      website
    });
  } catch (error) {
    console.error('Create website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const website = await Website.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    res.json({ website });
  } catch (error) {
    console.error('Get website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { name, pages, theme, isPublished, inventory } = req.body;

    const website = await Website.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    if (name) website.name = name;
    if (pages) website.pages = pages;
    if (theme) website.theme = { ...website.theme, ...theme };
    if (inventory) website.inventory = inventory;
    if (typeof isPublished === 'boolean') {
      website.isPublished = isPublished;
      if (isPublished && !website.publishedAt) {
        website.publishedAt = new Date();
      }
    }

    await website.save();

    res.json({
      message: 'Website updated successfully',
      website
    });
  } catch (error) {
    console.error('Update website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const website = await Website.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    res.json({ message: 'Website deleted successfully' });
  } catch (error) {
    console.error('Delete website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/pages', auth, async (req, res) => {
  try {
    const { name, slug } = req.body;

    if (!name || !slug) {
      return res.status(400).json({ message: 'Page name and slug are required' });
    }

    const website = await Website.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    const existingPage = website.pages.find(page => page.slug === slug);
    if (existingPage) {
      return res.status(400).json({ message: 'Page with this slug already exists' });
    }

    website.pages.push({
      name,
      slug,
      content: { blocks: [] },
      isHomePage: false
    });

    await website.save();

    res.status(201).json({
      message: 'Page created successfully',
      website
    });
  } catch (error) {
    console.error('Create page error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

function findTemplateById(templateId) {
  for (const category of Object.values(templates)) {
    const template = category.find(t => t.id === templateId);
    if (template) return template;
  }
  return null;
}

module.exports = router;
