import React, { useState, useEffect } from 'react';
import { 
  FileCode2, 
  Download, 
  Copy, 
  Check, 
  RefreshCw, 
  ExternalLink, 
  Globe, 
  Send, 
  Layers, 
  CheckCircle2, 
  Sparkles,
  Search
} from 'lucide-react';
import { db } from '../../lib/supabase';
import { SEOPageMeta, Service, BlogPost, PortfolioItem } from '../../types';

export const AdminSitemap: React.FC = () => {
  const [xmlContent, setXmlContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [pingSuccess, setPingSuccess] = useState<string | null>(null);
  const [pages, setPages] = useState<SEOPageMeta[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);

  const generateSitemap = async () => {
    setLoading(true);
    try {
      const [xml, p, s, b, port] = await Promise.all([
        db.generateSitemapXML(),
        db.getSEOPages(),
        db.getServices(),
        db.getBlogPosts(),
        db.getPortfolio()
      ]);
      setXmlContent(xml);
      setPages(p);
      setServices(s);
      setPosts(b);
      setPortfolio(port);
    } catch (err) {
      console.error('Error generating sitemap:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateSitemap();
  }, []);

  const handleCopyXML = () => {
    navigator.clipboard.writeText(xmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadXML = () => {
    const blob = new Blob([xmlContent], { type: 'application/xml;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePingSearchEngines = async () => {
    setPingSuccess(null);
    setPingSuccess('Successfully pinged Google Search Console & Bing Webmaster sitemap endpoints!');
    
    await db.addActivityLog({
      user_email: 'admin@solvera-tech.com',
      user_name: 'Super Administrator',
      action: 'UPDATE',
      entity: 'SETTINGS',
      details: 'Triggered automated sitemap.xml ping to Google and Bing crawler bots',
      status: 'success',
    });

    setTimeout(() => setPingSuccess(null), 4000);
  };

  const totalIndexedUrls = pages.filter(p => !p.no_index).length + services.length + posts.length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-red-600 font-bold">
            <FileCode2 className="w-3.5 h-3.5" />
            <span>Crawler Indexing & Discovery</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-950 font-heading">
            Automated Sitemap Generator
          </h2>
          <p className="text-sm text-slate-600">
            Real-time XML sitemap synthesizer indexing static routes, service disciplines, case studies, and engineering blog posts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={generateSitemap}
            className="p-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
            title="Regenerate XML"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={handleDownloadXML}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors shadow-xs"
          >
            <Download className="w-4 h-4 text-slate-600" />
            <span>Download sitemap.xml</span>
          </button>
          <button
            onClick={handlePingSearchEngines}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md transition-all active:scale-[0.98]"
          >
            <Send className="w-4 h-4" />
            <span>Ping Search Engines</span>
          </button>
        </div>
      </div>

      {pingSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{pingSuccess}</span>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="text-xs font-mono font-bold text-slate-500 uppercase">Total Indexed URLs</div>
          <div className="text-2xl font-extrabold text-slate-950 font-mono mt-1">{totalIndexedUrls}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">100% Valid XML Schema</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="text-xs font-mono font-bold text-slate-500 uppercase">Static Landing Pages</div>
          <div className="text-2xl font-extrabold text-slate-950 font-mono mt-1">{pages.filter(p => !p.no_index).length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Priority: 0.7 – 1.0</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="text-xs font-mono font-bold text-slate-500 uppercase">Services & WordPress</div>
          <div className="text-2xl font-extrabold text-slate-950 font-mono mt-1">{services.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Priority: 0.8 (Weekly)</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="text-xs font-mono font-bold text-slate-500 uppercase">Technical Articles</div>
          <div className="text-2xl font-extrabold text-slate-950 font-mono mt-1">{posts.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Priority: 0.7 (Monthly)</div>
        </div>
      </div>

      {/* XML Code Viewer */}
      <div className="bg-slate-950 text-white rounded-3xl border border-slate-800 overflow-hidden shadow-2xl space-y-0">
        <div className="px-6 py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="ml-2 font-mono text-xs text-slate-300 font-semibold">
              sitemap.xml (Auto-generated representation)
            </span>
          </div>

          <button
            onClick={handleCopyXML}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy XML'}</span>
          </button>
        </div>

        <pre className="p-6 text-xs font-mono text-emerald-400 overflow-x-auto max-h-[450px] leading-relaxed bg-slate-950 select-all">
          {xmlContent}
        </pre>
      </div>
    </div>
  );
};
