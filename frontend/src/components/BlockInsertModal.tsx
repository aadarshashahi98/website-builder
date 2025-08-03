import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';

interface SectionDesign {
  id: string;
  name: string;
  category: 'structure' | 'features' | 'dynamic' | 'inner';
  subtype: string;
  preview: string;
  content: any;
  styles: any;
}

interface BlockInsertModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsertSection: (sectionDesign: SectionDesign) => void;
}

const sectionCategories = [
  { id: 'structure', name: 'Structure', icon: '🏗️', description: 'Headers, banners, and layout sections' },
  { id: 'features', name: 'Features', icon: '⭐', description: 'Call-to-action, testimonials, pricing' },
  { id: 'dynamic', name: 'Dynamic Content', icon: '🔄', description: 'Forms, products, embedded content' },
  { id: 'inner', name: 'Inner Content', icon: '📦', description: 'Social media, team, contact info' }
];

const mockSectionDesigns: { [key: string]: SectionDesign[] } = {
  structure: [
    {
      id: 'structure-hero-1',
      name: 'Unleash your potential',
      category: 'structure',
      subtype: 'hero',
      preview: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop',
      content: {
        title: 'Unleash your potential.',
        subtitle: 'This is a simple hero unit, a simple jumbotron-style component for calling extra attention to featured content or information.',
        ctaText: 'Start Now',
        backgroundImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=600&fit=crop'
      },
      styles: {
        height: '500px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 20px',
        position: 'relative',
        width: '100%'
      }
    },
    {
      id: 'structure-hero-2',
      name: 'Your journey starts here',
      category: 'structure',
      subtype: 'hero',
      preview: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      content: {
        title: 'Your journey starts here',
        subtitle: 'Write one or two paragraphs describing your product or services. To be successful your content needs to be useful to your readers.',
        ctaText: 'Discover more',
        ctaSecondary: 'Contact us',
        backgroundImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop'
      },
      styles: {
        height: '600px',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        position: 'relative',
        width: '100%'
      }
    },
    {
      id: 'structure-banner-1',
      name: 'Modern Banner Section',
      category: 'structure',
      subtype: 'banner',
      preview: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
      content: {
        title: 'Transform Your Business',
        subtitle: 'Innovative solutions for modern challenges',
        ctaText: 'Get Started',
        backgroundImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop'
      },
      styles: {
        height: '400px',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '60px',
        position: 'relative',
        width: '100%'
      }
    }
  ],
  features: [
    {
      id: 'features-cta-1',
      name: 'Call to Action Section',
      category: 'features',
      subtype: 'cta',
      preview: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      content: {
        title: 'Ready to Get Started?',
        subtitle: 'Join thousands of satisfied customers who have transformed their business with our solutions.',
        ctaText: 'Start Free Trial',
        ctaSecondary: 'Learn More'
      },
      styles: {
        padding: '100px 60px',
        backgroundColor: '#1e40af',
        color: 'white',
        textAlign: 'center',
        position: 'relative',
        width: '100%'
      }
    },
    {
      id: 'features-columns-1',
      name: 'Feature Columns',
      category: 'features',
      subtype: 'columns',
      preview: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop',
      content: {
        title: 'Why Choose Us',
        columns: [
          {
            icon: '🚀',
            title: 'Fast Performance',
            description: 'Lightning-fast loading times and optimized performance for the best user experience.'
          },
          {
            icon: '🔒',
            title: 'Secure & Reliable',
            description: 'Enterprise-grade security with 99.9% uptime guarantee to keep your data safe.'
          },
          {
            icon: '📱',
            title: 'Mobile Responsive',
            description: 'Fully responsive design that works perfectly on all devices and screen sizes.'
          }
        ]
      },
      styles: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '40px',
        padding: '80px 40px',
        backgroundColor: 'white',
        position: 'relative',
        width: '100%'
      }
    }
  ],
  dynamic: [
    {
      id: 'dynamic-form-1',
      name: 'Contact Form Section',
      category: 'dynamic',
      subtype: 'form',
      preview: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop',
      content: {
        title: 'Get In Touch',
        subtitle: 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
        fields: [
          { type: 'text', name: 'name', label: 'Full Name', required: true },
          { type: 'email', name: 'email', label: 'Email Address', required: true },
          { type: 'text', name: 'subject', label: 'Subject', required: true },
          { type: 'textarea', name: 'message', label: 'Message', required: true }
        ],
        submitText: 'Send Message'
      },
      styles: {
        padding: '100px 60px',
        backgroundColor: '#f8f9fa',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'center',
        position: 'relative',
        width: '100%'
      }
    },
    {
      id: 'dynamic-products-1',
      name: 'Product Showcase',
      category: 'dynamic',
      subtype: 'products',
      preview: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
      content: {
        title: 'Featured Products',
        subtitle: 'Discover our most popular items',
        products: [
          {
            id: 1,
            name: 'Premium Headphones',
            price: '$299',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
            description: 'High-quality wireless headphones with noise cancellation.'
          },
          {
            id: 2,
            name: 'Smart Watch',
            price: '$399',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
            description: 'Advanced fitness tracking and smart notifications.'
          }
        ]
      },
      styles: {
        padding: '100px 60px',
        backgroundColor: 'white',
        position: 'relative',
        width: '100%'
      }
    }
  ],
  inner: [
    {
      id: 'inner-social-1',
      name: 'Social Media Links',
      category: 'inner',
      subtype: 'social',
      preview: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop',
      content: {
        title: 'Connect With Us',
        subtitle: 'Follow us on social media for updates',
        socialLinks: [
          { platform: 'facebook', url: 'https://facebook.com/company', icon: 'facebook' },
          { platform: 'twitter', url: 'https://twitter.com/company', icon: 'twitter' },
          { platform: 'instagram', url: 'https://instagram.com/company', icon: 'instagram' },
          { platform: 'linkedin', url: 'https://linkedin.com/company', icon: 'linkedin' }
        ]
      },
      styles: {
        padding: '80px 60px',
        backgroundColor: '#1f2937',
        color: 'white',
        textAlign: 'center',
        position: 'relative',
        width: '100%'
      }
    },
    {
      id: 'inner-team-1',
      name: 'Team Section',
      category: 'inner',
      subtype: 'team',
      preview: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      content: {
        title: 'Meet Our Team',
        subtitle: 'The talented people behind our success',
        members: [
          {
            name: 'John Smith',
            role: 'CEO & Founder',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
            bio: 'Visionary leader with 15+ years of industry experience.'
          },
          {
            name: 'Sarah Johnson',
            role: 'CTO',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop',
            bio: 'Technology expert passionate about innovation and scalability.'
          }
        ]
      },
      styles: {
        padding: '100px 60px',
        backgroundColor: 'white',
        textAlign: 'center',
        position: 'relative',
        width: '100%'
      }
    }
  ]
};

