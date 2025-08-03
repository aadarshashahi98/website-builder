import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { websiteAPI, paymentAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { toast } from 'sonner';
import { Plus, Globe, Edit, Trash2, Crown, LogOut } from 'lucide-react';
import TemplateRecommendations from '../components/TemplateRecommendations';

interface Website {
  _id: string;
  name: string;
  domain: string;
  template: string;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const [websites, setWebsites] = useState<Website[]>([]);
  const [subscriptionInfo, setSubscriptionInfo] = useState<any>(null);
  const [showCreateWebsite, setShowCreateWebsite] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [createLoading, setCreateLoading] = useState(false);
  const [newWebsiteName, setNewWebsiteName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('blank');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [websitesResponse, subscriptionResponse] = await Promise.all([
        websiteAPI.getWebsites(),
        paymentAPI.getSubscriptionInfo()
      ]);
      setWebsites(websitesResponse.websites);
      setSubscriptionInfo(subscriptionResponse);
    } catch (error: any) {
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateWebsite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWebsiteName.trim()) return;

    setCreateLoading(true);
    try {
      const response = await websiteAPI.createWebsite({ 
        name: newWebsiteName, 
        template: selectedTemplate 
      });
      setWebsites([response.website, ...websites]);
      setNewWebsiteName('');
      setSelectedTemplate('blank');
      setShowCreateWebsite(false);
      toast.success('Website created successfully!');
    } catch (error: any) {
      if (error.response?.status === 403) {
        toast.error(error.response.data.message);
        setShowUpgrade(true);
      } else {
        toast.error('Failed to create website');
      }
    } finally {
      setCreateLoading(false);
    }
  };

  const handleDeleteWebsite = async (websiteId: string) => {
    if (!confirm('Are you sure you want to delete this website?')) return;

    try {
      await websiteAPI.deleteWebsite(websiteId);
      setWebsites(websites.filter(w => w._id !== websiteId));
      toast.success('Website deleted successfully');
    } catch (error: any) {
      toast.error('Failed to delete website');
    }
  };

  const handleUpgrade = async (subscription: 'basic' | 'standard') => {
    try {
      const response = await paymentAPI.createOrder(subscription);
      window.open(response.approvalUrl, '_blank');
      
      setTimeout(async () => {
        try {
          await paymentAPI.captureOrder(response.orderId);
          updateUser({ subscription });
          toast.success('Subscription upgraded successfully!');
          setShowUpgrade(false);
          loadDashboardData();
        } catch (error) {
          toast.error('Payment verification failed');
        }
      }, 3000);
    } catch (error: any) {
      toast.error('Failed to process payment');
    }
  };

  const getSubscriptionBadge = (subscription: string) => {
    const badges = {
      free: <Badge variant="secondary">Free</Badge>,
      basic: <Badge variant="default" className="bg-blue-600">Basic</Badge>,
      standard: <Badge variant="default" className="bg-purple-600">Standard</Badge>
    };
    return badges[subscription as keyof typeof badges] || badges.free;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="bg-black text-white px-3 py-2 font-bold text-lg">LOGO</div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Welcome, {user?.fullName}</span>
            <Button variant="ghost" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* User Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={user?.profileImage} />
                    <AvatarFallback className="text-2xl">
                      {user?.fullName?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{user?.fullName}</h3>
                  <p className="text-gray-600 mb-4">{user?.email}</p>
                  <div className="mb-4">
                    {getSubscriptionBadge(user?.subscription || 'free')}
                  </div>
                  {subscriptionInfo && (
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Websites: {websites.length}/{subscriptionInfo.websiteLimit}</p>
                      {user?.subscription !== 'free' && subscriptionInfo.subscriptionExpiry && (
                        <p>Expires: {new Date(subscriptionInfo.subscriptionExpiry).toLocaleDateString()}</p>
                      )}
                    </div>
                  )}
                  {user?.subscription === 'free' && (
                    <Button 
                      className="w-full mt-4" 
                      onClick={() => setShowUpgrade(true)}
                    >
                      <Crown className="w-4 h-4 mr-2" />
                      Upgrade Plan
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Websites List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">My Websites</h2>
              <div className="flex space-x-2">
                <Button onClick={() => setShowCreateWebsite(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Website
                </Button>
                <TemplateRecommendations onTemplateSelect={(template) => {
                  setSelectedTemplate(template.id);
                  setShowCreateWebsite(true);
                }} />
              </div>
            </div>

            {websites.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No websites yet</h3>
                  <p className="text-gray-600 mb-6">Create your first website to get started</p>
                  <div className="space-y-2">
                    <Button onClick={() => setShowCreateWebsite(true)} className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Website
                    </Button>
                    <TemplateRecommendations onTemplateSelect={(template) => {
                      setSelectedTemplate(template.id);
                      setShowCreateWebsite(true);
                    }} />
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {websites.map((website) => (
                  <Card key={website._id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="truncate">{website.name}</span>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => navigate(`/builder/${website._id}`)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteWebsite(website._id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">
                          Domain: <span className="font-mono">{website.domain}</span>
                        </p>
                        <p className="text-sm text-gray-600">
                          Status: {website.isPublished ? (
                            <Badge variant="default" className="bg-green-600">Published</Badge>
                          ) : (
                            <Badge variant="secondary">Draft</Badge>
                          )}
                        </p>
                        <p className="text-sm text-gray-600">
                          Created: {new Date(website.createdAt).toLocaleDateString()}
                        </p>
                        <Button 
                          className="w-full mt-4"
                          onClick={() => navigate(`/builder/${website._id}`)}
                        >
                          Edit Website
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Website Modal */}
      <Dialog open={showCreateWebsite} onOpenChange={setShowCreateWebsite}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Website</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreateWebsite} className="space-y-4">
            <div>
              <Label htmlFor="website-name">Website Name</Label>
              <Input
                id="website-name"
                placeholder="Enter website name"
                value={newWebsiteName}
                onChange={(e) => setNewWebsiteName(e.target.value)}
                required
              />
            </div>
            <div className="flex space-x-2">
              <Button type="submit" disabled={createLoading} className="flex-1">
                {createLoading ? 'Creating...' : 'Create Website'}
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowCreateWebsite(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Upgrade Modal */}
      <Dialog open={showUpgrade} onOpenChange={setShowUpgrade}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Upgrade Your Plan</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Basic Plan</CardTitle>
                <div className="text-center">
                  <span className="text-3xl font-bold">$9.99</span>
                  <span className="text-gray-600">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li>✓ Up to 3 websites</li>
                  <li>✓ Custom domains</li>
                  <li>✓ Basic templates</li>
                  <li>✓ Email support</li>
                </ul>
                <Button 
                  className="w-full" 
                  onClick={() => handleUpgrade('basic')}
                >
                  Upgrade to Basic
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-center">Standard Plan</CardTitle>
                <div className="text-center">
                  <span className="text-3xl font-bold">$19.99</span>
                  <span className="text-gray-600">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li>✓ Up to 10 websites</li>
                  <li>✓ Custom domains</li>
                  <li>✓ Premium templates</li>
                  <li>✓ Priority support</li>
                  <li>✓ Advanced features</li>
                </ul>
                <Button 
                  className="w-full" 
                  onClick={() => handleUpgrade('standard')}
                >
                  Upgrade to Standard
                </Button>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
