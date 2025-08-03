import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Lightbulb, Sparkles } from 'lucide-react';
import { aiAPI } from '../services/api';
import { toast } from 'sonner';

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  restricted: boolean;
  score?: number;
  reason?: string;
}

interface TemplateRecommendationsProps {
  onTemplateSelect: (template: Template) => void;
}

const TemplateRecommendations: React.FC<TemplateRecommendationsProps> = ({ onTemplateSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [recommendations, setRecommendations] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userProfile, setUserProfile] = useState({
    industry: '',
    businessType: '',
    features: [] as string[]
  });

  const getRecommendations = async () => {
    if (!userProfile.industry && !userProfile.businessType && userProfile.features.length === 0) {
      toast.error('Please fill in at least one field to get recommendations');
      return;
    }

    setIsLoading(true);
    try {
      const response = await aiAPI.getTemplateRecommendations(userProfile);
      setRecommendations(response.recommendations);
    } catch (error) {
      console.error('Recommendation error:', error);
      toast.error('Failed to get recommendations');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeatureChange = (feature: string, checked: boolean) => {
    setUserProfile(prev => ({
      ...prev,
      features: checked 
        ? [...prev.features, feature]
        : prev.features.filter(f => f !== feature)
    }));
  };

  const handleTemplateSelect = (template: Template) => {
    if (template.restricted) {
      toast.error('This template requires a Standard subscription');
      return;
    }
    onTemplateSelect(template);
    setIsOpen(false);
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        className="flex items-center space-x-2"
      >
        <Sparkles className="w-4 h-4" />
        <span>Get AI Recommendations</span>
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-yellow-500" />
              <span>AI Template Recommendations</span>
            </DialogTitle>
            <DialogDescription>
              Tell us about your project and we'll recommend the best templates for you
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* User Profile Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="industry">Industry/Field</Label>
                <Select
                  value={userProfile.industry}
                  onValueChange={(value) => setUserProfile(prev => ({ ...prev, industry: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="portfolio">Portfolio/Creative</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="travel">Travel & Tourism</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="business">Business/Corporate</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessType">Business Type</Label>
                <Select
                  value={userProfile.businessType}
                  onValueChange={(value) => setUserProfile(prev => ({ ...prev, businessType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="creative">Creative/Artistic</SelectItem>
                    <SelectItem value="minimal">Minimal/Clean</SelectItem>
                    <SelectItem value="modern">Modern/Contemporary</SelectItem>
                    <SelectItem value="university">University/Institution</SelectItem>
                    <SelectItem value="course">Online Course</SelectItem>
                    <SelectItem value="school">School/Academy</SelectItem>
                    <SelectItem value="agency">Agency/Service</SelectItem>
                    <SelectItem value="blog">Blog/Personal</SelectItem>
                    <SelectItem value="booking">Booking/Reservation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Required Features</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {[
                  'ecommerce',
                  'blog',
                  'gallery',
                  'booking',
                  'contact-forms',
                  'social-media'
                ].map((feature) => (
                  <div key={feature} className="flex items-center space-x-2">
                    <Checkbox
                      id={feature}
                      checked={userProfile.features.includes(feature)}
                      onCheckedChange={(checked) => handleFeatureChange(feature, checked as boolean)}
                    />
                    <Label htmlFor={feature} className="text-sm capitalize">
                      {feature.replace('-', ' ')}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={getRecommendations} disabled={isLoading} className="w-full">
              {isLoading ? 'Getting Recommendations...' : 'Get AI Recommendations'}
            </Button>

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Recommended Templates</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recommendations.map((template) => (
                    <Card 
                      key={template.id} 
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        template.restricted ? 'opacity-60' : ''
                      }`}
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <CardHeader className="p-0">
                        <img
                          src={template.thumbnail}
                          alt={template.name}
                          className="w-full h-32 object-cover rounded-t-lg"
                        />
                      </CardHeader>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <CardTitle className="text-sm">{template.name}</CardTitle>
                          {template.score && (
                            <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                              {template.score}% match
                            </div>
                          )}
                        </div>
                        <CardDescription className="text-xs mb-2">
                          {template.description}
                        </CardDescription>
                        {template.reason && (
                          <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                            💡 {template.reason}
                          </div>
                        )}
                        {template.restricted && (
                          <div className="text-xs text-orange-600 bg-orange-50 p-2 rounded mt-2">
                            🔒 Requires Standard subscription
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TemplateRecommendations;
