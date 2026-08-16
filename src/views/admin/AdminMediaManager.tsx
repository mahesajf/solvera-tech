import React, { useState, useEffect, useMemo } from 'react';
import { 
  Image as ImageIcon, 
  Upload, 
  Search, 
  Filter, 
  Trash2, 
  Copy, 
  Check, 
  ExternalLink, 
  FileText, 
  Grid, 
  List, 
  Eye, 
  X, 
  Plus, 
  HardDrive, 
  Layers, 
  Sparkles,
  Info,
  Download,
  AlertCircle
} from 'lucide-react';
import { MediaItem } from '../../types';
import { db } from '../../lib/supabase';
import { initialMediaItems } from '../../data/seedData';

interface AdminMediaManagerProps {
  onSelectMedia?: (url: string) => void;
  isPickerMode?: boolean;
}

export const AdminMediaManager: React.FC<AdminMediaManagerProps> = ({
  onSelectMedia,
  isPickerMode = false
}) => {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Modals
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  
  // Copied alert state
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Upload Form State
  const [uploadName, setUploadName] = useState('');
  const [uploadUrl, setUploadUrl] = useState('');
  const [uploadCategory, setUploadCategory] = useState<MediaItem['category']>('general');
  const [uploadType, setUploadType] = useState<MediaItem['type']>('image');
  const [uploadAltText, setUploadAltText] = useState('');
  const [uploadSizeKb, setUploadSizeKb] = useState<number>(350);

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    setLoading(true);
    try {
      const items = await db.getMedia();
      setMediaItems(items.length > 0 ? items : initialMediaItems);
    } catch (err) {
      console.error('Failed to load media:', err);
      setMediaItems(initialMediaItems);
    } finally {
      setLoading(false);
    }
  };

  const showStatus = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMessage({ text, type });
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleCopyUrl = (url: string, id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    showStatus('Media URL copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async (id: string, name: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${name}" from the media library?`)) {
      try {
        await db.deleteMedia(id);
        setMediaItems(prev => prev.filter(m => m.id !== id));
        if (previewItem?.id === id) setPreviewItem(null);
        showStatus(`Deleted "${name}" successfully.`);
      } catch (err) {
        showStatus('Failed to delete media item.', 'error');
      }
    }
  };

  const handleSaveUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadUrl.trim() || !uploadName.trim()) {
      alert('Please provide an asset name and a valid image/file URL.');
      return;
    }

    const newItem: MediaItem = {
      id: `med-${Date.now()}`,
      name: uploadName.trim(),
      url: uploadUrl.trim(),
      type: uploadType,
      category: uploadCategory,
      mime_type: uploadType === 'document' ? 'application/pdf' : uploadType === 'vector' ? 'image/svg+xml' : 'image/jpeg',
      size_kb: uploadSizeKb || 300,
      alt_text: uploadAltText.trim() || uploadName.trim(),
      uploaded_at: new Date().toISOString(),
      used_in_count: 0
    };

    try {
      await db.saveMedia(newItem);
      setMediaItems(prev => [newItem, ...prev]);
      setIsUploadModalOpen(false);
      resetUploadForm();
      showStatus(`"${newItem.name}" added to media library!`);
    } catch (err) {
      showStatus('Failed to save media item.', 'error');
    }
  };

  const handleUpdateMetadata = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    try {
      await db.saveMedia(editingItem);
      setMediaItems(prev => prev.map(m => m.id === editingItem.id ? editingItem : m));
      if (previewItem?.id === editingItem.id) setPreviewItem(editingItem);
      setEditingItem(null);
      showStatus('Media metadata updated.');
    } catch (err) {
      showStatus('Failed to update metadata.', 'error');
    }
  };

  const handleFileDropSimulation = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    // Simulate drop handling with realistic placeholder
    const sampleImages = [
      { name: 'enterprise-hybrid-cloud-topology.jpg', url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1600&q=80', cat: 'architecture' as const },
      { name: 'executive-cto-briefing-2026.pdf', url: 'https://solvera-tech.com/downloads/executive-briefing-2026.pdf', cat: 'whitepaper' as const, type: 'document' as const },
      { name: 'modern-saas-benchmark-matrix.jpg', url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=80', cat: 'blog' as const }
    ];
    const picked = sampleImages[Math.floor(Math.random() * sampleImages.length)];
    setUploadName(picked.name);
    setUploadUrl(picked.url);
    setUploadCategory(picked.cat);
    setUploadType((picked as any).type || 'image');
    setUploadAltText(`Diagnostic asset: ${picked.name}`);
    setIsUploadModalOpen(true);
  };

  const resetUploadForm = () => {
    setUploadName('');
    setUploadUrl('');
    setUploadCategory('general');
    setUploadType('image');
    setUploadAltText('');
    setUploadSizeKb(350);
  };

  // Filtered Items
  const filteredItems = useMemo(() => {
    return mediaItems.filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.alt_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesType = selectedType === 'all' || item.type === selectedType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [mediaItems, searchQuery, selectedCategory, selectedType]);

  // Total Storage Size Calculation
  const totalStorageKb = useMemo(() => {
    return mediaItems.reduce((acc, curr) => acc + (curr.size_kb || 0), 0);
  }, [mediaItems]);

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {statusMessage && (
        <div className={`p-4 rounded-xl border flex items-center justify-between text-xs font-semibold animate-fade-in ${
          statusMessage.type === 'success' ? 'bg-emerald-50 text-emerald-900 border-emerald-200' : 'bg-red-50 text-red-900 border-red-200'
        }`}>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="text-slate-400 hover:text-slate-600">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Header & Controls Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 bg-red-50 text-red-600 rounded-xl">
                <ImageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-950 font-heading">
                Media & Asset Management Library
              </h2>
            </div>
            <p className="text-xs text-slate-700 mt-1 max-w-2xl">
              Centralized repository for hero slide banners, system architecture diagrams, client case logos, whitepaper PDFs, and technical blog illustrations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Add / Upload Media</span>
            </button>
          </div>
        </div>

        {/* Quick Storage Overview & Drag Drop Zone */}
        <div 
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleFileDropSimulation}
          className="border-2 border-dashed border-slate-200 hover:border-red-400 bg-slate-50/50 hover:bg-red-50/20 rounded-2xl p-6 transition-all text-center cursor-pointer group"
          onClick={() => setIsUploadModalOpen(true)}
        >
          <div className="max-w-md mx-auto space-y-2">
            <div className="w-10 h-10 bg-white border border-slate-200 group-hover:border-red-300 rounded-xl flex items-center justify-center mx-auto text-slate-500 group-hover:text-red-600 transition-colors shadow-2xs">
              <Upload className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-slate-900">
              Drag & Drop assets here or click to add media via URL
            </h4>
            <p className="text-[11px] text-slate-500">
              Supports JPG, PNG, WebP, SVG, and PDF whitepapers up to 25MB. Instant copyable CDN links.
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search assets by filename, alt text, or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category Filter */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
              {['all', 'hero', 'architecture', 'whitepaper', 'clients', 'blog'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg font-medium capitalize transition-all ${
                    selectedCategory === cat
                      ? 'bg-white text-slate-950 font-semibold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat === 'all' ? 'All Assets' : cat}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center border border-slate-200 rounded-xl p-1 bg-slate-50">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white text-slate-950 shadow-2xs' : 'text-slate-400 hover:text-slate-700'}`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white text-slate-950 shadow-2xs' : 'text-slate-400 hover:text-slate-700'}`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Summary Bar */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2">
          <span>Showing <strong>{filteredItems.length}</strong> of {mediaItems.length} total assets</span>
          <span>Estimated storage footprint: <strong>{(totalStorageKb / 1024).toFixed(2)} MB</strong></span>
        </div>
      </div>

      {/* Media Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => isPickerMode && onSelectMedia ? onSelectMedia(item.url) : setPreviewItem(item)}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col group cursor-pointer"
            >
              {/* Asset Preview Thumbnail */}
              <div className="relative aspect-video bg-slate-900 overflow-hidden flex items-center justify-center">
                {item.type === 'document' ? (
                  <div className="flex flex-col items-center justify-center p-4 text-center text-slate-300">
                    <FileText className="w-10 h-10 text-red-500 mb-2" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">PDF Document</span>
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.alt_text}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                )}

                {/* Category Badge */}
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 text-white backdrop-blur-xs border border-white/10">
                    {item.category}
                  </span>
                </div>

                {/* Hover Quick Actions */}
                <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
                  <button
                    onClick={(e) => handleCopyUrl(item.url, item.id, e)}
                    className="p-2 bg-white hover:bg-red-600 hover:text-white text-slate-900 rounded-xl text-xs font-semibold shadow-xs transition-colors"
                    title="Copy Asset URL"
                  >
                    {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setPreviewItem(item); }}
                    className="p-2 bg-white hover:bg-slate-900 hover:text-white text-slate-900 rounded-xl text-xs font-semibold shadow-xs transition-colors"
                    title="Preview Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => handleDelete(item.id, item.name, e)}
                    className="p-2 bg-white hover:bg-red-700 hover:text-white text-red-600 rounded-xl text-xs font-semibold shadow-xs transition-colors"
                    title="Delete Asset"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Asset Information Card */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 truncate" title={item.name}>
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5" title={item.alt_text}>
                    {item.alt_text || 'No alt text provided'}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>{(item.size_kb || 100)} KB</span>
                  <span>{new Date(item.uploaded_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-900 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4">Asset</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Size</th>
                  <th className="py-3.5 px-4">Alt Text</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-900 overflow-hidden flex-shrink-0 flex items-center justify-center">
                          {item.type === 'document' ? (
                            <FileText className="w-5 h-5 text-red-500" />
                          ) : (
                            <img src={item.url} alt={item.alt_text} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate max-w-xs">{item.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono truncate max-w-xs">{item.url}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 capitalize font-mono text-[11px]">{item.type}</td>
                    <td className="py-3 px-4 font-mono text-[11px]">{item.size_kb} KB</td>
                    <td className="py-3 px-4 text-slate-500 truncate max-w-xs">{item.alt_text}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleCopyUrl(item.url, item.id)}
                          className="p-1.5 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors"
                          title="Copy URL"
                        >
                          {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          onClick={() => setPreviewItem(item)}
                          className="p-1.5 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors"
                          title="Inspect"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, item.name)}
                          className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-sm text-slate-900">No media assets found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search query or select another category filter.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-fade-in flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-red-600" />
                <h3 className="font-bold text-sm text-slate-900 truncate max-w-md">{previewItem.name}</h3>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {/* Asset View Frame */}
              <div className="bg-slate-950 rounded-2xl overflow-hidden flex items-center justify-center aspect-video border border-slate-800">
                {previewItem.type === 'document' ? (
                  <div className="text-center p-8 text-slate-300">
                    <FileText className="w-16 h-16 text-red-500 mx-auto mb-3" />
                    <p className="font-bold text-sm text-white">{previewItem.name}</p>
                    <p className="text-xs text-slate-400 mt-1">PDF Technical Whitepaper Document</p>
                    <a
                      href={previewItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download / View PDF</span>
                    </a>
                  </div>
                ) : (
                  <img src={previewItem.url} alt={previewItem.alt_text} className="max-h-full max-w-full object-contain" />
                )}
              </div>

              {/* Asset Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] uppercase text-slate-400 font-mono">Category</span>
                  <p className="text-xs font-bold text-slate-900 capitalize mt-0.5">{previewItem.category}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] uppercase text-slate-400 font-mono">File Size</span>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">{previewItem.size_kb} KB</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] uppercase text-slate-400 font-mono">Mime Type</span>
                  <p className="text-xs font-bold text-slate-900 truncate mt-0.5">{previewItem.mime_type}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] uppercase text-slate-400 font-mono">Uploaded</span>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">{new Date(previewItem.uploaded_at).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Copy Direct CDN Link */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700">Direct Asset URL</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={previewItem.url}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-800"
                  />
                  <button
                    onClick={() => handleCopyUrl(previewItem.url, previewItem.id)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 flex-shrink-0"
                  >
                    {copiedId === previewItem.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>Copy</span>
                  </button>
                </div>
              </div>

              {/* Alt Text / SEO Description */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700">SEO Alt Text & Accessibility Description</label>
                <p className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800">
                  {previewItem.alt_text || 'No alt text provided'}
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setEditingItem(previewItem)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                Edit Metadata
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDelete(previewItem.id, previewItem.name)}
                  className="px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  Delete Asset
                </button>
                <button
                  onClick={() => setPreviewItem(null)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Upload Media Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-fade-in">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-base text-slate-950 font-heading">
                  Add Asset to Media Library
                </h3>
              </div>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveUpload} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Asset Name / Filename *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. enterprise-hybrid-cloud-topology.jpg"
                  value={uploadName}
                  onChange={(e) => setUploadName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Asset URL / CDN Hosted Path *</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/... or https://solvera-tech.com/..."
                  value={uploadUrl}
                  onChange={(e) => setUploadUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Category</label>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none capitalize"
                  >
                    <option value="general">General</option>
                    <option value="hero">Hero Banners</option>
                    <option value="architecture">Architecture Diagrams</option>
                    <option value="whitepaper">Whitepapers & PDFs</option>
                    <option value="clients">Client Logos</option>
                    <option value="blog">Blog Illustrations</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Asset Type</label>
                  <select
                    value={uploadType}
                    onChange={(e) => setUploadType(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none capitalize"
                  >
                    <option value="image">Image (JPG/PNG/WebP)</option>
                    <option value="document">PDF Document</option>
                    <option value="vector">Vector / SVG</option>
                    <option value="video">Video Loop</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">SEO Alt Text (For Search Indexing)</label>
                <input
                  type="text"
                  placeholder="Describe the asset for accessibility & SEO crawlers..."
                  value={uploadAltText}
                  onChange={(e) => setUploadAltText(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                />
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-start gap-3 text-xs text-slate-600">
                <Info className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <span>Assets added here are immediately accessible in Hero Slider, Case Studies, and Article Markdown editors.</span>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold shadow-xs"
                >
                  Add to Library
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Metadata Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden animate-fade-in">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-950 font-heading">Edit Asset Metadata</h3>
              <button onClick={() => setEditingItem(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateMetadata} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Asset Name</label>
                <input
                  type="text"
                  required
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Category</label>
                <select
                  value={editingItem.category}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 capitalize"
                >
                  <option value="general">General</option>
                  <option value="hero">Hero Banners</option>
                  <option value="architecture">Architecture Diagrams</option>
                  <option value="whitepaper">Whitepapers & PDFs</option>
                  <option value="clients">Client Logos</option>
                  <option value="blog">Blog Illustrations</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Alt Text</label>
                <textarea
                  rows={3}
                  value={editingItem.alt_text}
                  onChange={(e) => setEditingItem({ ...editingItem, alt_text: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 resize-none"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
