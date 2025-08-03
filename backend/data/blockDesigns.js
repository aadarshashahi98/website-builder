const blockDesigns = {
  intro: [
    {
      id: 'intro-hero-1',
      name: 'Unleash your potential',
      category: 'intro',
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
        padding: '60px 20px'
      }
    },
    {
      id: 'intro-hero-2',
      name: 'Your journey starts here',
      category: 'intro',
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
        padding: '80px 20px'
      }
    }
  ],
  columns: [
    {
      id: 'columns-features-1',
      name: 'Feature One',
      category: 'columns',
      preview: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop',
      content: {
        columns: [
          {
            image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop',
            title: 'Feature One',
            description: 'Adapt these three columns to fit your design need. To duplicate, delete or move columns, select the column and use the top icons to perform your action.'
          },
          {
            image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=200&fit=crop',
            title: 'Feature Two',
            description: 'To add a fourth column, reduce the size of these three columns using the right icon of each block. Then, duplicate one of the columns to create a new one as a copy.'
          },
          {
            image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=300&h=200&fit=crop',
            title: 'Feature Three',
            description: 'Delete the above image or replace it with a picture that illustrates your message. Click on the picture to change its rounded corner style.'
          }
        ]
      },
      styles: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '40px',
        padding: '80px 40px',
        backgroundColor: '#f8f9fa'
      }
    },
    {
      id: 'columns-benefits-1',
      name: 'Discover our main three benefits',
      category: 'columns',
      preview: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      content: {
        title: 'Discover our main three benefits',
        columns: [
          {
            number: '1',
            title: 'Fair pricing',
            description: 'We provide transparent pricing that offers great value, ensuring you always get the best deal without hidden costs.'
          },
          {
            number: '2',
            title: '24/7 Support',
            description: 'Our support team is available 24/7 to assist with any inquiries or issues, ensuring you get help whenever you need it.'
          },
          {
            number: '3',
            title: 'Tax free',
            description: 'Benefit from tax-free shopping, simplifying your purchase and enhancing your savings without any extra costs.'
          }
        ]
      },
      styles: {
        padding: '100px 60px',
        backgroundColor: 'white',
        textAlign: 'center'
      }
    }
  ],
  content: [
    {
      id: 'content-unveil-1',
      name: 'Unveil Our Exclusive Collections',
      category: 'content',
      preview: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
      content: {
        title: 'Unveil Our Exclusive Collections',
        subtitle: 'Write one or two paragraphs describing your product or services. To be successful your content needs to be useful to your readers.',
        description: 'Start with the customer – find out what they want and give it to them.',
        features: [
          {
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=150&fit=crop',
            title: 'Expertise and Knowledge',
            description: 'We offer cutting-edge products and services to tackle modern challenges. Leveraging the latest technology, we help you achieve your goals.'
          },
          {
            image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=150&fit=crop',
            title: 'Quality and Excellence',
            description: 'With extensive experience and deep industry knowledge, we provide insights and solutions that keep you ahead of the curve.'
          },
          {
            image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=150&fit=crop',
            title: 'Tailored Solutions',
            description: 'With extensive experience and deep industry knowledge, we provide insights and solutions that keep you ahead of the curve.'
          }
        ]
      },
      styles: {
        padding: '100px 60px',
        backgroundColor: '#f8f9fa',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'center'
      }
    }
  ],
  images: [
    {
      id: 'image-enhance-1',
      name: 'Enhance Your Experience',
      category: 'images',
      preview: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop',
      content: {
        title: 'Enhance Your Experience',
        subtitle: 'Write one or two paragraphs describing your product or services. To be successful your content needs to be useful to your readers.',
        description: 'Start with the customer – find out what they want and give it to them.',
        image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop',
        ctaText: 'Learn more'
      },
      styles: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        padding: '100px 60px',
        backgroundColor: 'white',
        alignItems: 'center'
      }
    },
    {
      id: 'image-discover-1',
      name: 'Discover New Opportunities',
      category: 'images',
      preview: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop',
      content: {
        title: 'Discover New Opportunities',
        subtitle: 'Write one or two paragraphs describing your product or services. To be successful your content needs to be useful to your readers.',
        description: 'Start with the customer – find out what they want and give it to them.',
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop',
        ctaText: 'Learn more'
      },
      styles: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        padding: '100px 60px',
        backgroundColor: '#e0f2fe',
        alignItems: 'center'
      }
    }
  ],
  text: [
    {
      id: 'text-innovation-1',
      name: 'The Innovation Behind Our Product',
      category: 'text',
      preview: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop',
      content: {
        title: 'The Innovation Behind Our Product',
        subtitle: 'Write one or two paragraphs describing your product or services. To be successful your content needs to be useful to your readers.',
        description: 'Start with the customer – find out what they want and give it to them.',
        ctaText: 'Learn more'
      },
      styles: {
        padding: '100px 60px',
        backgroundColor: '#e3f2fd',
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto'
      }
    }
  ]
};

module.exports = blockDesigns;
