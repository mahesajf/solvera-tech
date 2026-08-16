import React, { useState } from 'react';
import { Search, Home, ArrowRight, Terminal, HelpCircle, FileText, Code2 } from 'lucide-react';
import { SiteSettings } from '../types';
import { SEOHead } from '../components/common/SEOHead';

interface NotFoundViewProps {
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ settings, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate(`/blog?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const quickLinks = [
    { title: 'Home', path: '/', icon: <Home className="w-4 h-4 text-red-600" /> },
    { title: 'Services & Disciplines', path: '/services', icon: <Code2 className="w-4 h-4 text-sky-600" /> },
    { title: 'Case Studies', path: '/portfolio', icon: <Terminal className="w-4 h-4 text-emerald-600" /> },
    { title: 'Engineering Blog', path: '/blog', icon: <FileText className="w-4 h-4 text-purple-600" /> },
    { title: 'Contact & Scoping', path: '/contact', icon: <HelpCircle className="w-4 h-4 text-amber-600" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-12">
      <SEOHead
        title="404: Page Not Found | Solvera Tech"
        description="The requested page could not be located on the Solvera Tech cluster. Explore our services, case studies, or contact our engineering team."
        canonicalPath="/404"
        noIndex={true}
        settings={settings}
      />

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-mono font-bold border border-red-200">
          <span>HTTP_STATUS_CODE: 404_NOT_FOUND</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-950 font-heading tracking-tight">
          Resource Route Unresolved
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
          The requested path does not exist on our edge routing table or may have been permanently migrated.
        </p>
      </div>

      {/* Quick Search */}
      <form onSubmit={handleSearch} className="max-w-md mx-auto">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Solvera Tech publications & services..."
            className="w-full pl-10 pr-24 py-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-white shadow-xs"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-medium"
          >
            Search
          </button>
        </div>
      </form>

      {/* Recommended Routes Grid */}
      <div className="pt-6 border-t border-slate-200 space-y-4 max-w-2xl mx-auto">
        <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
          Recommended Destinations
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => onNavigate(link.path)}
              className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-red-600/60 hover:shadow-xs transition-all flex items-center justify-between group text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                  {link.icon}
                </div>
                <span className="text-xs font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                  {link.title}
                </span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
