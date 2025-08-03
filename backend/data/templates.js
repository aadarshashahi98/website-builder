const templates = {
  portfolio: [
    {
      id: 'portfolio-creative',
      name: 'Creative Portfolio',
      description: 'A vibrant and creative portfolio template for artists and designers',
      category: 'portfolio',
      thumbnail: 'https://via.placeholder.com/400x300/6366f1/ffffff?text=Creative+Portfolio',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'hero',
                content: { 
                  title: 'Creative Designer & Artist',
                  subtitle: 'Bringing ideas to life through innovative design',
                  backgroundImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=600&fit=crop',
                  ctaText: 'View My Work',
                  ctaLink: '/portfolio'
                },
                styles: { 
                  height: '100vh',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                },
                position: { x: 0, y: 0 }
              },
              {
                id: 'about-section',
                type: 'content',
                content: {
                  title: 'About Me',
                  text: 'I am a passionate creative designer with over 5 years of experience in visual design, branding, and digital art. My work focuses on creating meaningful connections between brands and their audiences through thoughtful design solutions.',
                  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
                },
                styles: {
                  padding: '80px 20px',
                  backgroundColor: '#f8f9fa',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '40px',
                  alignItems: 'center'
                },
                position: { x: 0, y: 600 }
              },
              {
                id: 'portfolio-grid',
                type: 'gallery',
                content: {
                  title: 'Featured Work',
                  items: [
                    { image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop', title: 'Brand Identity Design', category: 'Branding' },
                    { image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop', title: 'Web Design Project', category: 'Web Design' },
                    { image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=300&fit=crop', title: 'Print Design', category: 'Print' },
                    { image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop', title: 'Digital Art', category: 'Digital' }
                  ]
                },
                styles: {
                  padding: '80px 20px',
                  backgroundColor: 'white'
                },
                position: { x: 0, y: 1200 }
              }
            ]
          }
        },
        {
          name: 'Portfolio',
          slug: 'portfolio',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'portfolio-header',
                type: 'text',
                content: { text: 'My Portfolio', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center', padding: '60px 20px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        },
        {
          name: 'About',
          slug: 'about',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'about-header',
                type: 'text',
                content: { text: 'About Me', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center', padding: '60px 20px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        },
        {
          name: 'Contact',
          slug: 'contact',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'contact-header',
                type: 'text',
                content: { text: 'Get In Touch', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center', padding: '60px 20px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        }
      ]
    },
    {
      id: 'portfolio-minimal',
      name: 'Minimal Portfolio',
      description: 'Clean and minimal portfolio template for professionals',
      category: 'portfolio',
      thumbnail: 'https://via.placeholder.com/400x300/64748b/ffffff?text=Minimal+Portfolio',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-minimal',
                type: 'hero',
                content: { 
                  title: 'John Smith',
                  subtitle: 'Product Designer',
                  description: 'Creating meaningful digital experiences through thoughtful design and user-centered solutions.',
                  ctaText: 'View Work',
                  ctaLink: '/work'
                },
                styles: { 
                  height: '100vh',
                  backgroundColor: '#ffffff',
                  color: '#333333',
                  padding: '0 100px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'flex-start'
                },
                position: { x: 0, y: 0 }
              },
              {
                id: 'services-section',
                type: 'services',
                content: {
                  title: 'What I Do',
                  services: [
                    { icon: '🎨', title: 'UI/UX Design', description: 'Creating intuitive and beautiful user interfaces' },
                    { icon: '📱', title: 'Mobile Design', description: 'Designing responsive mobile experiences' },
                    { icon: '🚀', title: 'Product Strategy', description: 'Strategic thinking for digital products' }
                  ]
                },
                styles: {
                  padding: '100px 50px',
                  backgroundColor: '#f8f9fa'
                },
                position: { x: 0, y: 600 }
              }
            ]
          }
        },
        {
          name: 'Work',
          slug: 'work',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'work-header',
                type: 'text',
                content: { text: 'Selected Work', tag: 'h1' },
                styles: { fontSize: '42px', fontWeight: '300', textAlign: 'center', padding: '80px 20px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        },
        {
          name: 'About',
          slug: 'about',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'about-header',
                type: 'text',
                content: { text: 'About', tag: 'h1' },
                styles: { fontSize: '42px', fontWeight: '300', textAlign: 'center', padding: '80px 20px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        }
      ]
    },
    {
      id: 'portfolio-modern',
      name: 'Modern Portfolio',
      description: 'Contemporary portfolio template with bold typography',
      category: 'portfolio',
      thumbnail: 'https://via.placeholder.com/400x300/f59e0b/ffffff?text=Modern+Portfolio',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-modern',
                type: 'hero',
                content: { 
                  title: 'PORTFOLIO',
                  subtitle: 'Creative Director & Visual Artist',
                  backgroundVideo: 'https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d',
                  ctaText: 'Explore Work',
                  ctaLink: '/projects'
                },
                styles: { 
                  height: '100vh',
                  background: 'linear-gradient(45deg, #f59e0b, #ef4444)',
                  color: 'white',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '72px',
                  fontWeight: 'bold',
                  letterSpacing: '8px'
                },
                position: { x: 0, y: 0 }
              },
              {
                id: 'featured-projects',
                type: 'projects',
                content: {
                  title: 'Featured Projects',
                  projects: [
                    { 
                      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop',
                      title: 'Brand Revolution',
                      category: 'Branding',
                      year: '2024'
                    },
                    { 
                      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop',
                      title: 'Digital Experience',
                      category: 'Web Design',
                      year: '2024'
                    }
                  ]
                },
                styles: {
                  padding: '120px 60px',
                  backgroundColor: '#000000',
                  color: 'white'
                },
                position: { x: 0, y: 600 }
              }
            ]
          }
        },
        {
          name: 'Projects',
          slug: 'projects',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'projects-header',
                type: 'text',
                content: { text: 'ALL PROJECTS', tag: 'h1' },
                styles: { fontSize: '64px', fontWeight: 'bold', textAlign: 'center', padding: '100px 20px', letterSpacing: '4px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        },
        {
          name: 'Contact',
          slug: 'contact',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'contact-header',
                type: 'text',
                content: { text: 'LET\'S WORK TOGETHER', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center', padding: '100px 20px', letterSpacing: '2px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        }
      ]
    }
  ],
  educational: [
    {
      id: 'education-university',
      name: 'University Template',
      description: 'Professional template for universities and higher education',
      category: 'educational',
      thumbnail: 'https://via.placeholder.com/400x300/1e40af/ffffff?text=University',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'text',
                content: { text: 'Excellence in Education', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 150 }
              },
              {
                id: 'subtitle-1',
                type: 'text',
                content: { text: 'Shaping the future through quality education', tag: 'p' },
                styles: { fontSize: '20px', textAlign: 'center', color: '#666' },
                position: { x: 50, y: 230 }
              }
            ]
          }
        },
        {
          name: 'Programs',
          slug: 'programs',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Admissions',
          slug: 'admissions',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'About',
          slug: 'about',
          isHomePage: false,
          content: { blocks: [] }
        }
      ]
    },
    {
      id: 'education-course',
      name: 'Online Course',
      description: 'Template for online courses and e-learning platforms',
      category: 'educational',
      thumbnail: 'https://via.placeholder.com/400x300/059669/ffffff?text=Online+Course',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'text',
                content: { text: 'Learn Anything, Anywhere', tag: 'h1' },
                styles: { fontSize: '42px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 120 }
              }
            ]
          }
        },
        {
          name: 'Courses',
          slug: 'courses',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Pricing',
          slug: 'pricing',
          isHomePage: false,
          content: { blocks: [] }
        }
      ]
    },
    {
      id: 'education-school',
      name: 'School Template',
      description: 'Friendly template for schools and educational institutions',
      category: 'educational',
      thumbnail: 'https://via.placeholder.com/400x300/dc2626/ffffff?text=School',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'text',
                content: { text: 'Welcome to Our School', tag: 'h1' },
                styles: { fontSize: '44px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 140 }
              }
            ]
          }
        },
        {
          name: 'Classes',
          slug: 'classes',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Events',
          slug: 'events',
          isHomePage: false,
          content: { blocks: [] }
        }
      ]
    }
  ],
  travel: [
    {
      id: 'travel-agency',
      name: 'Travel Agency',
      description: 'Professional template for travel agencies and tour operators',
      category: 'travel',
      thumbnail: 'https://via.placeholder.com/400x300/0891b2/ffffff?text=Travel+Agency',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-travel',
                type: 'hero',
                content: { 
                  title: 'Discover Amazing Destinations',
                  subtitle: 'Create unforgettable memories with our expertly crafted travel experiences',
                  backgroundImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=600&fit=crop',
                  ctaText: 'Explore Destinations',
                  ctaLink: '/destinations',
                  searchBar: true
                },
                styles: { 
                  height: '100vh',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  color: 'white',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                },
                position: { x: 0, y: 0 }
              },
              {
                id: 'destinations-grid',
                type: 'destinations',
                content: {
                  title: 'Popular Destinations',
                  destinations: [
                    { 
                      image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=400&h=300&fit=crop',
                      name: 'Bali, Indonesia',
                      price: 'From $899',
                      duration: '7 days'
                    },
                    { 
                      image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=300&fit=crop',
                      name: 'Paris, France',
                      price: 'From $1299',
                      duration: '5 days'
                    },
                    { 
                      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
                      name: 'Santorini, Greece',
                      price: 'From $1599',
                      duration: '6 days'
                    }
                  ]
                },
                styles: {
                  padding: '100px 50px',
                  backgroundColor: '#f8f9fa'
                },
                position: { x: 0, y: 600 }
              },
              {
                id: 'services-section',
                type: 'services',
                content: {
                  title: 'Why Choose Us',
                  services: [
                    { icon: '✈️', title: 'Expert Planning', description: 'Our travel experts craft personalized itineraries' },
                    { icon: '🏨', title: 'Best Hotels', description: 'Handpicked accommodations for comfort' },
                    { icon: '🎯', title: '24/7 Support', description: 'Round-the-clock assistance during your trip' }
                  ]
                },
                styles: {
                  padding: '100px 50px',
                  backgroundColor: 'white'
                },
                position: { x: 0, y: 1200 }
              }
            ]
          }
        },
        {
          name: 'Destinations',
          slug: 'destinations',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'destinations-header',
                type: 'text',
                content: { text: 'Our Destinations', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center', padding: '80px 20px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        },
        {
          name: 'Packages',
          slug: 'packages',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'packages-header',
                type: 'text',
                content: { text: 'Travel Packages', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center', padding: '80px 20px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        },
        {
          name: 'Contact',
          slug: 'contact',
          isHomePage: false,
          content: {
            blocks: [
              {
                id: 'contact-header',
                type: 'text',
                content: { text: 'Plan Your Journey', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center', padding: '80px 20px' },
                position: { x: 50, y: 100 }
              }
            ]
          }
        }
      ]
    },
    {
      id: 'travel-blog',
      name: 'Travel Blog',
      description: 'Personal blog template for travel enthusiasts',
      category: 'travel',
      thumbnail: 'https://via.placeholder.com/400x300/7c3aed/ffffff?text=Travel+Blog',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'text',
                content: { text: 'Adventures Around the World', tag: 'h1' },
                styles: { fontSize: '40px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 160 }
              }
            ]
          }
        },
        {
          name: 'Blog',
          slug: 'blog',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Gallery',
          slug: 'gallery',
          isHomePage: false,
          content: { blocks: [] }
        }
      ]
    },
    {
      id: 'travel-booking',
      name: 'Travel Booking',
      description: 'Booking platform template for hotels and flights',
      category: 'travel',
      thumbnail: 'https://via.placeholder.com/400x300/ea580c/ffffff?text=Travel+Booking',
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'text',
                content: { text: 'Book Your Perfect Trip', tag: 'h1' },
                styles: { fontSize: '44px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 140 }
              }
            ]
          }
        },
        {
          name: 'Hotels',
          slug: 'hotels',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Flights',
          slug: 'flights',
          isHomePage: false,
          content: { blocks: [] }
        }
      ]
    }
  ],
  ecommerce: [
    {
      id: 'ecommerce-fashion',
      name: 'Fashion Store',
      description: 'Stylish ecommerce template for fashion and clothing',
      category: 'ecommerce',
      thumbnail: 'https://via.placeholder.com/400x300/ec4899/ffffff?text=Fashion+Store',
      requiresStandard: true,
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'text',
                content: { text: 'Fashion Forward', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 150 }
              }
            ]
          }
        },
        {
          name: 'Shop',
          slug: 'shop',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Cart',
          slug: 'cart',
          isHomePage: false,
          content: { blocks: [] }
        }
      ],
      inventory: [
        { productId: 'f1', name: 'Designer Dress', price: 199.99, stock: 25, description: 'Elegant designer dress' },
        { productId: 'f2', name: 'Casual Jeans', price: 79.99, stock: 50, description: 'Comfortable casual jeans' }
      ]
    },
    {
      id: 'ecommerce-electronics',
      name: 'Electronics Store',
      description: 'Modern template for electronics and gadgets',
      category: 'ecommerce',
      thumbnail: 'https://via.placeholder.com/400x300/374151/ffffff?text=Electronics',
      requiresStandard: true,
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'text',
                content: { text: 'Latest Tech & Gadgets', tag: 'h1' },
                styles: { fontSize: '44px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 140 }
              }
            ]
          }
        },
        {
          name: 'Products',
          slug: 'products',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Support',
          slug: 'support',
          isHomePage: false,
          content: { blocks: [] }
        }
      ],
      inventory: [
        { productId: 'e1', name: 'Smartphone', price: 699.99, stock: 30, description: 'Latest smartphone model' },
        { productId: 'e2', name: 'Laptop', price: 1299.99, stock: 15, description: 'High-performance laptop' }
      ]
    },
    {
      id: 'ecommerce-food',
      name: 'Food Delivery',
      description: 'Template for restaurants and food delivery services',
      category: 'ecommerce',
      thumbnail: 'https://via.placeholder.com/400x300/f59e0b/ffffff?text=Food+Delivery',
      requiresStandard: true,
      pages: [
        {
          name: 'Home',
          slug: 'home',
          isHomePage: true,
          content: {
            blocks: [
              {
                id: 'hero-1',
                type: 'text',
                content: { text: 'Delicious Food Delivered', tag: 'h1' },
                styles: { fontSize: '42px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 130 }
              }
            ]
          }
        },
        {
          name: 'Menu',
          slug: 'menu',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Order',
          slug: 'order',
          isHomePage: false,
          content: { blocks: [] }
        }
      ],
      inventory: [
        { productId: 'fd1', name: 'Pizza Margherita', price: 12.99, stock: 100, description: 'Classic pizza with tomato and mozzarella' },
        { productId: 'fd2', name: 'Burger Deluxe', price: 8.99, stock: 75, description: 'Delicious beef burger with fries' }
      ]
    }
  ]
};

module.exports = templates;
