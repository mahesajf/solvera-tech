import React, { useState } from 'react';
import { 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  RotateCcw, 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldAlert, 
  Search, 
  Sliders,
  Image as ImageIcon
} from 'lucide-react';
import { SiteSettings } from '../../types';
import { db } from '../../lib/supabase';
import { FileUpload } from '../../components/common/FileUpload';

interface AdminSettingsProps {
  settings: SiteSettings;
  onRefresh: () => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ settings, onRefresh }) => {
  const [formData, setFormData] = useState<SiteSettings>({ ...settings });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetConfirm, setResetConfirm] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      await db.updateSettings(formData);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      onRefresh();
    } catch (err: any) {
      setError(err?.message || 'Failed to update system settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    try {
      await db.resetToSeed();
      setResetConfirm(false);
      onRefresh();
      alert('All content, settings, and CRM records have been restored to factory seed state.');
    } catch (err: any) {
      alert(err?.message || 'Failed to reset seed data');
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-5xl">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-950 font-heading">
            Site Branding, Meta & Global Settings
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Configure enterprise domain identities, contact endpoints, and search engine parameters
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold shadow-sm flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save Configuration'}</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>System configuration updated successfully.</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-mono flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Brand Identity & Assets */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-950 font-heading uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-red-600" />
          <span>Brand Identity & Core Assets</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="block text-xs font-mono font-semibold text-slate-700">
              Organization Name
            </label>
            <input
              type="text"
              value={formData.site_name}
              onChange={(e) => setFormData({ ...formData, site_name: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-mono font-semibold text-slate-700">
              Corporate Tagline
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <FileUpload
            value={formData.logo_url}
            onChange={(url) => setFormData({ ...formData, logo_url: url })}
            bucket="branding"
            label="Corporate SVG/PNG Logo"
            helperText="Transparent SVG or PNG recommended (rendered across headers and footer)"
          />

          <FileUpload
            value={formData.favicon_url}
            onChange={(url) => setFormData({ ...formData, favicon_url: url })}
            bucket="branding"
            label="Favicon / App Icon (32x32)"
            helperText="Square 32x32 or 64x64 icon"
          />
        </div>
      </div>

      {/* Global Contact & Coordinates */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-950 font-heading uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-sky-600" />
          <span>Contact Coordinates & Headquarter Location</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="block text-xs font-mono font-semibold text-slate-700">
              Primary Routing Email
            </label>
            <input
              type="email"
              value={formData.contact_email}
              onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-mono font-semibold text-slate-700">
              Direct Phone Line
            </label>
            <input
              type="text"
              value={formData.contact_phone}
              onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="block text-xs font-mono font-semibold text-slate-700">
              Corporate Physical Address / Jurisdiction
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
              required
            />
          </div>
        </div>

        {/* Social Media Links */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <h4 className="text-xs font-bold font-mono text-slate-800 uppercase">
            Official Social & Engineering Profiles
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-[11px] font-mono text-slate-500">LinkedIn URL</label>
              <input
                type="url"
                value={formData.social_links?.linkedin || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  social_links: { ...formData.social_links, linkedin: e.target.value }
                })}
                placeholder="https://linkedin.com/company/solveratech"
                className="w-full px-3 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-slate-50"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[11px] font-mono text-slate-500">GitHub Organization</label>
              <input
                type="url"
                value={formData.social_links?.github || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  social_links: { ...formData.social_links, github: e.target.value }
                })}
                placeholder="https://github.com/solveratech"
                className="w-full px-3 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-slate-50"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[11px] font-mono text-slate-500">X / Twitter Handle / URL</label>
              <input
                type="text"
                value={formData.social_links?.twitter || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  social_links: { ...formData.social_links, twitter: e.target.value }
                })}
                placeholder="https://x.com/solveratech"
                className="w-full px-3 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-slate-50"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[11px] font-mono text-slate-500">Dribbble / Design Portfolio</label>
              <input
                type="url"
                value={formData.social_links?.dribbble || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  social_links: { ...formData.social_links, dribbble: e.target.value }
                })}
                placeholder="https://dribbble.com/solveratech"
                className="w-full px-3 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-slate-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Global Default SEO & Verification Tags */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-950 font-heading uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-emerald-600" />
          <span>Search Engine Telemetry & Default SEO Fallbacks</span>
        </h3>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-mono font-semibold text-slate-700">
              Default Fallback Meta Title
            </label>
            <input
              type="text"
              value={formData.seo_defaults?.meta_title || ''}
              onChange={(e) => setFormData({
                ...formData,
                seo_defaults: { ...formData.seo_defaults, meta_title: e.target.value }
              })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-mono font-semibold text-slate-700">
              Default Fallback Meta Description
            </label>
            <textarea
              rows={2}
              value={formData.seo_defaults?.meta_description || ''}
              onChange={(e) => setFormData({
                ...formData,
                seo_defaults: { ...formData.seo_defaults, meta_description: e.target.value }
              })}
              className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <label className="block text-xs font-mono text-slate-700 font-semibold">
                Google Search Console Verification Tag
              </label>
              <input
                type="text"
                value={formData.search_console_verification || ''}
                onChange={(e) => setFormData({ ...formData, search_console_verification: e.target.value })}
                placeholder="google-site-verification=xxxx..."
                className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl bg-slate-50"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-mono text-slate-700 font-semibold">
                Google Analytics Measurement ID (GA4)
              </label>
              <input
                type="text"
                value={formData.analytics_ids?.google_analytics || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  analytics_ids: { ...formData.analytics_ids, google_analytics: e.target.value }
                })}
                placeholder="G-XXXXXXXXXX"
                className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl bg-slate-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone: Reset Data */}
      <div className="bg-red-50/50 p-6 rounded-2xl border border-red-200 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono text-red-700 uppercase">
          <ShieldAlert className="w-4 h-4" />
          <span>Storage Reset & Seed Data Recovery</span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Restore all services, articles, portfolio items, CRM leads, and metadata back to the initial Solvera Tech enterprise seed dataset.
        </p>

        {resetConfirm ? (
          <div className="flex items-center gap-3 animate-in fade-in">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold shadow-xs"
            >
              Confirm Factory Reset
            </button>
            <button
              type="button"
              onClick={() => setResetConfirm(false)}
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-mono text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setResetConfirm(true)}
            className="px-4 py-2 rounded-xl border border-red-300 hover:bg-red-100 text-red-700 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Factory Seed Data</span>
          </button>
        )}
      </div>
    </form>
  );
};
