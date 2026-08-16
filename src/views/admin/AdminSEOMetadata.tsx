import React, { useState, useEffect } from 'react';
import { 
  Globe2, 
  Search, 
  Share2, 
  Code2, 
  Check, 
  Save, 
  RefreshCw, 
  Layers, 
  FileText, 
  Eye, 
  ExternalLink,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { SiteSettings, SEOPageMeta } from '../../types';
import { db } from '../../lib/supabase';

interface AdminSEOMetadataProps {
  settings: SiteSettings;
  onRefreshData?: () => void;
}

export const AdminSEOMetadata: React.FC<AdminSEOMetadataProps> = ({
  settings,
  onRefreshData,
}) => {
  const [pages, setPages] = useState<SEOPageMeta[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<string>('/');
  const [selectedPage, setSelectedPage] = useState<SEOPageMeta | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'pages' | 'global' | 'schema' | 'preview'>('pages');

  // Global settings state
  const [globalSettings, setGlobalSettings] = useState({
    meta_title: settings?.seo_defaults?.meta_title || 'Solvera Tech Labs | Enterprise IT Consulting & Cloud Architecture',
    meta_description: settings?.seo_defaults?.meta_description || 'Engineering-first IT consultancy building fault-tolerant architectures with 99.99% SLAs.',
    og_image_url: settings?.seo_defaults?.og_image_url || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&h=630&q=80',
    twitter_handle: settings?.seo_defaults?.twitter_handle || '@solvera_tech',
    search_console_verification: settings?.search_console_verification || 'google-site-verification=solvera2026_soc2_strict',
    bing_verification: settings?.bing_verification || 'bing-verification=solvera_bing_master',
  });

  const loadPages = async () => {
    const list = await db.getSEOPages();
    setPages(list);
    const initial = list.find(p => p.route === selectedRoute) || list[0];
    setSelectedPage(initial ? { ...initial } : null);
  };

  useEffect(() => {
    loadPages();
  }, []);

  const handleSelectRoute = (route: string) => {
    setSelectedRoute(route);
    const match = pages.find(p => p.route === route);
    if (match) setSelectedPage({ ...match });
  };

  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPage) return;

    await db.saveSEOPage(selectedPage);
    await db.addActivityLog({
      user_email: 'admin@solvera-tech.com',
      user_name: 'Super Administrator',
      action: 'UPDATE',
      entity: 'SETTINGS',
      details: `Updated SEO Metadata for route: "${selectedPage.route}" (${selectedPage.page_name})`,
      status: 'success',
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    await loadPages();
    if (onRefreshData) onRefreshData();
  };

  const handleSaveGlobal = async (e: React.FormEvent) => {
    e.preventDefault();
    await db.updateSettings({
      seo_defaults: {
        meta_title: globalSettings.meta_title,
        meta_description: globalSettings.meta_description,
        og_image_url: globalSettings.og_image_url,
        twitter_handle: globalSettings.twitter_handle,
        site_url: 'https://solvera-tech.com',
      },
      search_console_verification: globalSettings.search_console_verification,
      bing_verification: globalSettings.bing_verification,
    });

    await db.addActivityLog({
      user_email: 'admin@solvera-tech.com',
      user_name: 'Super Administrator',
      action: 'SETTINGS_UPDATE',
      entity: 'SETTINGS',
      details: 'Updated Global SEO Defaults and Search Console Verifications',
      status: 'success',
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    if (onRefreshData) onRefreshData();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-red-600 font-bold">
            <Globe2 className="w-3.5 h-3.5" />
            <span>Search & Organic Visibility</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-950 font-heading">
            SEO Metadata Manager
          </h2>
          <p className="text-sm text-slate-600">
            Control per-page meta tags, OpenGraph social shares, Schema.org structured data, and search engine directives.
          </p>
        </div>

        {/* Subtabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveSubTab('pages')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'pages' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Per-Page Metadata
          </button>
          <button
            onClick={() => setActiveSubTab('global')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'global' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Global Meta & Verification
          </button>
          <button
            onClick={() => setActiveSubTab('preview')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            SERP & Social Preview
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span className="font-semibold">SEO metadata updated and synced successfully!</span>
        </div>
      )}

      {/* SUBTAB 1: PER-PAGE METADATA */}
      {activeSubTab === 'pages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Page Selector Sidebar */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 space-y-2 shadow-xs">
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider px-2 py-1">
              Select Route to Optimize ({pages.length})
            </div>
            <div className="space-y-1 max-h-[500px] overflow-y-auto pr-1">
              {pages.map((p) => (
                <button
                  key={p.route}
                  onClick={() => handleSelectRoute(p.route)}
                  className={`w-full text-left p-3 rounded-xl text-xs transition-all flex items-center justify-between group ${
                    selectedRoute === p.route
                      ? 'bg-red-50 text-red-900 border border-red-200 font-bold'
                      : 'hover:bg-slate-50 text-slate-700 border border-transparent font-medium'
                  }`}
                >
                  <div className="space-y-0.5 truncate">
                    <div className="font-bold truncate">{p.page_name}</div>
                    <div className="font-mono text-[11px] text-slate-400 truncate">{p.route}</div>
                  </div>
                  {p.no_index && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-mono">
                      noindex
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Page Meta Editor */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
            {selectedPage ? (
              <form onSubmit={handleSavePage} className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 font-heading">
                      {selectedPage.page_name}
                    </h3>
                    <p className="text-xs font-mono text-slate-500">{selectedPage.route}</p>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md transition-all active:scale-[0.98]"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Page Meta</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Meta Title */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Page Meta Title ({selectedPage.title?.length || 0} / 60 chars)
                      </label>
                      <span className={`text-[11px] font-mono font-bold ${
                        (selectedPage.title?.length || 0) > 60 ? 'text-amber-600' : 'text-emerald-600'
                      }`}>
                        {(selectedPage.title?.length || 0) <= 60 ? 'Optimal Length' : 'Too Long'}
                      </span>
                    </div>
                    <input
                      type="text"
                      required
                      value={selectedPage.title || ''}
                      onChange={(e) => setSelectedPage({ ...selectedPage, title: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                    />
                  </div>

                  {/* Meta Description */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Meta Description ({selectedPage.description?.length || 0} / 160 chars)
                      </label>
                      <span className={`text-[11px] font-mono font-bold ${
                        (selectedPage.description?.length || 0) > 160 ? 'text-amber-600' : 'text-emerald-600'
                      }`}>
                        {(selectedPage.description?.length || 0) <= 160 ? 'Optimal Length' : 'Trim Recommended'}
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={selectedPage.description || ''}
                      onChange={(e) => setSelectedPage({ ...selectedPage, description: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none leading-relaxed"
                    />
                  </div>

                  {/* Canonical URL */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Canonical URL
                    </label>
                    <input
                      type="url"
                      value={selectedPage.canonical_url || ''}
                      onChange={(e) => setSelectedPage({ ...selectedPage, canonical_url: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                    />
                  </div>

                  {/* OpenGraph Image */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Social Share Image URL (OG:Image 1200x630)
                    </label>
                    <input
                      type="url"
                      value={selectedPage.og_image || ''}
                      onChange={(e) => setSelectedPage({ ...selectedPage, og_image: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                    />
                  </div>

                  {/* Keywords */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Target Keywords (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={selectedPage.keywords?.join(', ') || ''}
                      onChange={(e) => setSelectedPage({ 
                        ...selectedPage, 
                        keywords: e.target.value.split(',').map(k => k.trim()).filter(Boolean) 
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
                    />
                  </div>

                  {/* Robots & Priority */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Sitemap Change Frequency
                      </label>
                      <select
                        value={selectedPage.change_freq}
                        onChange={(e) => setSelectedPage({ ...selectedPage, change_freq: e.target.value as any })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono bg-white"
                      >
                        <option value="always">always</option>
                        <option value="hourly">hourly</option>
                        <option value="daily">daily</option>
                        <option value="weekly">weekly</option>
                        <option value="monthly">monthly</option>
                        <option value="yearly">yearly</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-3 pt-6">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPage.no_index}
                          onChange={(e) => setSelectedPage({ ...selectedPage, no_index: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                      </label>
                      <span className="text-xs font-bold text-slate-700">
                        {selectedPage.no_index ? 'NOINDEX (Block Crawlers)' : 'INDEX (Search Allowed)'}
                      </span>
                    </div>
                  </div>
                </div>
              </form>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">
                Select a route from the left sidebar to edit metadata.
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 2: GLOBAL META & VERIFICATION */}
      {activeSubTab === 'global' && (
        <form onSubmit={handleSaveGlobal} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs max-w-4xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Global SEO & Webmaster Verifications
              </h3>
              <p className="text-xs text-slate-500">
                Fallback titles, brand handles, and search console verification tokens.
              </p>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md transition-all active:scale-[0.98]"
            >
              <Save className="w-4 h-4" />
              <span>Save Global SEO</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Default Site Title Template
              </label>
              <input
                type="text"
                value={globalSettings.meta_title}
                onChange={(e) => setGlobalSettings({ ...globalSettings, meta_title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Default Site Description
              </label>
              <textarea
                rows={3}
                value={globalSettings.meta_description}
                onChange={(e) => setGlobalSettings({ ...globalSettings, meta_description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Google Search Console Verification Token
              </label>
              <input
                type="text"
                value={globalSettings.search_console_verification}
                onChange={(e) => setGlobalSettings({ ...globalSettings, search_console_verification: e.target.value })}
                placeholder="google-site-verification=..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Bing Webmaster Tools Verification Token
              </label>
              <input
                type="text"
                value={globalSettings.bing_verification}
                onChange={(e) => setGlobalSettings({ ...globalSettings, bing_verification: e.target.value })}
                placeholder="bing-verification=..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Twitter / X Creator Handle
              </label>
              <input
                type="text"
                value={globalSettings.twitter_handle}
                onChange={(e) => setGlobalSettings({ ...globalSettings, twitter_handle: e.target.value })}
                placeholder="@solvera_tech"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none"
              />
            </div>
          </div>
        </form>
      )}

      {/* SUBTAB 3: PREVIEW */}
      {activeSubTab === 'preview' && selectedPage && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Google SERP Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <Search className="w-4 h-4 text-sky-600" />
              <span>Google SERP Rich Snippet Preview</span>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm space-y-1.5 font-sans">
              <div className="text-xs text-slate-500 font-mono flex items-center gap-1.5">
                <span>https://solvera-tech.com</span>
                <span>›</span>
                <span className="text-slate-700 font-semibold">{selectedPage.route.replace('/', '') || 'home'}</span>
              </div>
              <div className="text-base text-blue-700 hover:underline font-medium cursor-pointer line-clamp-1 leading-snug">
                {selectedPage.title}
              </div>
              <div className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {selectedPage.description}
              </div>
            </div>
          </div>

          {/* Social Share Card Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <Share2 className="w-4 h-4 text-indigo-600" />
              <span>OpenGraph Social Share Card Preview</span>
            </div>

            <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm bg-slate-900 text-white">
              {selectedPage.og_image && (
                <img
                  src={selectedPage.og_image}
                  alt="OG Preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover"
                />
              )}
              <div className="p-4 space-y-1 bg-slate-950">
                <div className="text-[10px] font-mono text-slate-400 uppercase">SOLVERA-TECH.COM</div>
                <div className="text-sm font-bold text-white line-clamp-1 font-heading">{selectedPage.title}</div>
                <div className="text-xs text-slate-300 line-clamp-2">{selectedPage.description}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
