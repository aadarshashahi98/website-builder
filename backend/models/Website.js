const mongoose = require('mongoose');

const websiteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  domain: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  template: {
    type: String,
    enum: [
      'blank',
      'portfolio-creative', 'portfolio-minimal', 'portfolio-modern',
      'education-university', 'education-course', 'education-school',
      'travel-agency', 'travel-blog', 'travel-booking',
      'ecommerce-fashion', 'ecommerce-electronics', 'ecommerce-food'
    ],
    default: 'blank'
  },
  templateCategory: {
    type: String,
    enum: ['blank', 'portfolio', 'educational', 'travel', 'ecommerce'],
    default: 'blank'
  },
  pages: [{
    name: {
      type: String,
      required: true
    },
    slug: {
      type: String,
      required: true
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    isHomePage: {
      type: Boolean,
      default: false
    }
  }],
  theme: {
    primaryColor: {
      type: String,
      default: '#3b82f6'
    },
    secondaryColor: {
      type: String,
      default: '#64748b'
    },
    fontFamily: {
      type: String,
      default: 'Inter'
    }
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  suspended: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date,
    default: null
  },
  inventory: [{
    productId: String,
    name: String,
    price: Number,
    stock: Number,
    description: String,
    images: [String]
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Website', websiteSchema);
