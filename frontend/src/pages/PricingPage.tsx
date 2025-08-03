import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { Check, Eye, EyeOff, Facebook, Instagram } from 'lucide-react';
import Chatbot from '../components/Chatbot';

const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, register, user } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });

  const [forgotPasswordForm, setForgotPasswordForm] = useState({
    email: ''
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(loginForm.email, loginForm.password);
      toast.success('Login successful!');
      setShowLogin(false);
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (!registerForm.acceptTerms) {
      toast.error('Please accept the terms and conditions');
      return;
    }
    setIsLoading(true);
    try {
      await register(registerForm.fullName, registerForm.email, registerForm.password);
      toast.success('Registration successful!');
      setShowRegister(false);
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      toast.success('Password reset code sent to your email!');
      setShowForgotPassword(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to send reset code');
    } finally {
      setIsLoading(false);
    }
  };

  if (user) {
    navigate('/dashboard');
    return null;
  }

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
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <div className="pt-8 px-8">
        <nav className="bg-white shadow-lg rounded-2xl border border-gray-200 max-w-6xl mx-auto">
          <div className="px-8 py-5">
            <div className="flex items-center justify-between">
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
                <Button variant="ghost" onClick={() => setShowLogin(true)} className="rounded-lg">Login</Button>
                <Button onClick={() => setShowRegister(true)} className="rounded-lg">Get Started</Button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16" style={{ backgroundColor: '#f9fafb' }}>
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

      {/* Login Modal */}
      <Dialog open={showLogin} onOpenChange={setShowLogin}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold">Welcome Back!</DialogTitle>
            <DialogDescription className="text-center text-gray-600">Login to your account</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="login-email">Email/Phone</Label>
              <Input
                id="login-email"
                type="email"
                placeholder="Enter Your Email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="login-password">Password</Label>
              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Your Password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={loginForm.rememberMe}
                  onCheckedChange={(checked) => setLoginForm({...loginForm, rememberMe: checked as boolean})}
                />
                <Label htmlFor="remember" className="text-sm">Remember me</Label>
              </div>
              <button
                type="button"
                className="text-sm text-blue-600 hover:underline"
                onClick={() => {
                  setShowLogin(false);
                  setShowForgotPassword(true);
                }}
              >
                Forgot password?
              </button>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'LOGIN'}
            </Button>
            <div className="text-center">
              <span className="text-gray-500">— OR —</span>
              <p className="text-sm text-gray-600 mt-2">
                New to our website?{' '}
                <button
                  type="button"
                  className="text-blue-600 hover:underline"
                  onClick={() => {
                    setShowLogin(false);
                    setShowRegister(true);
                  }}
                >
                  Create Account!
                </button>
              </p>
            </div>
            <div className="flex justify-center space-x-4">
              <Facebook className="w-8 h-8 text-blue-600 cursor-pointer" />
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold cursor-pointer">G</div>
              <Instagram className="w-8 h-8 text-pink-600 cursor-pointer" />
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Register Modal */}
      <Dialog open={showRegister} onOpenChange={setShowRegister}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold">Register</DialogTitle>
            <DialogDescription className="text-center text-gray-600">Create a new account</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <Label htmlFor="register-name">Full Name</Label>
              <Input
                id="register-name"
                placeholder="Enter Your Full Name"
                value={registerForm.fullName}
                onChange={(e) => setRegisterForm({...registerForm, fullName: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="register-email">Email/Phone</Label>
              <Input
                id="register-email"
                type="email"
                placeholder="Enter Your Email or Phone"
                value={registerForm.email}
                onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="register-password">Create Password</Label>
              <div className="relative">
                <Input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create Your Password"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">Between 8 to 20 Characters</p>
            </div>
            <div>
              <Label htmlFor="register-confirm-password">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="register-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter Your Password"
                  value={registerForm.confirmPassword}
                  onChange={(e) => setRegisterForm({...registerForm, confirmPassword: e.target.value})}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={registerForm.acceptTerms}
                onCheckedChange={(checked) => setRegisterForm({...registerForm, acceptTerms: checked as boolean})}
              />
              <Label htmlFor="terms" className="text-sm">Accept all Terms and Condition</Label>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'CREATE'}
            </Button>
            <div className="text-center">
              <span className="text-gray-500">— OR —</span>
              <p className="text-sm text-gray-600 mt-2">Create an account With</p>
            </div>
            <div className="flex justify-center space-x-4">
              <Facebook className="w-8 h-8 text-blue-600 cursor-pointer" />
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold cursor-pointer">G</div>
              <Instagram className="w-8 h-8 text-pink-600 cursor-pointer" />
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Forgot Password Modal */}
      <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold">Forgot Password</DialogTitle>
            <DialogDescription className="text-center text-gray-600">Enter your email to receive a reset code</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div>
              <Label htmlFor="forgot-email">Email</Label>
              <Input
                id="forgot-email"
                type="email"
                placeholder="Enter Your Email"
                value={forgotPasswordForm.email}
                onChange={(e) => setForgotPasswordForm({...forgotPasswordForm, email: e.target.value})}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Sending...' : 'Send Reset Code'}
            </Button>
            <div className="text-center">
              <button
                type="button"
                className="text-sm text-blue-600 hover:underline"
                onClick={() => {
                  setShowForgotPassword(false);
                  setShowLogin(true);
                }}
              >
                Back to Login
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* AI Chatbot */}
      <Chatbot />
    </div>
  );
};

export default PricingPage;
