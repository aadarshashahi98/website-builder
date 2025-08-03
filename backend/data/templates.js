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
                type: 'text',
                content: { text: 'Creative Designer & Artist', tag: 'h1' },
                styles: { fontSize: '48px', fontWeight: 'bold', textAlign: 'center', marginTop: '100px' },
                position: { x: 50, y: 100 }
              },
              {
                id: 'subtitle-1',
                type: 'text',
                content: { text: 'Bringing ideas to life through innovative design', tag: 'p' },
                styles: { fontSize: '20px', textAlign: 'center', color: '#666' },
                position: { x: 50, y: 200 }
              }
            ]
          }
        },
        {
          name: 'Portfolio',
          slug: 'portfolio',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'About',
          slug: 'about',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Contact',
          slug: 'contact',
          isHomePage: false,
          content: { blocks: [] }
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
                id: 'hero-1',
                type: 'text',
                content: { text: 'John Smith', tag: 'h1' },
                styles: { fontSize: '36px', fontWeight: 'normal', textAlign: 'left', marginTop: '150px' },
                position: { x: 100, y: 150 }
              },
              {
                id: 'subtitle-1',
                type: 'text',
                content: { text: 'Product Designer', tag: 'p' },
                styles: { fontSize: '18px', textAlign: 'left', color: '#888' },
                position: { x: 100, y: 220 }
              }
            ]
          }
        },
        {
          name: 'Work',
          slug: 'work',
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
                id: 'hero-1',
                type: 'text',
                content: { text: 'PORTFOLIO', tag: 'h1' },
                styles: { fontSize: '72px', fontWeight: 'bold', textAlign: 'center', letterSpacing: '8px' },
                position: { x: 50, y: 200 }
              }
            ]
          }
        },
        {
          name: 'Projects',
          slug: 'projects',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Contact',
          slug: 'contact',
          isHomePage: false,
          content: { blocks: [] }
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
                id: 'hero-1',
                type: 'text',
                content: { text: 'Discover Amazing Destinations', tag: 'h1' },
                styles: { fontSize: '46px', fontWeight: 'bold', textAlign: 'center' },
                position: { x: 50, y: 130 }
              }
            ]
          }
        },
        {
          name: 'Destinations',
          slug: 'destinations',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Packages',
          slug: 'packages',
          isHomePage: false,
          content: { blocks: [] }
        },
        {
          name: 'Contact',
          slug: 'contact',
          isHomePage: false,
          content: { blocks: [] }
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
