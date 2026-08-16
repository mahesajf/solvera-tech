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
  Shield,
  Sparkles,
  Globe2,
  Zap,
  FileCode2,
  History,
  Image as ImageIcon,
  Eye,
  EyeOff,
  AlertTriangle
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
import { ErrorBoundary } from '../../components/common/ErrorBoundary';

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

  // Login form state (clean & secure - no sample presets)
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'offline'>('checking');

  useEffect(() => {
    let isMounted = true;
    db.getCurrentUser().then((user) => {
      if (isMounted) setCurrentUser(user);
    });

    if (isSupabaseConfigured) {
      db.verifyConnection().then((res) => {
        if (isMounted) {
          setDbStatus(res.connected ? 'connected' : 'offline');
        }
      }).catch(() => {
        if (isMounted) setDbStatus('offline');
      });
    } else {
      setDbStatus('offline');
    }

    return () => {
      isMounted = false;
    };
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

  const isSuperAdmin = currentUser?.role === 'admin';

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, count: null, minRole: 'viewer' },
    { id: 'media', label: 'Media Library', icon: <ImageIcon className="w-4 h-4" />, count: null, minRole: 'editor' },
    { id: 'hero_slider', label: 'Hero Slider', icon: <Sliders className="w-4 h-4" />, count: null, minRole: 'editor' },
    { id: 'seo_metadata', label: 'SEO Metadata', icon: <Globe2 className="w-4 h-4" />, count: null, minRole: 'editor' },
    { id: 'performance', label: 'Performance', icon: <Zap className="w-4 h-4" />, count: null, minRole: 'viewer' },
    { id: 'sitemap', label: 'XML Sitemap', icon: <FileCode2 className="w-4 h-4" />, count: null, minRole: 'editor' },
    { id: 'activity_logs', label: 'Activity Logs', icon: <History className="w-4 h-4" />, count: null, minRole: 'admin' },
    { id: 'leads', label: 'Inquiries (CRM)', icon: <Users className="w-4 h-4" />, count: leads.filter(l => l.status === 'new').length, minRole: 'viewer' },
    { id: 'posts', label: 'Articles', icon: <FileText className="w-4 h-4" />, count: posts.length, minRole: 'editor' },
    { id: 'services', label: 'Services', icon: <Code2 className="w-4 h-4" />, count: services.length, minRole: 'editor' },
    { id: 'portfolio', label: 'Case Studies', icon: <Layers className="w-4 h-4" />, count: portfolio.length, minRole: 'editor' },
    { id: 'users', label: 'Users & Access', icon: <UserCheck className="w-4 h-4" />, count: null, minRole: 'admin' },
    { id: 'backup', label: 'Database & Backups', icon: <Database className="w-4 h-4" />, count: null, minRole: 'admin' },
    { id: 'redirects', label: 'Redirects', icon: <TrendingUp className="w-4 h-4" />, count: redirects.length, minRole: 'editor' },
    { id: 'settings', label: 'Site Settings', icon: <Sliders className="w-4 h-4" />, count: null, minRole: 'admin' },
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
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-3.5 pr-10 py-2.5 text-xs font-mono border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="text-xs text-red-600 font-mono p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 animate-in fade-in">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
                <span className="leading-relaxed">{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-98 disabled:opacity-50 text-white text-xs font-mono font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{isLoggingIn ? 'Verifying Security Token...' : 'Sign In to Control Center'}</span>
            </button>
          </form>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 text-[11px] font-mono text-slate-500">
            <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Enterprise Zero-Trust Protection</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              Rate limiting active. 5 consecutive invalid attempts trigger a 5-minute cooldown. Sessions expire after 8 hours.
            </p>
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
            {/* Supabase Connection Status Badge */}
            <div 
              onClick={() => isSuperAdmin && setActiveTab('backup')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-mono transition-all ${
                isSuperAdmin ? 'cursor-pointer' : ''
              } ${
                dbStatus === 'connected'
                  ? 'bg-emerald-950/60 border-emerald-800/80 text-emerald-400'
                  : dbStatus === 'checking'
                  ? 'bg-slate-900 border-slate-800 text-slate-400'
                  : 'bg-amber-950/60 border-amber-800/80 text-amber-300'
              }`}
              title={dbStatus === 'connected' ? 'Connected to Supabase PostgreSQL' : 'Operating in Local Fallback Cache Mode'}
            >
              <span className={`w-2 h-2 rounded-full ${
                dbStatus === 'connected' ? 'bg-emerald-400 animate-pulse' : dbStatus === 'checking' ? 'bg-amber-400' : 'bg-amber-500'
              }`} />
              <span>{dbStatus === 'connected' ? 'PostgreSQL Live' : dbStatus === 'checking' ? 'Testing DB...' : 'Local Cache'}</span>
            </div>

            <button
              onClick={() => onNavigatePublic('/')}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono text-slate-300 border border-slate-800 flex items-center gap-1.5 transition-colors"
              title="Open public website"
            >
              <span className="hidden sm:inline">View Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
              <ShieldCheck className="w-3 h-3 text-red-500" />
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
          {navItems
            .filter((item) => {
              if (item.minRole === 'admin') return currentUser?.role === 'admin';
              if (item.minRole === 'editor') return currentUser?.role === 'admin' || currentUser?.role === 'editor';
              return true; // 'viewer' can see general overview, leads, performance
            })
            .map((item) => (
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
          <ErrorBoundary key={activeTab}>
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
            isSuperAdmin ? (
              <AdminActivityLogs />
            ) : (
              <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
                <Shield className="w-8 h-8 text-red-600 mx-auto" />
                <h3 className="font-bold text-slate-900 font-heading">Access Restricted</h3>
                <p className="text-xs text-slate-500 font-mono">You need Super Administrator clearance to view audit logs.</p>
              </div>
            )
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
            isSuperAdmin ? (
              <AdminUsers
                currentUser={currentUser}
              />
            ) : (
              <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
                <Shield className="w-8 h-8 text-red-600 mx-auto" />
                <h3 className="font-bold text-slate-900 font-heading">Access Restricted</h3>
                <p className="text-xs text-slate-500 font-mono">You need Super Administrator clearance to manage CMS users.</p>
              </div>
            )
          )}

          {activeTab === 'backup' && (
            isSuperAdmin ? (
              <AdminBackup
                settings={settings}
                currentUser={currentUser}
                onRefreshData={onRefreshData}
              />
            ) : (
              <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
                <Shield className="w-8 h-8 text-red-600 mx-auto" />
                <h3 className="font-bold text-slate-900 font-heading">Access Restricted</h3>
                <p className="text-xs text-slate-500 font-mono">Database backup and restore is restricted to Super Administrators.</p>
              </div>
            )
          )}

          {activeTab === 'redirects' && (
            <AdminRedirects
              redirects={redirects}
              onRefresh={onRefreshData}
              onNavigatePublic={onNavigatePublic}
            />
          )}

          {activeTab === 'settings' && (
            isSuperAdmin ? (
              <AdminSettings
                settings={settings}
                onRefresh={onRefreshData}
              />
            ) : (
              <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
                <Shield className="w-8 h-8 text-red-600 mx-auto" />
                <h3 className="font-bold text-slate-900 font-heading">Access Restricted</h3>
                <p className="text-xs text-slate-500 font-mono">Site Settings modification is restricted to Super Administrators.</p>
              </div>
            )
          )}
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
};

