import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { websiteAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';
import { 
  DndContext, 
  DragEndEvent, 
  DragStartEvent, 
  useDraggable, 
  useDroppable,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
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
  Heading1,
  List,
  Minus,
  Play,
  FileText,
  Grid,
  MessageSquare,
  DollarSign,
  Star,
  AlignLeft,
} from 'lucide-react';

interface Block {
  id: string;
  type: 'text' | 'image' | 'button' | 'container' | 'heading' | 'paragraph' | 'list' | 'divider' | 'spacer' | 'video' | 'form' | 'gallery' | 'testimonial' | 'pricing' | 'feature';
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
  const [website, setWebsite] = useState<Website | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activePanel, setActivePanel] = useState<'blocks' | 'customize' | 'theme'>('blocks');
  const [draggedBlockType, setDraggedBlockType] = useState<Block['type'] | null>(null);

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


  const getDefaultContent = (type: Block['type']) => {
    switch (type) {
      case 'text':
        return { text: 'Click to edit text', tag: 'p' };
      case 'heading':
        return { text: 'Heading Text', tag: 'h2' };
      case 'paragraph':
        return { text: 'This is a paragraph. Click to edit this text.' };
      case 'image':
        return { src: 'https://via.placeholder.com/400x200', alt: 'Placeholder image' };
      case 'button':
        return { text: 'Click me', link: '#' };
      case 'container':
        return { children: [] };
      case 'list':
        return { items: ['List item 1', 'List item 2', 'List item 3'], type: 'ul' };
      case 'divider':
        return { style: 'solid' };
      case 'spacer':
        return { height: 50 };
      case 'video':
        return { src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: 'Video' };
      case 'form':
        return { fields: [{ type: 'text', label: 'Name', required: true }] };
      case 'gallery':
        return { images: ['https://via.placeholder.com/300x200', 'https://via.placeholder.com/300x200'] };
      case 'testimonial':
        return { text: 'This is a great testimonial!', author: 'John Doe', company: 'Company Inc.' };
      case 'pricing':
        return { title: 'Basic Plan', price: '$9.99', features: ['Feature 1', 'Feature 2'] };
      case 'feature':
        return { title: 'Feature Title', description: 'Feature description goes here.', icon: 'star' };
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
      case 'heading':
        return {
          ...baseStyles,
          fontSize: '32px',
          color: '#000000',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 'bold',
          padding: '8px',
          minWidth: '200px'
        };
      case 'paragraph':
        return {
          ...baseStyles,
          fontSize: '16px',
          color: '#000000',
          fontFamily: 'Inter, sans-serif',
          padding: '8px',
          minWidth: '200px',
          lineHeight: '1.6'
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
      case 'list':
        return {
          ...baseStyles,
          fontSize: '16px',
          color: '#000000',
          fontFamily: 'Inter, sans-serif',
          padding: '8px',
          minWidth: '200px'
        };
      case 'divider':
        return {
          ...baseStyles,
          width: '100%',
          height: '1px',
          backgroundColor: '#d1d5db',
          border: 'none'
        };
      case 'spacer':
        return {
          ...baseStyles,
          width: '100%',
          height: '50px',
          backgroundColor: 'transparent'
        };
      case 'video':
        return {
          ...baseStyles,
          width: '400px',
          height: '225px'
        };
      case 'form':
        return {
          ...baseStyles,
          width: '300px',
          padding: '16px',
          border: '1px solid #d1d5db',
          borderRadius: '4px',
          backgroundColor: '#ffffff'
        };
      case 'gallery':
        return {
          ...baseStyles,
          width: '400px',
          height: '200px'
        };
      case 'testimonial':
        return {
          ...baseStyles,
          width: '300px',
          padding: '16px',
          border: '1px solid #d1d5db',
          borderRadius: '4px',
          backgroundColor: '#f9fafb'
        };
      case 'pricing':
        return {
          ...baseStyles,
          width: '250px',
          padding: '16px',
          border: '1px solid #d1d5db',
          borderRadius: '4px',
          backgroundColor: '#ffffff',
          textAlign: 'center'
        };
      case 'feature':
        return {
          ...baseStyles,
          width: '300px',
          padding: '16px',
          textAlign: 'center'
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

  const handleDragStart = (event: DragStartEvent) => {
    const blockType = event.active.data.current?.type;
    setDraggedBlockType(blockType);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event;
    
    console.log('Drag end event:', { 
      over: over?.id, 
      active: active?.id,
      draggedBlockType,
      activatorEvent: event.activatorEvent 
    });
    
    if (over && over.id === 'canvas-droppable' && draggedBlockType) {
      console.log('Valid drop detected, adding block:', draggedBlockType);
      
      const position = { x: 50, y: 50 };
      
      console.log('Adding block at position:', { x: position.x, y: position.y, type: draggedBlockType });
      addBlockAtPosition(draggedBlockType, position);
    } else {
      console.log('Drop not valid:', { 
        hasOver: !!over, 
        overId: over?.id, 
        hasDraggedBlockType: !!draggedBlockType 
      });
    }
    
    setDraggedBlockType(null);
  };

  const addBlockAtPosition = (type: Block['type'], position: { x: number; y: number }) => {
    if (!website) return;

    const newBlock: Block = {
      id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      content: getDefaultContent(type),
      styles: getDefaultStyles(type),
      position
    };

    const updatedWebsite = { ...website };
    updatedWebsite.pages[currentPage].content.blocks.push(newBlock);
    setWebsite(updatedWebsite);
  };

  const updateBlockStyles = (blockId: string, newStyles: Partial<React.CSSProperties>) => {
    if (!website) return;

    const updatedWebsite = { ...website };
    const block = updatedWebsite.pages[currentPage].content.blocks.find(b => b.id === blockId);
    if (block) {
      block.styles = { ...block.styles, ...newStyles };
      setWebsite(updatedWebsite);
    }
  };

  const getSelectedBlock = () => {
    if (!website || !selectedBlock) return null;
    return website.pages[currentPage].content.blocks.find(b => b.id === selectedBlock);
  };

  const DraggableBlock = ({ category }: { category: typeof blockCategories[0] }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
      id: `draggable-${category.type}`,
      data: { type: category.type }
    });

    const style = transform ? {
      transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      opacity: isDragging ? 0.5 : 1,
    } : undefined;

    const IconComponent = category.icon;

    return (
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className="flex flex-col items-center justify-center p-3 border-2 border-dashed border-gray-300 rounded-lg cursor-grab hover:border-blue-400 hover:bg-blue-50 transition-colors"
      >
        <IconComponent className="w-6 h-6 mb-2 text-gray-600" />
        <span className="text-xs text-gray-700 text-center">{category.label}</span>
      </div>
    );
  };

  const DroppableCanvas = ({ children }: { children: React.ReactNode }) => {
    const { setNodeRef, isOver } = useDroppable({
      id: 'canvas-droppable',
      data: {
        accepts: ['text', 'heading', 'paragraph', 'image', 'button', 'container', 'list', 'divider', 'spacer', 'video', 'form', 'gallery', 'testimonial', 'pricing', 'feature']
      }
    });

    React.useEffect(() => {
      console.log('DroppableCanvas mounted, isOver:', isOver);
    }, [isOver]);

    return (
      <div 
        ref={setNodeRef} 
        className={`relative w-full h-full min-h-[400px] transition-colors ${
          isOver ? 'bg-blue-50 border-2 border-dashed border-blue-400' : 'border-2 border-transparent'
        }`}
        style={{ minHeight: '400px' }}
        data-droppable="true"
        id="canvas-area"
      >
        {children}
      </div>
    );
  };

  const blockCategories = [
    { type: 'text' as const, icon: Type, label: 'Text' },
    { type: 'heading' as const, icon: Heading1, label: 'Heading' },
    { type: 'paragraph' as const, icon: AlignLeft, label: 'Paragraph' },
    { type: 'image' as const, icon: Image, label: 'Image' },
    { type: 'button' as const, icon: MousePointer, label: 'Button' },
    { type: 'container' as const, icon: Square, label: 'Container' },
    { type: 'list' as const, icon: List, label: 'List' },
    { type: 'divider' as const, icon: Minus, label: 'Divider' },
    { type: 'spacer' as const, icon: Square, label: 'Spacer' },
    { type: 'video' as const, icon: Play, label: 'Video' },
    { type: 'form' as const, icon: FileText, label: 'Form' },
    { type: 'gallery' as const, icon: Grid, label: 'Gallery' },
    { type: 'testimonial' as const, icon: MessageSquare, label: 'Testimonial' },
    { type: 'pricing' as const, icon: DollarSign, label: 'Pricing' },
    { type: 'feature' as const, icon: Star, label: 'Feature' },
  ];

  const renderBlock = (block: Block) => {
    const isSelected = selectedBlock === block.id;
    const baseClasses = `absolute border-2 ${isSelected ? 'border-blue-500' : 'border-transparent'} hover:border-gray-300`;

    const renderDeleteButton = () => (
      <Button
        size="sm"
        variant="destructive"
        className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 z-10"
        onClick={(e) => {
          e.stopPropagation();
          deleteBlock(block.id);
        }}
      >
        <Trash2 className="w-3 h-3" />
      </Button>
    );

    switch (block.type) {
      case 'text':
        const TextTag = block.content.tag as keyof JSX.IntrinsicElements;
        return (
          <div
            key={block.id}
            data-block-id={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <TextTag
              contentEditable={isSelected}
              suppressContentEditableWarning={true}
              onBlur={(e) => updateBlockContent(block.id, { text: e.currentTarget.textContent })}
              onClick={(e) => e.stopPropagation()}
            >
              {block.content.text}
            </TextTag>
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'heading':
        const HeadingTag = block.content.tag as keyof JSX.IntrinsicElements;
        return (
          <div
            key={block.id}
            data-block-id={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <HeadingTag
              contentEditable={isSelected}
              suppressContentEditableWarning={true}
              onBlur={(e) => updateBlockContent(block.id, { text: e.currentTarget.textContent })}
              onClick={(e) => e.stopPropagation()}
            >
              {block.content.text}
            </HeadingTag>
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'paragraph':
        return (
          <div
            key={block.id}
            data-block-id={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <p
              contentEditable={isSelected}
              suppressContentEditableWarning={true}
              onBlur={(e) => updateBlockContent(block.id, { text: e.currentTarget.textContent })}
              onClick={(e) => e.stopPropagation()}
            >
              {block.content.text}
            </p>
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'image':
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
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
                {renderDeleteButton()}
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
            data-block-id={block.id}
            className={baseClasses}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <button
              style={block.styles}
              className="px-4 py-2 rounded"
            >
              {block.content.text}
            </button>
            {isSelected && (
              <>
                {renderDeleteButton()}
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

      case 'list':
        const ListTag = block.content.type === 'ol' ? 'ol' : 'ul';
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <ListTag>
              {block.content.items.map((item: string, index: number) => (
                <li key={index}>{item}</li>
              ))}
            </ListTag>
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'divider':
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <hr style={{ ...block.styles, position: 'static' }} />
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'spacer':
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <div className="w-full h-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center">
              <span className="text-gray-500 text-sm">Spacer</span>
            </div>
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'video':
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <iframe
              src={block.content.src}
              title={block.content.title}
              className="w-full h-full"
              frameBorder="0"
              allowFullScreen
            />
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'testimonial':
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <div className="p-4">
              <p className="italic mb-2">"{block.content.text}"</p>
              <div className="text-sm">
                <strong>{block.content.author}</strong>
                {block.content.company && <span className="text-gray-600"> - {block.content.company}</span>}
              </div>
            </div>
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'pricing':
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <div className="p-4">
              <h3 className="text-lg font-bold mb-2">{block.content.title}</h3>
              <div className="text-2xl font-bold mb-4">{block.content.price}</div>
              <ul className="space-y-1">
                {block.content.features.map((feature: string, index: number) => (
                  <li key={index} className="text-sm">✓ {feature}</li>
                ))}
              </ul>
            </div>
            {isSelected && renderDeleteButton()}
          </div>
        );

      case 'feature':
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <div className="p-4">
              <Star className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
              <h3 className="text-lg font-bold mb-2">{block.content.title}</h3>
              <p className="text-sm text-gray-600">{block.content.description}</p>
            </div>
            {isSelected && renderDeleteButton()}
          </div>
        );

      default:
        return (
          <div
            key={block.id}
            className={baseClasses}
            style={block.styles}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBlock(block.id);
            }}
          >
            <div className="p-4 border-2 border-dashed border-gray-300">
              Container Block
            </div>
            {isSelected && renderDeleteButton()}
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

      <DndContext 
        sensors={sensors}
        onDragStart={handleDragStart} 
        onDragEnd={handleDragEnd}
        data-dnd-context="true"
      >
        <div className="flex h-[calc(100vh-73px)]">
          {/* Three-Panel Interface */}
          <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
            <Tabs value={activePanel} onValueChange={(value) => setActivePanel(value as any)} className="h-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="blocks">Blocks</TabsTrigger>
                <TabsTrigger value="customize">Customize</TabsTrigger>
                <TabsTrigger value="theme">Theme</TabsTrigger>
              </TabsList>
              
              <TabsContent value="blocks" className="p-4 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {blockCategories.map((category) => (
                      <DraggableBlock key={category.type} category={category} />
                    ))}
                  </div>
                </div>

                <Separator />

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
              </TabsContent>
              
              <TabsContent value="customize" className="p-4 space-y-4">
                {selectedBlock && getSelectedBlock() ? (
                  <CustomizePanel 
                    block={getSelectedBlock()!} 
                    onUpdateStyles={updateBlockStyles}
                  />
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <Square className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                    <p>Select a block to customize</p>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="theme" className="p-4 space-y-4">
                <ThemePanel />
              </TabsContent>
            </Tabs>
          </div>

          {/* Builder Area */}
          <div className="flex-1 overflow-hidden">
            <div className="h-full flex items-center justify-center p-8">
              <div 
                id="canvas-area"
                className={`bg-white shadow-lg relative overflow-hidden ${
                  viewMode === 'mobile' 
                    ? 'w-80 h-[600px]' 
                    : 'w-full max-w-6xl h-[800px]'
                }`}
                onClick={() => setSelectedBlock(null)}
              >
                {/* Canvas */}
                <DroppableCanvas>
                  <div className="relative w-full h-full">
                    {currentPageData.content.blocks.map(renderBlock)}
                    
                    {/* Empty state */}
                    {currentPageData.content.blocks.length === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center text-gray-500">
                          <Square className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                          <h3 className="text-lg font-medium mb-2">Start building your page</h3>
                          <p className="text-sm">Drag blocks from the left panel to get started</p>
                        </div>
                      </div>
                    )}
                  </div>
                </DroppableCanvas>
              </div>
            </div>
          </div>
        </div>
      </DndContext>
    </div>
  );
};

const CustomizePanel = ({ block, onUpdateStyles }: { block: Block; onUpdateStyles: (blockId: string, styles: Partial<React.CSSProperties>) => void }) => {
  const [backgroundColor, setBackgroundColor] = useState(block.styles.backgroundColor || '');
  const [paddingLeft, setPaddingLeft] = useState(parseInt(String(block.styles.paddingLeft)) || 0);
  const [paddingRight, setPaddingRight] = useState(parseInt(String(block.styles.paddingRight)) || 0);
  const [paddingTop, setPaddingTop] = useState(parseInt(String(block.styles.paddingTop)) || 0);
  const [paddingBottom, setPaddingBottom] = useState(parseInt(String(block.styles.paddingBottom)) || 0);
  const [borderRadius, setBorderRadius] = useState(parseInt(String(block.styles.borderRadius)) || 0);
  const [width, setWidth] = useState(parseInt(String(block.styles.width)) || 0);
  const [height, setHeight] = useState(parseInt(String(block.styles.height)) || 0);

  const handleStyleUpdate = (styles: Partial<React.CSSProperties>) => {
    onUpdateStyles(block.id, styles);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Customize</h3>
      
      <div>
        <Label>Background</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={backgroundColor}
            onChange={(e) => {
              setBackgroundColor(e.target.value);
              handleStyleUpdate({ backgroundColor: e.target.value });
            }}
            className="w-16 h-8"
          />
          <Select value="basic">
            <SelectTrigger>
              <SelectValue placeholder="Basic" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="basic">Basic</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label>Padding</Label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="padding-left" className="text-xs">Left</Label>
            <Input
              id="padding-left"
              type="number"
              value={paddingLeft}
              onChange={(e) => {
                setPaddingLeft(parseInt(e.target.value));
                handleStyleUpdate({ paddingLeft: `${e.target.value}px` });
              }}
            />
          </div>
          <div>
            <Label htmlFor="padding-right" className="text-xs">Right</Label>
            <Input
              id="padding-right"
              type="number"
              value={paddingRight}
              onChange={(e) => {
                setPaddingRight(parseInt(e.target.value));
                handleStyleUpdate({ paddingRight: `${e.target.value}px` });
              }}
            />
          </div>
          <div>
            <Label htmlFor="padding-top" className="text-xs">Top</Label>
            <Input
              id="padding-top"
              type="number"
              value={paddingTop}
              onChange={(e) => {
                setPaddingTop(parseInt(e.target.value));
                handleStyleUpdate({ paddingTop: `${e.target.value}px` });
              }}
            />
          </div>
          <div>
            <Label htmlFor="padding-bottom" className="text-xs">Bottom</Label>
            <Input
              id="padding-bottom"
              type="number"
              value={paddingBottom}
              onChange={(e) => {
                setPaddingBottom(parseInt(e.target.value));
                handleStyleUpdate({ paddingBottom: `${e.target.value}px` });
              }}
            />
          </div>
        </div>
      </div>

      <div>
        <Label>Border</Label>
        <div className="flex gap-2">
          <Select value="none">
            <SelectTrigger>
              <SelectValue placeholder="None" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="solid">Solid</SelectItem>
              <SelectItem value="dashed">Dashed</SelectItem>
            </SelectContent>
          </Select>
          <Input placeholder="Weight" type="number" />
        </div>
      </div>

      <div>
        <Label>Round Corner</Label>
        <Input
          type="number"
          value={borderRadius}
          onChange={(e) => {
            setBorderRadius(parseInt(e.target.value));
            handleStyleUpdate({ borderRadius: `${e.target.value}px` });
          }}
        />
      </div>

      <div>
        <Label>Height</Label>
        <Input
          type="number"
          value={height}
          onChange={(e) => {
            setHeight(parseInt(e.target.value));
            handleStyleUpdate({ height: `${e.target.value}px` });
          }}
        />
      </div>

      <div>
        <Label>Width</Label>
        <Input
          type="number"
          value={width}
          onChange={(e) => {
            setWidth(parseInt(e.target.value));
            handleStyleUpdate({ width: `${e.target.value}px` });
          }}
        />
      </div>
    </div>
  );
};

const ThemePanel = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Theme</h3>
      
      <div>
        <h4 className="font-medium mb-3">Paragraph</h4>
        <div className="space-y-2">
          <div>
            <Label>Font Size</Label>
            <Input type="number" defaultValue="16" />
          </div>
          <div>
            <Label>Font Family</Label>
            <Select value="inter">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inter">Inter</SelectItem>
                <SelectItem value="arial">Arial</SelectItem>
                <SelectItem value="helvetica">Helvetica</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Line Height</Label>
            <Input type="number" defaultValue="1.6" step="0.1" />
          </div>
          <div>
            <Label>Margins</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">Left</Label>
                <Input type="number" defaultValue="0" />
              </div>
              <div>
                <Label className="text-xs">Right</Label>
                <Input type="number" defaultValue="0" />
              </div>
              <div>
                <Label className="text-xs">Top</Label>
                <Input type="number" defaultValue="0" />
              </div>
              <div>
                <Label className="text-xs">Bottom</Label>
                <Input type="number" defaultValue="16" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="font-medium mb-3">Headings</h4>
        <div className="space-y-2">
          <div>
            <Label>Font Size</Label>
            <Input type="number" defaultValue="32" />
          </div>
          <div>
            <Label>Font Family</Label>
            <Select value="inter">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inter">Inter</SelectItem>
                <SelectItem value="arial">Arial</SelectItem>
                <SelectItem value="helvetica">Helvetica</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Line Height</Label>
            <Input type="number" defaultValue="1.2" step="0.1" />
          </div>
          <div>
            <Label>Margins</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">Left</Label>
                <Input type="number" defaultValue="0" />
              </div>
              <div>
                <Label className="text-xs">Right</Label>
                <Input type="number" defaultValue="0" />
              </div>
              <div>
                <Label className="text-xs">Top</Label>
                <Input type="number" defaultValue="0" />
              </div>
              <div>
                <Label className="text-xs">Bottom</Label>
                <Input type="number" defaultValue="24" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="font-medium mb-3">Buttons</h4>
        <div className="space-y-2">
          <div>
            <Label>Style</Label>
            <Select value="fill">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fill">Fill</SelectItem>
                <SelectItem value="outline">Outline</SelectItem>
                <SelectItem value="ghost">Ghost</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Padding</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">Left</Label>
                <Input type="number" defaultValue="16" />
              </div>
              <div>
                <Label className="text-xs">Right</Label>
                <Input type="number" defaultValue="16" />
              </div>
              <div>
                <Label className="text-xs">Top</Label>
                <Input type="number" defaultValue="8" />
              </div>
              <div>
                <Label className="text-xs">Bottom</Label>
                <Input type="number" defaultValue="8" />
              </div>
            </div>
          </div>
          <div>
            <Label>Font Size</Label>
            <Input type="number" defaultValue="16" />
          </div>
          <div>
            <Label>Round Corner</Label>
            <Input type="number" defaultValue="4" />
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="font-medium mb-3">Links</h4>
        <div>
          <Label>Underline</Label>
          <Select value="no-underline">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="no-underline">No Underline</SelectItem>
              <SelectItem value="underline">Underline</SelectItem>
              <SelectItem value="hover-underline">Hover Underline</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default WebsiteBuilder;
