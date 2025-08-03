import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { websiteAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';
import { 
  Save, 
  Eye, 
  Smartphone, 
  Monitor, 
  ArrowLeft, 
  Type, 
  Image, 
  Square, 
  MousePointer,
  Trash2,
} from 'lucide-react';

interface Block {
  id: string;
  type: 'text' | 'image' | 'button' | 'container';
  content: any;
  styles: React.CSSProperties;
  position: { x: number; y: number };
}

interface Website {
  _id: string;
  name: string;
  domain: string;
  pages: Array<{
    name: string;
    slug: string;
    content: { blocks: Block[] };
    isHomePage: boolean;
  }>;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
  isPublished: boolean;
}

const WebsiteBuilder = () => {
  const { websiteId } = useParams<{ websiteId: string }>();
  const navigate = useNavigate();
  const { } = useAuth();
  const [website, setWebsite] = useState<Website | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadWebsite();
  }, [websiteId]);

  const loadWebsite = async () => {
    if (!websiteId) return;
    
    try {
      const response = await websiteAPI.getWebsite(websiteId);
      setWebsite(response.website);
    } catch (error: any) {
      toast.error('Failed to load website');
      navigate('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const saveWebsite = async () => {
    if (!website || !websiteId) return;
    
    setIsSaving(true);
    try {
      await websiteAPI.updateWebsite(websiteId, {
        pages: website.pages,
        theme: website.theme
      });
      toast.success('Website saved successfully!');
    } catch (error: any) {
      toast.error('Failed to save website');
    } finally {
      setIsSaving(false);
    }
  };

  const addBlock = (type: Block['type']) => {
    if (!website) return;

    const newBlock: Block = {
      id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      content: getDefaultContent(type),
      styles: getDefaultStyles(type),
      position: { x: 50, y: 50 }
    };

    const updatedWebsite = { ...website };
    updatedWebsite.pages[currentPage].content.blocks.push(newBlock);
    setWebsite(updatedWebsite);
  };

  const getDefaultContent = (type: Block['type']) => {
    switch (type) {
      case 'text':
        return { text: 'Click to edit text', tag: 'p' };
      case 'image':
        return { src: 'https://via.placeholder.com/400x200', alt: 'Placeholder image' };
      case 'button':
        return { text: 'Click me', link: '#' };
      case 'container':
        return { children: [] };
      default:
        return {};
    }
  };

  const getDefaultStyles = (type: Block['type']): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      position: 'absolute',
      cursor: 'pointer'
    };

    switch (type) {
      case 'text':
        return {
          ...baseStyles,
          fontSize: '16px',
          color: '#000000',
          fontFamily: 'Inter, sans-serif',
          padding: '8px',
          minWidth: '100px'
        };
      case 'image':
        return {
          ...baseStyles,
          width: '200px',
          height: 'auto'
        };
      case 'button':
        return {
          ...baseStyles,
          backgroundColor: '#3b82f6',
          color: '#ffffff',
          padding: '8px 16px',
          borderRadius: '4px',
          border: 'none',
          cursor: 'pointer'
        };
      case 'container':
        return {
          ...baseStyles,
          width: '300px',
          height: '200px',
          border: '2px dashed #d1d5db',
          backgroundColor: '#f9fafb'
        };
      default:
        return baseStyles;
    }
  };

  const updateBlockContent = (blockId: string, newContent: any) => {
    if (!website) return;

    const updatedWebsite = { ...website };
    const block = updatedWebsite.pages[currentPage].content.blocks.find(b => b.id === blockId);
    if (block) {
      block.content = { ...block.content, ...newContent };
      setWebsite(updatedWebsite);
    }
  };


  const deleteBlock = (blockId: string) => {
    if (!website) return;

    const updatedWebsite = { ...website };
    updatedWebsite.pages[currentPage].content.blocks = 
      updatedWebsite.pages[currentPage].content.blocks.filter(b => b.id !== blockId);
    setWebsite(updatedWebsite);
    setSelectedBlock(null);
  };

  const renderBlock = (block: Block) => {
    const isSelected = selectedBlock === block.id;
    const baseClasses = `absolute border-2 ${isSelected ? 'border-blue-500' : 'border-transparent'} hover:border-gray-300`;

    switch (block.type) {
      case 'text':
        const TextTag = block.content.tag as keyof JSX.IntrinsicElements;
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={() => setSelectedBlock(block.id)}
          >
            <TextTag
              contentEditable={isSelected}
              suppressContentEditableWarning={true}
              onBlur={(e) => updateBlockContent(block.id, { text: e.currentTarget.textContent })}
            >
              {block.content.text}
            </TextTag>
            {isSelected && (
              <Button
                size="sm"
                variant="destructive"
                className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteBlock(block.id);
                }}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            )}
          </div>
        );

      case 'image':
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={() => setSelectedBlock(block.id)}
          >
            <img
              src={block.content.src}
              alt={block.content.alt}
              className="max-w-full h-auto"
              onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/400x200?text=Image+Not+Found';
              }}
            />
            {isSelected && (
              <>
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteBlock(block.id);
                  }}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-2">
                  <Input
                    placeholder="Image URL"
                    value={block.content.src}
                    onChange={(e) => updateBlockContent(block.id, { src: e.target.value })}
                    className="mb-2"
                  />
                  <Input
                    placeholder="Alt text"
                    value={block.content.alt}
                    onChange={(e) => updateBlockContent(block.id, { alt: e.target.value })}
                  />
                </div>
              </>
            )}
          </div>
        );

      case 'button':
        return (
          <div
            key={block.id}
            className={baseClasses}
            onClick={() => setSelectedBlock(block.id)}
          >
            <button
              style={block.styles}
              className="px-4 py-2 rounded"
            >
              {block.content.text}
            </button>
            {isSelected && (
              <>
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteBlock(block.id);
                  }}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-2">
                  <Input
                    placeholder="Button text"
                    value={block.content.text}
                    onChange={(e) => updateBlockContent(block.id, { text: e.target.value })}
                    className="mb-2"
                  />
                  <Input
                    placeholder="Link URL"
                    value={block.content.link}
                    onChange={(e) => updateBlockContent(block.id, { link: e.target.value })}
                  />
                </div>
              </>
            )}
          </div>
        );

      default:
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={() => setSelectedBlock(block.id)}
          >
            <div className="p-4 border-2 border-dashed border-gray-300">
              Container Block
            </div>
            {isSelected && (
              <Button
                size="sm"
                variant="destructive"
                className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteBlock(block.id);
                }}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            )}
          </div>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!website) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Website not found</h2>
          <Button onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const currentPageData = website.pages[currentPage];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">{website.name}</h1>
            <Badge variant="secondary">{currentPageData.name}</Badge>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <Button
                size="sm"
                variant={viewMode === 'desktop' ? 'default' : 'ghost'}
                onClick={() => setViewMode('desktop')}
              >
                <Monitor className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'mobile' ? 'default' : 'ghost'}
                onClick={() => setViewMode('mobile')}
              >
                <Smartphone className="w-4 h-4" />
              </Button>
            </div>
            
            <Button variant="outline">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            
            <Button onClick={saveWebsite} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Blocks Panel */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Builder Blocks</h3>
            
            <div className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => addBlock('text')}
              >
                <Type className="w-4 h-4 mr-2" />
                Text Block
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => addBlock('image')}
              >
                <Image className="w-4 h-4 mr-2" />
                Image Block
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => addBlock('button')}
              >
                <MousePointer className="w-4 h-4 mr-2" />
                Button Block
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => addBlock('container')}
              >
                <Square className="w-4 h-4 mr-2" />
                Container Block
              </Button>
            </div>

            <Separator className="my-6" />

            {/* Pages List */}
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-3">Pages</h4>
              <div className="space-y-1">
                {website.pages.map((page, index) => (
                  <Button
                    key={index}
                    variant={currentPage === index ? 'default' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setCurrentPage(index)}
                  >
                    {page.name}
                    {page.isHomePage && <Badge variant="secondary" className="ml-2">Home</Badge>}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Builder Area */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full flex items-center justify-center p-8">
            <div 
              className={`bg-white shadow-lg relative overflow-hidden ${
                viewMode === 'mobile' 
                  ? 'w-80 h-[600px]' 
                  : 'w-full max-w-6xl h-[800px]'
              }`}
              onClick={() => setSelectedBlock(null)}
            >
              {/* Canvas */}
              <div className="relative w-full h-full">
                {currentPageData.content.blocks.map(renderBlock)}
                
                {/* Empty state */}
                {currentPageData.content.blocks.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <Square className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-lg font-medium mb-2">Start building your page</h3>
                      <p className="text-sm">Add blocks from the left panel to get started</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebsiteBuilder;
