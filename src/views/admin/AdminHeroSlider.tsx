import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Eye, 
  EyeOff, 
  MoveUp, 
  MoveDown, 
  Sliders, 
  Sparkles, 
  Check, 
  X,
  ExternalLink,
  Layers,
  ArrowRight
} from 'lucide-react';
import { HeroSlide } from '../../types';
import { db } from '../../lib/supabase';

interface AdminHeroSliderProps {
  onRefreshData?: () => void;
}

export const AdminHeroSlider: React.FC<AdminHeroSliderProps> = ({ onRefreshData }) => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [previewSlide, setPreviewSlide] = useState<HeroSlide | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<HeroSlide>>({});
  const [techTagsInput, setTechTagsInput] = useState('');

  const loadSlides = async () => {
    setLoading(true);
    try {
      const data = await db.getHeroSlides(true);
      setSlides(data);
    } catch (err) {
      console.error('Error loading hero slides:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSlides();
  }, []);

  const handleCreateNew = () => {
    const newSlide: HeroSlide = {
      id: `slide-${Date.now()}`,
      badge: 'Enterprise Architecture',
      title: 'Accelerating Engineering Velocity with',
      highlighted_text: 'zero-downtime systems',
      subtitle: 'We eliminate technical debt and engineer resilient infrastructure with 99.99% SLAs.',
      primary_cta_text: 'Schedule Discovery',
      primary_cta_link: '/contact',
      secondary_cta_text: 'Explore Case Studies',
      secondary_cta_link: '/portfolio',
      bg_gradient: 'from-slate-950 via-slate-900 to-slate-950',
      bg_image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
      tech_tags: ['Kubernetes', 'TypeScript', 'AWS/GCP', 'Terraform'],
      metrics_badge: '99.99% SLA • <0.8s LCP',
      position: slides.length + 1,
      published: true,
    };
    setEditingSlide(newSlide);
    setFormData(newSlide);
    setTechTagsInput(newSlide.tech_tags?.join(', ') || '');
    setIsCreating(true);
  };

  const handleEdit = (slide: HeroSlide) => {
    setEditingSlide(slide);
    setFormData(slide);
    setTechTagsInput(slide.tech_tags?.join(', ') || '');
    setIsCreating(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    const tags = techTagsInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const slideToSave: HeroSlide = {
      id: formData.id || `slide-${Date.now()}`,
      badge: formData.badge || '',
      title: formData.title || '',
      highlighted_text: formData.highlighted_text || '',
      subtitle: formData.subtitle || '',
      primary_cta_text: formData.primary_cta_text || 'Schedule Discovery',
      primary_cta_link: formData.primary_cta_link || '/contact',
      secondary_cta_text: formData.secondary_cta_text || '',
      secondary_cta_link: formData.secondary_cta_link || '',
      bg_gradient: formData.bg_gradient || 'from-slate-950 via-slate-900 to-slate-950',
      bg_image_url: formData.bg_image_url || '',
      tech_tags: tags,
      metrics_badge: formData.metrics_badge || '',
      position: formData.position || slides.length + 1,
      published: formData.published ?? true,
    };

    await db.saveHeroSlide(slideToSave);
    await db.addActivityLog({
      user_email: 'admin@solvera-tech.com',
      user_name: 'Super Administrator',
      action: isCreating ? 'CREATE' : 'UPDATE',
      entity: 'SLIDE',
      details: `${isCreating ? 'Created' : 'Updated'} Hero Slide: "${slideToSave.title}"`,
      status: 'success',
    });

    setEditingSlide(null);
    setIsCreating(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    await loadSlides();
    if (onRefreshData) onRefreshData();
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete slide "${title}"?`)) return;
    await db.deleteHeroSlide(id);
    await db.addActivityLog({
      user_email: 'admin@solvera-tech.com',
      user_name: 'Super Administrator',
      action: 'DELETE',
      entity: 'SLIDE',
      details: `Deleted Hero Slide: "${title}"`,
      status: 'warning',
    });
    await loadSlides();
    if (onRefreshData) onRefreshData();
  };

  const handleTogglePublish = async (slide: HeroSlide) => {
    const updated = { ...slide, published: !slide.published };
    await db.saveHeroSlide(updated);
    await loadSlides();
    if (onRefreshData) onRefreshData();
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === slides.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const newSlides = [...slides];
    const temp = newSlides[index];
    newSlides[index] = newSlides[targetIndex];
    newSlides[targetIndex] = temp;

    await db.reorderHeroSlides(newSlides);
    await loadSlides();
    if (onRefreshData) onRefreshData();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-red-600 font-bold">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Banner Engine</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-950 font-heading">
            Hero Slider Manager
          </h2>
          <p className="text-sm text-slate-600">
            Customize multi-slide carousel on homepage with custom headlines, background visuals, tech pills, and action triggers.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md transition-all active:scale-[0.98] self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Slide</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span className="font-semibold">Hero slide saved successfully and synced with live homepage!</span>
        </div>
      )}

      {/* Editor Modal / Form */}
      {editingSlide && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 font-heading">
                {isCreating ? 'Create New Hero Slide' : `Edit Slide: ${editingSlide.title}`}
              </h3>
              <p className="text-xs text-slate-500">
                Configure headline, CTA buttons, highlighted keywords, and background image.
              </p>
            </div>
            <button
              onClick={() => setEditingSlide(null)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Badge Tag */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Badge Tag / Category
                </label>
                <input
                  type="text"
                  value={formData.badge || ''}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  placeholder="e.g. Enterprise IT Consulting & Resilient Systems"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              {/* Metrics Badge */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Metrics Highlight Pill
                </label>
                <input
                  type="text"
                  value={formData.metrics_badge || ''}
                  onChange={(e) => setFormData({ ...formData, metrics_badge: e.target.value })}
                  placeholder="e.g. 99.99% SLA • <0.8s LCP"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              {/* Main Headline Title */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Main Headline (Prefix) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. We diagnose complex bottlenecks & build"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              {/* Highlighted Text (Red Wavy Accent) */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Highlighted Keyword / Accent Phrase (Rendered in Red)
                </label>
                <input
                  type="text"
                  value={formData.highlighted_text || ''}
                  onChange={(e) => setFormData({ ...formData, highlighted_text: e.target.value })}
                  placeholder="e.g. fault-tolerant web platforms"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-red-600 font-semibold focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              {/* Subtitle / Description */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Subtitle / Mission Statement
                </label>
                <textarea
                  rows={3}
                  value={formData.subtitle || ''}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="e.g. Partnering with engineering leaders to eliminate technical debt..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none leading-relaxed"
                />
              </div>

              {/* Primary CTA */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Primary Button Text
                </label>
                <input
                  type="text"
                  value={formData.primary_cta_text || ''}
                  onChange={(e) => setFormData({ ...formData, primary_cta_text: e.target.value })}
                  placeholder="e.g. Schedule Technical Discovery"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Primary Button Route
                </label>
                <input
                  type="text"
                  value={formData.primary_cta_link || ''}
                  onChange={(e) => setFormData({ ...formData, primary_cta_link: e.target.value })}
                  placeholder="e.g. /contact"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              {/* Secondary CTA */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Secondary Button Text (Optional)
                </label>
                <input
                  type="text"
                  value={formData.secondary_cta_text || ''}
                  onChange={(e) => setFormData({ ...formData, secondary_cta_text: e.target.value })}
                  placeholder="e.g. Explore Case Studies"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Secondary Button Route
                </label>
                <input
                  type="text"
                  value={formData.secondary_cta_link || ''}
                  onChange={(e) => setFormData({ ...formData, secondary_cta_link: e.target.value })}
                  placeholder="e.g. /portfolio"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              {/* Background Image URL */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Background Visual Image URL
                </label>
                <input
                  type="url"
                  value={formData.bg_image_url || ''}
                  onChange={(e) => setFormData({ ...formData, bg_image_url: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              {/* Tech Stack Pills */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Tech Stack Pills (Comma separated)
                </label>
                <input
                  type="text"
                  value={techTagsInput}
                  onChange={(e) => setTechTagsInput(e.target.value)}
                  placeholder="Kubernetes, TypeScript, AWS, Terraform, Redis, Next.js"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                />
              </div>

              {/* Publish Toggle */}
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.published ?? true}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                </label>
                <span className="text-xs font-semibold text-slate-700">
                  {formData.published ? 'Published (Active in Live Slider)' : 'Draft (Hidden from Live Slider)'}
                </span>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingSlide(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md transition-all active:scale-[0.98]"
              >
                <Save className="w-4 h-4" />
                <span>Save Hero Slide</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Slide Cards List */}
      <div className="space-y-4">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`bg-white rounded-2xl border p-5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 ${
              slide.published ? 'border-slate-200 shadow-xs' : 'border-dashed border-slate-300 opacity-60 bg-slate-50'
            }`}
          >
            {/* Position & Thumbnail */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center gap-1">
                <button
                  onClick={() => handleMove(index, 'up')}
                  disabled={index === 0}
                  className="p-1 rounded hover:bg-slate-100 disabled:opacity-30 text-slate-600"
                  title="Move Up"
                >
                  <MoveUp className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 h-7 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">
                  0{index + 1}
                </span>
                <button
                  onClick={() => handleMove(index, 'down')}
                  disabled={index === slides.length - 1}
                  className="p-1 rounded hover:bg-slate-100 disabled:opacity-30 text-slate-600"
                  title="Move Down"
                >
                  <MoveDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {slide.bg_image_url && (
                <img
                  src={slide.bg_image_url}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  className="w-24 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                />
              )}

              {/* Title & Info */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-mono font-medium">
                    {slide.badge || 'Hero Slide'}
                  </span>
                  {!slide.published && (
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-semibold">
                      Draft
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-bold text-slate-900 font-heading">
                  {slide.title}{' '}
                  {slide.highlighted_text && (
                    <span className="text-red-600 underline decoration-red-200">
                      {slide.highlighted_text}
                    </span>
                  )}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-1 max-w-xl">
                  {slide.subtitle}
                </p>
                <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-400 font-mono">
                  <span>CTA: {slide.primary_cta_text} ({slide.primary_cta_link})</span>
                  {slide.tech_tags && slide.tech_tags.length > 0 && (
                    <span>• {slide.tech_tags.length} tech tags</span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                onClick={() => handleTogglePublish(slide)}
                className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  slide.published 
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' 
                    : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                }`}
                title={slide.published ? 'Unpublish' : 'Publish'}
              >
                {slide.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span className="hidden sm:inline-block">{slide.published ? 'Hide' : 'Show'}</span>
              </button>

              <button
                onClick={() => handleEdit(slide)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors flex items-center gap-1.5"
                title="Edit Slide"
              >
                <Edit3 className="w-4 h-4 text-slate-600" />
                <span className="hidden sm:inline-block">Edit</span>
              </button>

              <button
                onClick={() => handleDelete(slide.id, slide.title)}
                disabled={slides.length <= 1}
                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                title="Delete Slide"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
