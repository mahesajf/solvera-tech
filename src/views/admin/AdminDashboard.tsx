import React, { useState } from 'react';
import { 
  Users, 
  FileText, 
  Layers, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  ExternalLink, 
  Clock, 
  Database,
  ShieldCheck,
  Zap,
  CloudUpload,
  RefreshCw,
  Server
} from 'lucide-react';
import { Lead, BlogPost, Service, PortfolioItem, RedirectRule, SiteSettings } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { db, isSupabaseConfigured, SUPABASE_PROJECT_URL } from '../../lib/supabase';

interface AdminDashboardProps {
  leads: Lead[];
  posts: BlogPost[];
  services: Service[];
  portfolio: PortfolioItem[];
  redirects: RedirectRule[];
  settings: SiteSettings;
  onNavigateTab: (tab: string) => void;
  onNavigatePublic: (path: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  leads,
  posts,
  services,
  portfolio,
  redirects,
  settings,
  onNavigateTab,
  onNavigatePublic,
}) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const newLeadsCount = leads.filter(l => l.status === 'new').length;
  const publishedPostsCount = posts.filter(p => p.status === 'published').length;
  const recentLeads = leads.slice(0, 5);

  const handleSyncToSupabase = async () => {
    setIsSyncing(true);
    setSyncStatus(null);
    try {
      const res = await db.syncAllToSupabase();
      if (res.success) {
        setSyncStatus({
          type: 'success',
          message: '✅ Database successfully migrated and synchronized to cloud Supabase (nhzsxdpactiycagzxoxj.supabase.co)!'
        });
      }
    } catch (err: any) {
      setSyncStatus({
        type: 'error',
        message: `Sync Failed: ${err?.message || 'Please check Supabase tables and RLS permissions.'}`
      });
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner / System Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <h2 className="text-lg font-bold font-heading">
              Solvera Control Engine & CMS
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Connected Project: <span className="text-emerald-400">{SUPABASE_PROJECT_URL}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleSyncToSupabase}
            disabled={isSyncing}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold flex items-center gap-2 shadow-xs transition-colors"
            title="Push local data to cloud Supabase"
          >
            <CloudUpload className={`w-4 h-4 ${isSyncing ? 'animate-bounce' : ''}`} />
            <span>{isSyncing ? 'Migrating Data...' : '⚡ Sync Data to Supabase'}</span>
          </button>

          <button
            onClick={() => onNavigatePublic('/')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono font-medium text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onNavigateTab('leads')}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-mono font-bold text-white shadow-xs transition-colors"
          >
            Inquiries ({newLeadsCount} New)
          </button>
        </div>
      </div>

      {/* Cloud Migration Status Alert if triggered */}
      {syncStatus && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between text-xs font-mono animate-in fade-in duration-200 ${
          syncStatus.type === 'success'
            ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
            : 'bg-red-950/80 border-red-500/50 text-red-300'
        }`}>
          <div className="flex items-center gap-2.5">
            {syncStatus.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            )}
            <span>{syncStatus.message}</span>
          </div>
          <button onClick={() => setSyncStatus(null)} className="text-slate-400 hover:text-white text-base">
            &times;
          </button>
        </div>
      )}

      {/* Dedicated Cloud Database Migration Hero Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <Server className="w-3.5 h-3.5" />
              <span>Supabase Cloud Integration: ACTIVE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-heading tracking-tight">
              Database Migration & Cloud Synchronization
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Target endpoint: <code className="text-red-400 font-mono bg-slate-800 px-2 py-0.5 rounded text-xs">{SUPABASE_PROJECT_URL}</code>. 
              Click below to immediately sync and populate all site settings, 6 services, portfolio case studies, technical articles, and users into your Supabase database.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={handleSyncToSupabase}
              disabled={isSyncing}
              className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold font-mono transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-98 cursor-pointer"
            >
              <CloudUpload className={`w-4 h-4 text-slate-950 ${isSyncing ? 'animate-bounce' : ''}`} />
              <span>{isSyncing ? 'Migrating All Collections...' : '⚡ Sync Data to Supabase'}</span>
            </button>
            <button
              onClick={() => onNavigateTab('backup')}
              className="px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-mono font-medium transition-colors flex items-center justify-center gap-2 border border-slate-700"
            >
              <Database className="w-4 h-4 text-slate-400" />
              <span>View SQL & Schema</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div 
          onClick={() => onNavigateTab('leads')}
          className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-red-600/60 transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Total Inquiries</span>
            <Users className="w-4 h-4 text-red-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-slate-950">
            {leads.length}
          </div>
          <div className="text-[11px] font-mono text-emerald-600 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>{newLeadsCount} awaiting response</span>
          </div>
        </div>

        <div 
          onClick={() => onNavigateTab('posts')}
          className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-red-600/60 transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Articles Published</span>
            <FileText className="w-4 h-4 text-sky-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-slate-950">
            {publishedPostsCount}
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            {posts.length} total drafts & articles
          </div>
        </div>

        <div 
          onClick={() => onNavigateTab('portfolio')}
          className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-red-600/60 transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Case Studies</span>
            <Layers className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-slate-950">
            {portfolio.length}
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            {portfolio.filter(p => p.featured).length} featured on homepage
          </div>
        </div>

        <div 
          onClick={() => onNavigateTab('redirects')}
          className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-red-600/60 transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Active 301/302 Rules</span>
            <TrendingUp className="w-4 h-4 text-purple-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-slate-950">
            {redirects.length}
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            SEO redirects active
          </div>
        </div>
      </div>

      {/* Recent Leads & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Recent Inquiries List */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-950 font-heading">
                Recent Engineering Inquiries
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                Incoming discovery submissions with SLA tracking
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('leads')}
              className="text-xs font-bold text-red-600 hover:text-red-700 font-mono flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {recentLeads.map((lead) => (
              <div
                key={lead.id}
                onClick={() => onNavigateTab('leads')}
                className="p-4 sm:p-6 hover:bg-slate-50/70 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900 truncate">
                      {lead.name}
                    </span>
                    <StatusBadge status={lead.status} />
                  </div>
                  <div className="text-xs text-slate-500 font-mono truncate">
                    {lead.company ? `${lead.company} • ` : ''}{lead.email}
                  </div>
                  <div className="text-xs text-slate-700 line-clamp-1">
                    <span className="font-semibold text-slate-900">{lead.service_interested}:</span> {lead.message}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-mono font-bold text-red-600">
                    {lead.budget_range}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}

            {recentLeads.length === 0 && (
              <div className="p-8 text-center text-xs text-slate-500 font-mono">
                No inquiries received yet. Test by submitting from the public Contact page.
              </div>
            )}
          </div>
        </div>

        {/* CMS Quick Links & Health */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="font-bold text-sm text-slate-950 font-heading">
              CMS Operations & Tools
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => onNavigateTab('media')}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800 group"
              >
                <span>Media & Asset Library Manager</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
              <button
                onClick={() => onNavigateTab('hero_slider')}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800 group"
              >
                <span>Edit Hero Section Slider</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
              <button
                onClick={() => onNavigateTab('seo_metadata')}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800 group"
              >
                <span>SEO Metadata & SERP Manager</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
              <button
                onClick={() => onNavigateTab('performance')}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800 group"
              >
                <span>Performance & Core Web Vitals</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
              <button
                onClick={() => onNavigateTab('sitemap')}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800 group"
              >
                <span>Automated XML Sitemap Generator</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
              <button
                onClick={() => onNavigateTab('activity_logs')}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800 group"
              >
                <span>Audit Trail & Activity Logs</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
              <button
                onClick={() => onNavigateTab('posts')}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800 group"
              >
                <span>Write New Technical Article</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
              <button
                onClick={() => onNavigateTab('backup')}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800 group"
              >
                <span>Data Backup & Recovery Snapshots</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Production Security Active</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              DOMPurify XSS sanitization, Zod schema validation, honeypot bot traps, and RLS policies are active across all endpoints.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
