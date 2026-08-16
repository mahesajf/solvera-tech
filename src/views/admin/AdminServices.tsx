import React, { useState } from 'react';
import { 
  Edit, 
  Eye, 
  Save, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Code2, 
  Cloud, 
  TrendingUp, 
  Palette, 
  ShieldCheck, 
  FileText,
  Plus,
  Trash2
} from 'lucide-react';
import { Service } from '../../types';
import { db } from '../../lib/supabase';
import { RichTextEditor } from '../../components/common/RichTextEditor';
import { SEOFieldsEditor } from '../../components/admin/SEOFieldsEditor';

interface AdminServicesProps {
  services: Service[];
  onRefresh: () => void;
  onPreviewPublic: (slug: string) => void;
}

export const AdminServices: React.FC<AdminServicesProps> = ({
  services,
  onRefresh,
  onPreviewPublic,
}) => {
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5 text-red-600" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-sky-600" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-emerald-600" />;
      case 'Palette': return <Palette className="w-5 h-5 text-amber-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-indigo-600" />;
      case 'FileText': return <FileText className="w-5 h-5 text-purple-600" />;
      default: return <Code2 className="w-5 h-5 text-red-600" />;
    }
  };

  const handleEdit = (service: Service) => {
    setEditingService({ ...service });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    setIsSaving(true);
    setSaveError(null);
    try {
      await db.saveService({
        ...editingService,
        updated_at: new Date().toISOString(),
      });
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setEditingService(null);
        onRefresh();
      }, 500);
    } catch (err: any) {
      setSaveError(err?.message || 'Failed to update service specs');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {editingService ? (
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-950 font-heading">
                Edit Service Discipline: {editingService.title}
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                Update technical deliverables, SLA targets, pricing and rich text overview
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingService(null)}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              {/* Title & Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">
                    Service Name
                  </label>
                  <input
                    type="text"
                    value={editingService.title}
                    onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 font-bold"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={editingService.slug}
                    onChange={(e) => setEditingService({ ...editingService, slug: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                    required
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-800 font-mono">
                  Executive Summary
                </label>
                <textarea
                  rows={2}
                  value={editingService.summary}
                  onChange={(e) => setEditingService({ ...editingService, summary: e.target.value })}
                  className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                  required
                />
              </div>

              {/* Rich Text Body */}
              <RichTextEditor
                value={editingService.content || ''}
                onChange={(content) => setEditingService({ ...editingService, content })}
                label="Detailed Technical Specifications & Methodology (HTML / Rich Text)"
                minHeight="300px"
              />

              {/* SEO Fields */}
              <SEOFieldsEditor
                value={editingService.seo || {}}
                onChange={(seo) => setEditingService({ ...editingService, seo })}
                defaultTitle={editingService.title}
                defaultDescription={editingService.summary}
                slug={`services/${editingService.slug}`}
              />
            </div>

            {/* Right Column: Pricing, SLA, Tech Stack, Features */}
            <div className="lg:col-span-4 space-y-6">
              {/* Pricing & SLA */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold font-mono text-slate-900 uppercase">
                  Commercial & SLA Terms
                </h4>
                <div className="space-y-1">
                  <label className="block text-[11px] font-mono text-slate-600">Starting Price</label>
                  <input
                    type="text"
                    value={editingService.pricing_starting || ''}
                    onChange={(e) => setEditingService({ ...editingService, pricing_starting: e.target.value })}
                    placeholder="e.g. $8,500 / sprint"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-mono text-slate-600">SLA Commitment</label>
                  <input
                    type="text"
                    value={editingService.sla || ''}
                    onChange={(e) => setEditingService({ ...editingService, sla: e.target.value })}
                    placeholder="e.g. 99.99% Uptime | Sub-15min response"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
              </div>

              {/* Tech Stack */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <label className="block text-xs font-bold font-mono text-slate-900 uppercase">
                  Tech Stack (Comma-separated)
                </label>
                <textarea
                  rows={3}
                  value={editingService.tech_stack.join(', ')}
                  onChange={(e) => setEditingService({
                    ...editingService,
                    tech_stack: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                  })}
                  className="w-full p-2.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
                />
              </div>

              {/* Features List */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <label className="block text-xs font-bold font-mono text-slate-900 uppercase">
                  Key Capabilities (One per line)
                </label>
                <textarea
                  rows={4}
                  value={editingService.features.join('\n')}
                  onChange={(e) => setEditingService({
                    ...editingService,
                    features: e.target.value.split('\n').filter(Boolean)
                  })}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-lg bg-white"
                />
              </div>

              {/* Deliverables Checklist */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <label className="block text-xs font-bold font-mono text-slate-900 uppercase">
                  Deliverables Checklist (One per line)
                </label>
                <textarea
                  rows={4}
                  value={editingService.deliverables.join('\n')}
                  onChange={(e) => setEditingService({
                    ...editingService,
                    deliverables: e.target.value.split('\n').filter(Boolean)
                  })}
                  className="w-full p-2.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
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
                <span>Service Updated Successfully!</span>
              </div>
            )}
            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={() => setEditingService(null)}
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
                <span>{isSaving ? 'Saving...' : 'Save Service'}</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        /* Services Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-6 shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                    {getServiceIcon(service.icon_name)}
                  </div>
                  <div className="text-xs font-mono font-bold text-red-600">
                    {service.pricing_starting}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-950 font-heading">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="text-[11px] font-mono text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="truncate">{service.sla}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onPreviewPublic(service.slug)}
                  className="text-xs text-slate-500 hover:text-slate-800 font-mono flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Public View</span>
                </button>
                <button
                  onClick={() => handleEdit(service)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Specs</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
