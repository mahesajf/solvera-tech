import React, { useState } from 'react';
import { 
  Search, 
  ArrowRight, 
  Layers, 
  CheckCircle2, 
  X, 
  ExternalLink, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { PortfolioItem, SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';

interface PortfolioViewProps {
  portfolio: PortfolioItem[];
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  portfolio,
  settings,
  onNavigate,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  // Extract all unique tags
  const allTags = ['All', ...Array.from(new Set(portfolio.flatMap(p => p.tags)))];

  const filteredItems = portfolio.filter(item => {
    const matchesTag = selectedTag === 'All' || item.tags.includes(selectedTag);
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SEOHead
        title="Case Studies & Technical Proof"
        description="Explore how Solvera Tech modernizes trading systems, scales multi-region Kubernetes clusters, and delivers 200%+ organic search growth."
        canonicalPath="/portfolio"
        settings={settings}
      />

      <Breadcrumbs
        items={[{ name: 'Case Studies', url: '/portfolio' }]}
        onNavigate={onNavigate}
      />

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-mono font-semibold border border-red-200">
          <span>Production Engineering Case Studies</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-heading tracking-tight">
          Quantified Technical Outcomes for High-Growth Enterprises
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Deep architectural breakdowns of real production problems, our engineering interventions, and verifiable performance and revenue gains.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4 border-t border-slate-200">
        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedTag === tag
                  ? 'bg-slate-950 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search case studies..."
            className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-red-600 bg-white"
          />
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-red-600/60 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-video w-full overflow-hidden relative">
                <img
                  src={item.cover_image_url}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-950/80 backdrop-blur-md text-[11px] font-mono text-red-400 border border-slate-800">
                  {item.industry}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="text-xs font-mono text-slate-400">{item.client}</div>
                <h2 className="text-xl font-bold text-slate-950 group-hover:text-red-600 transition-colors font-heading leading-snug">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {item.summary}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {item.metrics.slice(0, 2).map((metric, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-base font-extrabold text-red-600 font-mono">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium truncate">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between text-xs font-bold text-red-600 mt-4">
              <span>View Technical Breakdown</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-sm text-slate-500 font-mono">No case studies found matching your filter criteria.</p>
        </div>
      )}

      {/* Case Study Detail Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto">
          <div 
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-mono font-medium">
                  {activeItem.client}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-mono text-slate-500">
                  {activeItem.industry}
                </span>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-heading">
                  {activeItem.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeItem.summary}
                </p>
              </div>

              {/* Cover Image */}
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={activeItem.cover_image_url}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Metrics Highlights Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeItem.metrics.map((m, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900 text-white space-y-1">
                    <div className="text-xl font-extrabold text-emerald-400 font-mono">{m.value}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Challenge / Solution / Results Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div className="p-5 rounded-xl bg-red-50/60 border border-red-200 space-y-2">
                  <div className="text-xs font-mono font-bold uppercase text-red-800">
                    The Technical Challenge
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeItem.challenge}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-mono font-bold uppercase text-slate-800">
                    Engineering Intervention
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeItem.solution}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                  <div className="text-xs font-mono font-bold uppercase text-emerald-800">
                    Verified Outcomes
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeItem.results}
                  </p>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-semibold uppercase text-slate-400">
                  Toolchain & Architecture
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeItem.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gallery if present */}
              {activeItem.gallery && activeItem.gallery.length > 1 && (
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="text-xs font-mono font-semibold uppercase text-slate-400">
                    Architecture & Interface Previews
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {activeItem.gallery.slice(1).map((imgUrl, idx) => (
                      <div key={idx} className="rounded-lg overflow-hidden border border-slate-200 aspect-video">
                        <img
                          src={imgUrl}
                          alt={`Gallery image ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Consultation CTA */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 font-mono">
                  Have a similar high-concurrency requirement?
                </div>
                <button
                  onClick={() => {
                    setActiveItem(null);
                    onNavigate('/contact');
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Request Similar Architecture Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
