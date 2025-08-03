import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

const TemplatesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const templates = [
    { id: 1, name: "Portfolio Template 1", category: "portfolio", type: "Freelancer" },
    { id: 2, name: "Portfolio Template 2", category: "portfolio", type: "Freelancer" },
    { id: 3, name: "Portfolio Template 3", category: "portfolio", type: "Freelancer" },
    { id: 4, name: "Educational Template 1", category: "educational", type: "Freelancer" },
    { id: 5, name: "Educational Template 2", category: "educational", type: "Freelancer" },
    { id: 6, name: "Educational Template 3", category: "educational", type: "Freelancer" },
    { id: 7, name: "Travel Template 1", category: "travel", type: "Freelancer" },
    { id: 8, name: "Travel Template 2", category: "travel", type: "Freelancer" },
    { id: 9, name: "Travel Template 3", category: "travel", type: "Freelancer" },
    { id: 10, name: "E-commerce Template 1", category: "ecommerce", type: "Freelancer" },
    { id: 11, name: "E-commerce Template 2", category: "ecommerce", type: "Freelancer" },
    { id: 12, name: "E-commerce Template 3", category: "ecommerce", type: "Freelancer" }
  ];

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-blue-600 rounded-full"></span>
                </Link>
                <Link to="/services" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-300 relative group">
                  Services
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-8 transition-all duration-300"></span>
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
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Templates</h1>
          
          {/* Search Bar */}
          <div className="flex justify-center mb-12">
            <div className="relative w-full max-w-2xl">
              <Input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-20"
              />
              <Button className="absolute right-2 top-1/2 transform -translate-y-1/2">
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="border border-gray-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                {/* Template Preview */}
                <div className="aspect-video bg-gray-100 border-b border-gray-200 flex items-center justify-center">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                
                {/* Template Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{template.type}</h3>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">Preview</Button>
                    {template.category === 'ecommerce' ? (
                      <Button size="sm" disabled className="opacity-50">
                        Select (Standard Only)
                      </Button>
                    ) : (
                      <Button size="sm">Select</Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No templates found matching your search.</p>
          </div>
        )}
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

export default TemplatesPage;