const BlockInsertModal: React.FC<BlockInsertModalProps> = ({ isOpen, onClose, onInsertSection }) => {
  const [selectedCategory, setSelectedCategory] = useState<'structure' | 'features' | 'dynamic' | 'inner'>('structure');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDesigns = mockSectionDesigns[selectedCategory]?.filter(design => {
    const matchesSearch = design.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  }) || [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="flex flex-row items-center justify-between border-b pb-4">
          <DialogTitle className="text-2xl font-semibold">Insert a section</DialogTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>
        
        <div className="flex h-[calc(90vh-120px)]">
          <div className="w-64 border-r bg-gray-50 overflow-y-auto">
            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search for a section"
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="space-y-1">
                {sectionCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id as any)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-purple-100 text-purple-700 font-medium'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className="mr-3">{category.icon}</span>
                      <div>
                        <div className="font-medium">{category.name}</div>
                        <div className="text-xs text-gray-500">{category.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                {filteredDesigns.map((design) => (
                  <div
                    key={design.id}
                    className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => onInsertSection(design)}
                  >
                    <div className="aspect-video bg-gray-100">
                      <img
                        src={design.preview}
                        alt={design.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 mb-2">{design.name}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {design.content.subtitle || design.content.description || 'Click to add this section to your page'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredDesigns.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No sections found matching your search.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BlockInsertModal;
