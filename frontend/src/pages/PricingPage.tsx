import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const PricingPage: React.FC = () => {

  const pricingPlans = [
    {
      name: "Starter - Free",
      price: "0",
      features: [
        "1 Website with 3 pages",
        "Limited Templates",
        "Mobile Responsive Designs",
        "Editable Templates"
      ],
      buttonText: "Start Now",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Basic",
      price: "29",
      features: [
        "3 Website with 10 pages",
        "Access to Premium Templates",
        "Mobile Responsive Designs",
        "Drag-and-Drop Editor"
      ],
      buttonText: "Buy Now",
      buttonVariant: "default" as const,
      popular: true
    },
    {
      name: "Standard",
      price: "99",
      features: [
        "10 Website with unlimited pages",
        "Access to Premium Templates",
        "Mobile Responsive Designs",
        "Drag-and-Drop Editor",
        "eCommerce Functionality"
      ],
      buttonText: "Buy Now",
      buttonVariant: "default" as const,
      popular: false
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
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-blue-600 rounded-full"></span>
                </Link>
                <Link to="/templates" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-300 relative group">
                  Templates
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-8 transition-all duration-300"></span>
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
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Pricing</h1>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'border-blue-500 shadow-lg' : 'border-gray-200'}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                  {plan.name}
                </CardTitle>
                <div className="text-4xl font-bold text-gray-900">
                  ${plan.price}
                  <span className="text-lg font-normal text-gray-600">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-3 pt-6">
                  <Button 
                    variant={plan.buttonVariant} 
                    className="w-full"
                  >
                    {plan.buttonText}
                  </Button>
                  {plan.name !== "Starter - Free" && (
                    <Button variant="outline" className="w-full">
                      Free Trial
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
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

export default PricingPage;
