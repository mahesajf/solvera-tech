import React, { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Save, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { PortfolioItem } from '../../types';
import { db } from '../../lib/supabase';
import { FileUpload } from '../../components/common/FileUpload';
import { SEOFieldsEditor } from '../../components/admin/SEOFieldsEditor';

interface AdminPortfolioProps {
  portfolio: PortfolioItem[];
  onRefresh: () => void;
  onPreviewPublic: (slug: string) => void;
}

export const AdminPortfolio: React.FC<AdminPortfolioProps> = ({
  portfolio,
  onRefresh,
  onPreviewPublic,
}) => {
  const [editingItem, setEditingItem] = useState<Partial<PortfolioItem> | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleCreateNew = () => {
    setEditingItem({
      title: '',
      slug: '',
      client: '',
      industry: 'Fintech & High-Frequency Trading',
      summary: '',
      challenge: '',
      solution: '',
      results: '',
      cover_image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      gallery: [],
      metrics: [
        { label: 'Latency Cut', value: '-85%' },
        { label: 'Cloud Cost Cut', value: '42%' }
      ],
      tags: ['Next.js', 'PostgreSQL', 'Kubernetes'],
      tech_stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Redis', 'AWS EKS'],
      featured: true,
      published: true,
    });
  };

  const handleEdit = (item: PortfolioItem) => {
    setEditingItem({ ...item });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this case study?')) return;
    try {
      await db.deletePortfolioItem(id);
      onRefresh();
    } catch (err: any) {
      alert(err?.message || 'Failed to delete case study');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title || !editingItem.client) {
      setSaveError('Client name and Case Study title are required.');
      return;
    }

    setIsSaving(true);
    setSaveError(null);
    try {
      const payload: PortfolioItem = {
        id: editingItem.id || `cs-${Date.now()}`,
        title: editingItem.title,
        slug: editingItem.slug || editingItem.title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-'),
        client: editingItem.client,
        industry: editingItem.industry || 'Technology',
        summary: editingItem.summary || '',
        challenge: editingItem.challenge || '',
        solution: editingItem.solution || '',
        results: editingItem.results || '',
        cover_image_url: editingItem.cover_image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        gallery: editingItem.gallery || [],
        metrics: editingItem.metrics || [],
        tags: Array.isArray(editingItem.tags) ? editingItem.tags : [],
        tech_stack: Array.isArray(editingItem.tech_stack) ? editingItem.tech_stack : [],
        featured: !!editingItem.featured,
        published: editingItem.published !== false,
        created_at: editingItem.created_at || new Date().toISOString(),
        updated_at: new Date().toISOString(),
        seo: editingItem.seo,
      };

      await db.savePortfolioItem(payload);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setEditingItem(null);
        onRefresh();
      }, 500);
    } catch (err: any) {
      setSaveError(err?.message || 'Failed to save case study');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {editingItem ? (
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-950 font-heading">
                {editingItem.id ? `Edit Case Study: ${editingItem.client}` : 'Create Engineering Case Study'}
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                Document technical architecture, problem diagnosis, and verified metric gains
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              {/* Title & Client */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">Client Name</label>
                  <input
                    type="text"
                    value={editingItem.client || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, client: e.target.value })}
                    placeholder="e.g. Apex Global Trading"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 font-bold"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">Industry</label>
                  <input
                    type="text"
                    value={editingItem.industry || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, industry: e.target.value })}
                    placeholder="e.g. Fintech & High-Frequency Trading"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                    required
                  />
                </div>
              </div>

              {/* Title */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-800 font-mono">Case Study Title</label>
                <input
                  type="text"
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Sub-Second Order Execution Engine Modernization"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 font-bold"
                  required
                />
              </div>

              {/* Summary */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-800 font-mono">Executive Summary</label>
                <textarea
                  rows={2}
                  value={editingItem.summary || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, summary: e.target.value })}
                  className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                />
              </div>

              {/* Challenge / Solution / Results Grid */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1">
                  <label className="block text-xs font-bold font-mono text-red-700 uppercase">
                    The Technical Challenge & Bottlenecks
                  </label>
                  <textarea
                    rows={3}
                    value={editingItem.challenge || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, challenge: e.target.value })}
                    placeholder="Describe legacy code issues, high latencies, database lockups, or architectural debt..."
                    className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold font-mono text-slate-900 uppercase">
                    Solvera Engineering Intervention & Architecture
                  </label>
                  <textarea
                    rows={3}
                    value={editingItem.solution || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, solution: e.target.value })}
                    placeholder="Describe the target architecture (RSC, Karpenter, PgBouncer, Edge streaming)..."
                    className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold font-mono text-emerald-700 uppercase">
                    Verified Outcomes & Production Metrics
                  </label>
                  <textarea
                    rows={3}
                    value={editingItem.results || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, results: e.target.value })}
                    placeholder="Quantified business impact and performance gains..."
                    className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              {/* SEO Fields */}
              <SEOFieldsEditor
                value={editingItem.seo || {}}
                onChange={(seo) => setEditingItem({ ...editingItem, seo })}
                defaultTitle={editingItem.title}
                defaultDescription={editingItem.summary}
                slug={`portfolio/${editingItem.slug}`}
              />
            </div>

            {/* Right Column */}
            <div className="lg:col-span-4 space-y-6">
              {/* Feature Switch */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold font-mono text-slate-900 uppercase">
                  Visibility
                </h4>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-700">Feature on Homepage</span>
                  <input
                    type="checkbox"
                    checked={!!editingItem.featured}
                    onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                    className="w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500 accent-red-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Metrics Editor */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold font-mono text-slate-900 uppercase">
                  Key Metric Highlights
                </h4>
                {(editingItem.metrics || []).map((m, idx) => (
                  <div key={idx} className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => {
                        const newMetrics = [...(editingItem.metrics || [])];
                        newMetrics[idx].value = e.target.value;
                        setEditingItem({ ...editingItem, metrics: newMetrics });
                      }}
                      placeholder="e.g. -85% Latency"
                      className="px-2.5 py-1.5 text-xs font-mono font-bold border border-slate-300 rounded-lg bg-white"
                    />
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => {
                        const newMetrics = [...(editingItem.metrics || [])];
                        newMetrics[idx].label = e.target.value;
                        setEditingItem({ ...editingItem, metrics: newMetrics });
                      }}
                      placeholder="e.g. LCP Boost"
                      className="px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                ))}
              </div>

              {/* Cover Image */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <FileUpload
                  value={editingItem.cover_image_url || null}
                  onChange={(url) => setEditingItem({ ...editingItem, cover_image_url: url || '' })}
                  bucket="content"
                  label="Cover Photo"
                />
              </div>

              {/* Tech Stack */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <label className="block text-xs font-bold font-mono text-slate-900 uppercase">
                  Tech Stack (Comma-separated)
                </label>
                <input
                  type="text"
                  value={(editingItem.tech_stack || []).join(', ')}
                  onChange={(e) => setEditingItem({
                    ...editingItem,
                    tech_stack: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                  })}
                  className="w-full px-3 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
            {saveError && (
              <div className="flex items-center gap-1.5 text-xs text-red-600 font-mono">
                <AlertCircle className="w-4 h-4" />
                <span>{saveError}</span>
              </div>
            )}
            {saveSuccess && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-mono font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Case Study Saved!</span>
              </div>
            )}
            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-mono font-medium text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-mono font-bold text-white shadow-sm flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving...' : 'Save Case Study'}</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        /* Portfolio List */
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-950 font-heading">
              Engineering Case Studies & Proof Points ({portfolio.length})
            </h3>
            <button
              onClick={handleCreateNew}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-mono font-bold text-white shadow-xs flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Case Study</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={item.cover_image_url}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-mono text-slate-400">{item.client} • {item.industry}</div>
                    <h4 className="font-bold text-sm text-slate-900 leading-snug">{item.title}</h4>
                    <p className="text-xs text-slate-600 line-clamp-2">{item.summary}</p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between mt-3">
                  <span className="text-[11px] font-mono text-emerald-600 font-bold">
                    {item.metrics[0]?.value || 'Verified'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
