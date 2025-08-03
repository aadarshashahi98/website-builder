import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Save, 
  Eye, 
  Smartphone, 
  Monitor, 
  Plus, 
  Trash2, 
  Edit3,
  Settings,
  Palette,
  Layout,
  Type,
  Image,
  Square,
  List,
  Link,
  Video,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  Users,
  ShoppingCart
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { websiteAPI } from '../services/api';
import BlockInsertModal from '../components/BlockInsertModal';
import {
  DndContext,
  DragEndEvent,
  useDraggable,
  useDroppable,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Section {
  id: string;
  type: 'structure' | 'features' | 'dynamic' | 'inner';
  subtype: string;
  content: any;
  styles: React.CSSProperties;
  order: number;
}

interface Page {
  id: string;
  name: string;
  content: {
    sections: Section[];
  };
}

interface Website {
  _id: string;
  name: string;
  pages: Page[];
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
}

const WebsiteBuilder = () => {
  const { websiteId } = useParams<{ websiteId: string }>();
  const navigate = useNavigate();
  const [website, setWebsite] = useState<Website | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activePanel, setActivePanel] = useState<'blocks' | 'customize' | 'theme'>('blocks');
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    loadWebsite();
  }, [websiteId]);

  const loadWebsite = async () => {
    if (!websiteId) return;
    
    try {
      setIsLoading(true);
      const response = await websiteAPI.getWebsite(websiteId);
      const websiteData = response.data;
      
      if (websiteData.pages) {
        websiteData.pages.forEach((page: Page) => {
          if (!page.content.sections) {
            page.content.sections = [];
          }
        });
      }
      
      setWebsite(websiteData);
    } catch (error) {
      console.error('Error loading website:', error);
      toast.error('Failed to load website');
      navigate('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const saveWebsite = async () => {
    if (!website) return;
    
    try {
      setIsSaving(true);
      await websiteAPI.updateWebsite(website._id, website);
      toast.success('Website saved successfully!');
    } catch (error) {
      console.error('Error saving website:', error);
      toast.error('Failed to save website');
    } finally {
      setIsSaving(false);
    }
  };

  const getDefaultSection = (design: any): Section => {
    return {
      id: `section-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: design.category,
      subtype: design.subtype,
      content: design.content,
      styles: design.styles,
      order: website?.pages[currentPage]?.content?.sections?.length || 0
    };
  };

  const updateSectionContent = (sectionId: string, content: any) => {
    if (!website) return;
    
    const updatedWebsite = { ...website };
    const section = updatedWebsite.pages[currentPage].content.sections?.find(s => s.id === sectionId);
    if (section) {
      section.content = { ...section.content, ...content };
      setWebsite(updatedWebsite);
    }
  };

  const deleteSection = (sectionId: string) => {
    if (!website) return;
    
    const updatedWebsite = { ...website };
    if (updatedWebsite.pages[currentPage].content.sections) {
      updatedWebsite.pages[currentPage].content.sections = updatedWebsite.pages[currentPage].content.sections.filter(s => s.id !== sectionId);
      setWebsite(updatedWebsite);
    }
    setSelectedSection(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over || !website) return;
    
    const sections = website.pages[currentPage].content.sections || [];
    const activeIndex = sections.findIndex(s => s.id === active.id);
    const overIndex = sections.findIndex(s => s.id === over.id);
    
    if (activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
      const updatedWebsite = { ...website };
      const [movedSection] = updatedWebsite.pages[currentPage].content.sections!.splice(activeIndex, 1);
      updatedWebsite.pages[currentPage].content.sections!.splice(overIndex, 0, movedSection);
      
      updatedWebsite.pages[currentPage].content.sections!.forEach((section, index) => {
        section.order = index;
      });
      
      setWebsite(updatedWebsite);
    }
  };

  const insertSection = (design: any) => {
    if (!website) return;

    const newSection = getDefaultSection(design);
    const updatedWebsite = { ...website };
    
    if (!updatedWebsite.pages[currentPage].content.sections) {
      updatedWebsite.pages[currentPage].content.sections = [];
    }
    
    updatedWebsite.pages[currentPage].content.sections.push(newSection);
    setWebsite(updatedWebsite);
    setIsBlockModalOpen(false);
    toast.success('Section added successfully!');
  };

  const updateSectionStyles = (sectionId: string, styles: Partial<React.CSSProperties>) => {
    if (!website) return;
    
    const updatedWebsite = { ...website };
    const section = updatedWebsite.pages[currentPage].content.sections?.find(s => s.id === sectionId);
    if (section) {
      section.styles = { ...section.styles, ...styles };
      setWebsite(updatedWebsite);
    }
  };

  const getSelectedSection = () => {
    if (!website || !selectedSection) return null;
    return website.pages[currentPage].content.sections?.find(s => s.id === selectedSection);
  };

  const SortableSection = ({ section }: { section: Section }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: section.id });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        className={`relative border-2 border-dashed border-transparent hover:border-blue-300 transition-colors ${
          selectedSection === section.id ? 'border-blue-500' : ''
        }`}
        onClick={() => setSelectedSection(section.id)}
      >
        <div className="absolute top-2 right-2 z-10 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            {...listeners}
            className="cursor-grab bg-white/90 hover:bg-white"
          >
            <Layout className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              deleteSection(section.id);
            }}
            className="bg-white/90 hover:bg-white"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        {renderSection(section)}
      </div>
    );
  };

  const DroppableCanvas = () => {
    const sections = website?.pages[currentPage]?.content?.sections || [];

    return (
      <div
        className="flex-1 bg-white border-2 border-dashed border-gray-300 transition-colors relative min-h-[600px]"
        style={{
          width: viewMode === 'desktop' ? '100%' : '375px',
          margin: viewMode === 'mobile' ? '0 auto' : '0',
        }}
      >
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            {sections.map((section) => (
              <SortableSection key={section.id} section={section} />
            ))}
          </SortableContext>
        </DndContext>
        
        {sections.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <Layout className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-lg font-medium">Start building your page</p>
              <p className="text-sm">Click "Insert Section" to add your first section</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSection = (section: Section) => {
    const sectionStyle = {
      ...section.styles,
      position: 'relative' as const,
    };

    switch (section.subtype) {
      case 'hero':
        return (
          <div style={sectionStyle}>
            <div className="container mx-auto px-4 h-full flex items-center justify-center">
              <div className="text-center">
                <h1 
                  className="text-4xl md:text-6xl font-bold mb-6"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateSectionContent(section.id, { title: e.target.textContent })}
                >
                  {section.content.title}
                </h1>
                <p 
                  className="text-xl mb-8 max-w-2xl mx-auto"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateSectionContent(section.id, { subtitle: e.target.textContent })}
                >
                  {section.content.subtitle}
                </p>
                <div className="flex gap-4 justify-center">
                  <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    {section.content.ctaText}
                  </button>
                  {section.content.ctaSecondary && (
                    <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                      {section.content.ctaSecondary}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case 'banner':
        return (
          <div style={sectionStyle}>
            <div className="container mx-auto px-4 h-full flex items-center">
              <div>
                <h2 
                  className="text-3xl md:text-5xl font-bold mb-4"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateSectionContent(section.id, { title: e.target.textContent })}
                >
                  {section.content.title}
                </h2>
                <p 
                  className="text-xl mb-6"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateSectionContent(section.id, { subtitle: e.target.textContent })}
                >
                  {section.content.subtitle}
                </p>
                <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  {section.content.ctaText}
                </button>
              </div>
            </div>
          </div>
        );

      case 'cta':
        return (
          <div style={sectionStyle}>
            <div className="container mx-auto px-4 text-center">
              <h2 
                className="text-3xl md:text-4xl font-bold mb-4"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => updateSectionContent(section.id, { title: e.target.textContent })}
              >
                {section.content.title}
              </h2>
              <p 
                className="text-xl mb-8 max-w-2xl mx-auto"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => updateSectionContent(section.id, { subtitle: e.target.textContent })}
              >
                {section.content.subtitle}
              </p>
              <div className="flex gap-4 justify-center">
                <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  {section.content.ctaText}
                </button>
                {section.content.ctaSecondary && (
                  <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                    {section.content.ctaSecondary}
                  </button>
                )}
              </div>
            </div>
          </div>
        );

      case 'columns':
        return (
          <div style={sectionStyle}>
            <div className="container mx-auto px-4">
              {section.content.title && (
                <h2 
                  className="text-3xl font-bold text-center mb-12"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateSectionContent(section.id, { title: e.target.textContent })}
                >
                  {section.content.title}
                </h2>
              )}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {section.content.columns?.map((column: any, index: number) => (
                  <div key={index} className="text-center">
                    {column.icon && (
                      <div className="text-4xl mb-4">{column.icon}</div>
                    )}
                    <h3 
                      className="text-xl font-semibold mb-4"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        const updatedColumns = [...section.content.columns];
                        updatedColumns[index].title = e.target.textContent;
                        updateSectionContent(section.id, { columns: updatedColumns });
                      }}
                    >
                      {column.title}
                    </h3>
                    <p 
                      className="text-gray-600"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        const updatedColumns = [...section.content.columns];
                        updatedColumns[index].description = e.target.textContent;
                        updateSectionContent(section.id, { columns: updatedColumns });
                      }}
                    >
                      {column.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'form':
        return (
          <div style={sectionStyle}>
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <h2 
                    className="text-3xl font-bold mb-4"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updateSectionContent(section.id, { title: e.target.textContent })}
                  >
                    {section.content.title}
                  </h2>
                  <p 
                    className="text-xl text-gray-600"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updateSectionContent(section.id, { subtitle: e.target.textContent })}
                  >
                    {section.content.subtitle}
                  </p>
                </div>
                <form className="max-w-lg mx-auto">
                  {section.content.fields?.map((field: any, index: number) => (
                    <div key={index} className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {field.label}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          name={field.name}
                          required={field.required}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          rows={4}
                        />
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          required={field.required}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      )}
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold"
                  >
                    {section.content.submitText}
                  </button>
                </form>
              </div>
            </div>
          </div>
        );

      case 'social':
        return (
          <div style={sectionStyle}>
            <div className="container mx-auto px-4 text-center">
              <h2 
                className="text-3xl font-bold mb-4"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => updateSectionContent(section.id, { title: e.target.textContent })}
              >
                {section.content.title}
              </h2>
              <p 
                className="text-xl mb-8"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => updateSectionContent(section.id, { subtitle: e.target.textContent })}
              >
                {section.content.subtitle}
              </p>
              <div className="flex justify-center gap-6">
                {section.content.socialLinks?.map((link: any, index: number) => (
                  <a
                    key={index}
                    href={link.url}
                    className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors"
                  >
                    <span className="text-2xl">{link.platform[0].toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        );

      case 'team':
        return (
          <div style={sectionStyle}>
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 
                  className="text-3xl font-bold mb-4"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateSectionContent(section.id, { title: e.target.textContent })}
                >
                  {section.content.title}
                </h2>
                <p 
                  className="text-xl text-gray-600"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateSectionContent(section.id, { subtitle: e.target.textContent })}
                >
                  {section.content.subtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {section.content.members?.map((member: any, index: number) => (
                  <div key={index} className="text-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 
                      className="text-xl font-semibold mb-2"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        const updatedMembers = [...section.content.members];
                        updatedMembers[index].name = e.target.textContent;
                        updateSectionContent(section.id, { members: updatedMembers });
                      }}
                    >
                      {member.name}
                    </h3>
                    <p 
                      className="text-blue-600 font-medium mb-3"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        const updatedMembers = [...section.content.members];
                        updatedMembers[index].role = e.target.textContent;
                        updateSectionContent(section.id, { members: updatedMembers });
                      }}
                    >
                      {member.role}
                    </p>
                    <p 
                      className="text-gray-600"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        const updatedMembers = [...section.content.members];
                        updatedMembers[index].bio = e.target.textContent;
                        updateSectionContent(section.id, { members: updatedMembers });
                      }}
                    >
                      {member.bio}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div style={sectionStyle} className="p-8 text-center">
            <p className="text-gray-500">Unknown section type: {section.subtype}</p>
          </div>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading website...</p>
        </div>
      </div>
    );
  }

  if (!website) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Website not found</p>
          <Button onClick={() => navigate('/dashboard')} className="mt-4">
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/dashboard')}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back to Dashboard
            </Button>
            <div>
              <h1 className="text-xl font-semibold">{website.name}</h1>
              <p className="text-sm text-gray-500">
                Page: {website.pages[currentPage]?.name || 'Untitled'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'desktop' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('desktop')}
              >
                <Monitor className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'mobile' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('mobile')}
              >
                <Smartphone className="h-4 w-4" />
              </Button>
            </div>
            
            <Button onClick={saveWebsite} disabled={isSaving}>
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-73px)]">
        <div className="w-80 bg-white border-r overflow-y-auto">
          <Tabs value={activePanel} onValueChange={(value) => setActivePanel(value as any)}>
            <TabsList className="grid w-full grid-cols-3 m-4">
              <TabsTrigger value="blocks">Blocks</TabsTrigger>
              <TabsTrigger value="customize">Customize</TabsTrigger>
              <TabsTrigger value="theme">Theme</TabsTrigger>
            </TabsList>
            
            <TabsContent value="blocks" className="p-4">
              <div className="space-y-4">
                <Button
                  onClick={() => setIsBlockModalOpen(true)}
                  className="w-full"
                  size="lg"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Insert Section
                </Button>
                
                <div className="text-sm text-gray-600">
                  <p className="font-medium mb-2">Section Categories:</p>
                  <ul className="space-y-1">
                    <li>🏗️ Structure - Headers, banners, layouts</li>
                    <li>⭐ Features - CTAs, testimonials, pricing</li>
                    <li>🔄 Dynamic - Forms, products, embeds</li>
                    <li>📦 Inner - Social, team, contact info</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="customize" className="p-4">
              <CustomizePanel 
                selectedSection={getSelectedSection()}
                onUpdateStyles={updateSectionStyles}
              />
            </TabsContent>
            
            <TabsContent value="theme" className="p-4">
              <ThemePanel website={website} setWebsite={setWebsite} />
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex-1 p-6 overflow-auto">
          <DroppableCanvas />
        </div>
      </div>

      <BlockInsertModal
        isOpen={isBlockModalOpen}
        onClose={() => setIsBlockModalOpen(false)}
        onInsertSection={insertSection}
      />
    </div>
  );
};

const CustomizePanel = ({ selectedSection, onUpdateStyles }: {
  selectedSection: Section | null;
  onUpdateStyles: (sectionId: string, styles: Partial<React.CSSProperties>) => void;
}) => {
  if (!selectedSection) {
    return (
      <div className="text-center text-gray-500 py-8">
        <Settings className="h-12 w-12 mx-auto mb-4 text-gray-400" />
        <p>Select a section to customize</p>
      </div>
    );
  }

  const handleStyleUpdate = (property: string, value: string) => {
    onUpdateStyles(selectedSection.id, { [property]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium mb-3">Background</h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="bg-color">Background Color</Label>
            <Input
              id="bg-color"
              type="color"
              value={selectedSection.styles.backgroundColor as string || '#ffffff'}
              onChange={(e) => handleStyleUpdate('backgroundColor', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-medium mb-3">Spacing</h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="padding">Padding</Label>
            <Input
              id="padding"
              placeholder="e.g., 60px 20px"
              value={selectedSection.styles.padding as string || ''}
              onChange={(e) => handleStyleUpdate('padding', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-medium mb-3">Text</h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="text-color">Text Color</Label>
            <Input
              id="text-color"
              type="color"
              value={selectedSection.styles.color as string || '#000000'}
              onChange={(e) => handleStyleUpdate('color', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="text-align">Text Alignment</Label>
            <Select
              value={selectedSection.styles.textAlign as string || 'left'}
              onValueChange={(value) => handleStyleUpdate('textAlign', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="right">Right</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
};

const ThemePanel = ({ website, setWebsite }: {
  website: Website;
  setWebsite: (website: Website) => void;
}) => {
  const updateTheme = (property: string, value: string) => {
    const updatedWebsite = {
      ...website,
      theme: {
        ...website.theme,
        [property]: value
      }
    };
    setWebsite(updatedWebsite);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium mb-3">Colors</h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="primary-color">Primary Color</Label>
            <Input
              id="primary-color"
              type="color"
              value={website.theme.primaryColor}
              onChange={(e) => updateTheme('primaryColor', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="secondary-color">Secondary Color</Label>
            <Input
              id="secondary-color"
              type="color"
              value={website.theme.secondaryColor}
              onChange={(e) => updateTheme('secondaryColor', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-medium mb-3">Typography</h3>
        <div>
          <Label htmlFor="font-family">Font Family</Label>
          <Select
            value={website.theme.fontFamily}
            onValueChange={(value) => updateTheme('fontFamily', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Inter">Inter</SelectItem>
              <SelectItem value="Roboto">Roboto</SelectItem>
              <SelectItem value="Open Sans">Open Sans</SelectItem>
              <SelectItem value="Lato">Lato</SelectItem>
              <SelectItem value="Montserrat">Montserrat</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default WebsiteBuilder;
