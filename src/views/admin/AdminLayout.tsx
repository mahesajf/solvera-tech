import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Layers, 
  TrendingUp, 
  Sliders, 
  Code2, 
  LogOut, 
  ExternalLink, 
  Lock, 
  ShieldCheck, 
  ChevronRight,
  Menu,
  X,
  UserCheck,
  Database,
  KeyRound,
  Shield,
  Sparkles,
  Globe2,
  Zap,
  FileCode2,
  History,
  Image as ImageIcon
} from 'lucide-react';
import { 
  SiteSettings, 
  Service, 
  PortfolioItem, 
  BlogPost, 
  BlogCategory, 
  Lead, 
  RedirectRule, 
  UserProfile 
} from '../../types';
import { db, isSupabaseConfigured } from '../../lib/supabase';
import { AdminDashboard } from './AdminDashboard';
import { AdminLeads } from './AdminLeads';
import { AdminPosts } from './AdminPosts';
import { AdminServices } from './AdminServices';
import { AdminPortfolio } from './AdminPortfolio';
import { AdminRedirects } from './AdminRedirects';
import { AdminSettings } from './AdminSettings';
import { AdminUsers } from './AdminUsers';
import { AdminBackup } from './AdminBackup';
import { AdminHeroSlider } from './AdminHeroSlider';
import { AdminSEOMetadata } from './AdminSEOMetadata';
import { AdminPerformance } from './AdminPerformance';
import { AdminSitemap } from './AdminSitemap';
import { AdminActivityLogs } from './AdminActivityLogs';
import { AdminMediaManager } from './AdminMediaManager';
import { SEOHead } from '../../components/common/SEOHead';

