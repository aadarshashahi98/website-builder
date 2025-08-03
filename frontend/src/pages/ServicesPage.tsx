import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const ServicesPage: React.FC = () => {

  const services = [
    {
      title: "Implementation",
      description: "The system implementation was completed successfully within the given timeframe"
    },
    {
      title: "Design",
      description: "The user-friendly design enhances accessibility and improves overall user experience."
    },
    {
      title: "Development",
      description: "The development phase involved coding, testing, and integrating essential features."
    }
  ];

  const teamRoles = [
    {
      title: "Creative Designer",
      description: "Our top-tier designers are ready to craft stunning visuals that align perfectly with your brand identity.",
      hasImage: true
    },
    {
      title: "eCommerce Consultants",
      description: "Let our experts handle the complete setup of your eCommerce products.",
      hasImage: false
    },
    {
      title: "Frontend Developers",
      description: "Custom features developed by our front-end experts to boost your website's performance.",
      hasImage: true
    }
  ];

  const workflowSteps = [
    {
      step: "1",
      title: "Project Meeting",
      description: "Begin your journey with a collaborative session to align on your goals and connect with your dedicated designer."
    },
    {
      step: "2", 
      title: "Site Map",
      description: "We craft a clear site map to ensure smooth coordination between design, development, and SEO."
    },
    {
      step: "3",
      title: "Wireframe",
      description: "Using Odoo's building blocks, we lay out intuitive wireframes to define the structure of each page."
    },
    {
      step: "4",
      title: "Visual Design",
      description: "Our designers will bring your brand to life with a unique, eye-catching design tailored just for you."
    },
    {
      step: "5",
      title: "Visual Design",
      description: "We build a fully customized theme seamlessly integrated with Odoo apps and the website builder."
    },
    {
      step: "6",
      title: "Testing",
      description: "We thoroughly test your site across all platforms to guarantee flawless functionality and performance."
    },
    {
      step: "7",
      title: "Implementation",
      description: "Our functional experts assist in setting up your product catalog, pricing, and variants for your online store."
    },
    {
      step: "5",
      title: "Training",
      description: "Once your site is ready, we provide training so you can confidently manage and update your content."
    },
    {
      step: "6",
      title: "Support",
      description: "Got questions? We're here whenever you need us— support you can count on."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-8">
              <div className="bg-black text-white px-3 py-5 font-bold text-lg">LOGO</div>
              <div className="hidden md:flex space-x-8">
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-300 relative group">
                  Overview
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-8 transition-all duration-300"></span>
                </Link>
                <Link to="/pricing" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-300 relative group">
                  Pricing
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-8 transition-all duration-300"></span>
                </Link>
                <Link to="/templates" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-300 relative group">
                  Templates
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-8 transition-all duration-300"></span>
                </Link>
                <Link to="/services" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-300 relative group">
                  Services
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-blue-600 rounded-full"></span>
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Login</Button>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-12">Our Services</h1>
          
          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {services.map((service, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Your website, our responsibility */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Your website, our responsibility</h2>
          
          <div className="space-y-12">
            {teamRoles.map((role, index) => (
              <div key={index} className={`flex items-center gap-12 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">{role.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{role.description}</p>
                </div>
                <div className="flex-1">
                  {role.hasImage && (
                    <div className="aspect-video bg-gray-100 border border-gray-200 flex items-center justify-center rounded-lg">
                      <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How we work */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How we work?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workflowSteps.map((step, index) => (
              <div key={index} className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {step.step} | {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
              <p className="text-gray-400 mb-4">Stay updated with our latest trends</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-l-lg flex-1"
                />
                <Button className="rounded-l-none">Subscribe</Button>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Link 1</a></li>
                <li><a href="#" className="hover:text-white">Link 2</a></li>
                <li><a href="#" className="hover:text-white">Link 3</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">About Us</h3>
              <p className="text-gray-400">
                We've reviewed and ranked the best system optimization tools to help you make the right choice—check out our top picks on our site.
              </p>
              <p className="text-gray-400 mt-4">
                ©2025 All rights reserved | Template crafted by Aadarsha
              </p>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">@</span>
              </div>
              <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">t</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ServicesPage;