interface AdminLayoutProps {
  settings: SiteSettings;
  services: Service[];
  portfolio: PortfolioItem[];
  posts: BlogPost[];
  categories: BlogCategory[];
  leads: Lead[];
  redirects: RedirectRule[];
  onRefreshData: () => void;
  onNavigatePublic: (path: string) => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  settings,
  services,
  portfolio,
  posts,
  categories,
  leads,
  redirects,
  onRefreshData,
  onNavigatePublic,
}) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('admin@solvera-tech.com');
  const [loginPassword, setLoginPassword] = useState('admin@solvera2026');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    db.getCurrentUser().then((user) => {
      setCurrentUser(user);
    });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);
    try {
      const user = await db.login(loginEmail, loginPassword);
      setCurrentUser(user);
    } catch (err: any) {
      setLoginError(err?.message || 'Invalid credentials');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await db.logout();
    setCurrentUser(null);
  };

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, count: null },
    { id: 'media', label: 'Media Library', icon: <ImageIcon className="w-4 h-4" />, count: null },
    { id: 'hero_slider', label: 'Hero Slider', icon: <Sliders className="w-4 h-4" />, count: null },
    { id: 'seo_metadata', label: 'SEO Metadata', icon: <Globe2 className="w-4 h-4" />, count: null },
    { id: 'performance', label: 'Performance', icon: <Zap className="w-4 h-4" />, count: null },
    { id: 'sitemap', label: 'XML Sitemap', icon: <FileCode2 className="w-4 h-4" />, count: null },
    { id: 'activity_logs', label: 'Activity Logs', icon: <History className="w-4 h-4" />, count: null },
    { id: 'leads', label: 'Inquiries (CRM)', icon: <Users className="w-4 h-4" />, count: leads.filter(l => l.status === 'new').length },
    { id: 'posts', label: 'Articles', icon: <FileText className="w-4 h-4" />, count: posts.length },
    { id: 'services', label: 'Services', icon: <Code2 className="w-4 h-4" />, count: services.length },
    { id: 'portfolio', label: 'Case Studies', icon: <Layers className="w-4 h-4" />, count: portfolio.length },
    { id: 'users', label: 'Users & Access', icon: <UserCheck className="w-4 h-4" />, count: null },
    { id: 'backup', label: 'Backup & Recovery', icon: <Database className="w-4 h-4" />, count: null },
    { id: 'redirects', label: 'Redirects', icon: <TrendingUp className="w-4 h-4" />, count: redirects.length },
    { id: 'settings', label: 'Site Settings', icon: <Sliders className="w-4 h-4" />, count: null },
  ];

  // If not logged in, render the Secure Admin Login view
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <SEOHead
          title="Admin Access Authentication | Solvera Tech Labs"
          description="Solvera Tech Labs internal administrative control center and CMS portal."
          canonicalPath="/admin"
          noIndex={true}
          settings={settings}
        />

        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-slate-200 space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-slate-950 text-white mx-auto flex items-center justify-center font-extrabold text-xl font-mono shadow-md">
              S
            </div>
            <h1 className="text-2xl font-extrabold text-slate-950 font-heading">
              Solvera Control Hub
            </h1>
            <p className="text-xs text-slate-500 font-mono">
              Solvera Tech Labs CMS Administrative Access
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-mono font-semibold text-slate-700">
                Operator Email
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@solvera-tech.com"
                className="w-full px-3.5 py-2.5 text-xs font-mono border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-mono font-semibold text-slate-700">
                Password / Access Key
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 text-xs font-mono border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                required
              />
            </div>

            {loginError && (
              <div className="text-xs text-red-600 font-mono p-2.5 rounded-lg bg-red-50 border border-red-200">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{isLoggingIn ? 'Authenticating Credentials...' : 'Sign In to Control Center'}</span>
            </button>
          </form>

          {/* Preset Credentials Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-red-600" />
                CMS Operator Credentials
              </span>
              <span className="text-slate-400 font-normal">Click to auto-fill</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setLoginEmail('admin@solvera-tech.com');
                  setLoginPassword('admin@solvera2026');
                }}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-red-600 hover:bg-red-50/50 text-left transition-all group"
              >
                <div className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-wider flex items-center justify-between">
                  <span>Super Admin</span>
                  <span className="group-hover:translate-x-0.5 transition-transform text-red-600">→</span>
                </div>
                <div className="text-[11px] font-mono text-slate-800 font-semibold truncate">admin@solvera-tech.com</div>
                <div className="text-[10px] font-mono text-slate-500">Pass: admin@solvera2026</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setLoginEmail('editor@solvera-tech.com');
                  setLoginPassword('editor@solvera2026');
                }}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-blue-600 hover:bg-blue-50/50 text-left transition-all group"
              >
                <div className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-wider flex items-center justify-between">
                  <span>Content Editor</span>
                  <span className="group-hover:translate-x-0.5 transition-transform text-blue-600">→</span>
                </div>
                <div className="text-[11px] font-mono text-slate-800 font-semibold truncate">editor@solvera-tech.com</div>
                <div className="text-[10px] font-mono text-slate-500">Pass: editor@solvera2026</div>
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Domain: solvera-tech.com</span>
            <button
              type="button"
              onClick={() => onNavigatePublic('/')}
              className="text-slate-600 hover:text-red-600 font-semibold flex items-center gap-1"
            >
              <span>Back to Site</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col">
      <SEOHead
        title="Admin Control Center | Solvera Tech Labs"
        description="Internal content management and lead pipeline tracking for Solvera Tech Labs."
        canonicalPath="/admin"
        noIndex={true}
        settings={settings}
      />

      {/* Admin Top Navigation */}
      <header className="sticky top-0 z-40 bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center font-mono font-extrabold text-sm text-white">
                S
              </div>
              <div className="hidden sm:block font-bold text-sm tracking-tight font-heading">
                Solvera Tech Labs <span className="text-xs font-mono text-red-500 font-normal">/ ADMIN</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => onNavigatePublic('/')}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono text-slate-300 border border-slate-800 flex items-center gap-1.5 transition-colors"
              title="Open public website"
            >
              <span className="hidden sm:inline">View Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>{currentUser.name} ({currentUser.role})</span>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-900 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Layout: Sidebar + View Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <aside className={`${isMobileMenuOpen ? 'block' : 'hidden'} lg:block lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-xs p-3 space-y-1`}>
          <div className="px-3 py-2 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
            Control Navigation
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono font-medium transition-colors ${
                activeTab === item.id
                  ? 'bg-slate-950 text-white font-bold shadow-xs'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className={activeTab === item.id ? 'text-red-500' : 'text-slate-500'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>

              {item.count !== null && item.count > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  activeTab === item.id ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </aside>

        {/* Dynamic Tab Body */}
        <main className="lg:col-span-9 w-full">
          {activeTab === 'dashboard' && (
            <AdminDashboard
              leads={leads}
              posts={posts}
              services={services}
              portfolio={portfolio}
              redirects={redirects}
              settings={settings}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onNavigatePublic={onNavigatePublic}
            />
          )}

          {activeTab === 'media' && (
            <AdminMediaManager />
          )}

          {activeTab === 'hero_slider' && (
            <AdminHeroSlider
              onRefreshData={onRefreshData}
            />
          )}

          {activeTab === 'seo_metadata' && (
            <AdminSEOMetadata
              settings={settings}
              onRefreshData={onRefreshData}
            />
          )}

          {activeTab === 'performance' && (
            <AdminPerformance />
          )}

          {activeTab === 'sitemap' && (
            <AdminSitemap />
          )}

          {activeTab === 'activity_logs' && (
            <AdminActivityLogs />
          )}

          {activeTab === 'leads' && (
            <AdminLeads
              leads={leads}
              onRefresh={onRefreshData}
            />
          )}

          {activeTab === 'posts' && (
            <AdminPosts
              posts={posts}
              categories={categories}
              onRefresh={onRefreshData}
              onPreviewPublic={(slug) => onNavigatePublic(`/blog/${slug}`)}
            />
          )}

          {activeTab === 'services' && (
            <AdminServices
              services={services}
              onRefresh={onRefreshData}
              onPreviewPublic={(slug) => onNavigatePublic(`/services/${slug}`)}
            />
          )}

          {activeTab === 'portfolio' && (
            <AdminPortfolio
              portfolio={portfolio}
              onRefresh={onRefreshData}
              onPreviewPublic={(slug) => onNavigatePublic(`/portfolio/${slug}`)}
            />
          )}

          {activeTab === 'users' && (
            <AdminUsers
              currentUser={currentUser}
            />
          )}

          {activeTab === 'backup' && (
            <AdminBackup
              settings={settings}
              currentUser={currentUser}
              onRefreshData={onRefreshData}
            />
          )}

          {activeTab === 'redirects' && (
            <AdminRedirects
              redirects={redirects}
              onRefresh={onRefreshData}
              onNavigatePublic={onNavigatePublic}
            />
          )}

          {activeTab === 'settings' && (
            <AdminSettings
              settings={settings}
              onRefresh={onRefreshData}
            />
          )}
        </main>
      </div>
    </div>
  );
};

