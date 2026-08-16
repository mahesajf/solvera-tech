import React, { useState } from 'react';
import { Search, ChevronDown, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FAQItem, SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { generateFAQSchema } from '../lib/seo';

interface FAQViewProps {
  faqs: FAQItem[];
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const FAQView: React.FC<FAQViewProps> = ({ faqs, settings, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    [faqs[0]?.id || '']: true,
  });

  const categories = ['All', ...Array.from(new Set(faqs.map(f => f.category)))];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCat = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleItem = (id: string) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const faqSchema = generateFAQSchema(faqs);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SEOHead
        title="Frequently Asked Questions (FAQ) | Engineering & Scoping"
        description="Find answers to common questions about Solvera Tech's engineering engagement models, SLAs, security standards, and technical methodologies."
        canonicalPath="/faq"
        settings={settings}
        jsonLd={[faqSchema].filter(Boolean)}
      />

      <Breadcrumbs
        items={[{ name: 'FAQ', url: '/faq' }]}
        onNavigate={onNavigate}
      />

      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-mono font-semibold border border-red-200">
          <span>Knowledge & Scoping Guide</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-heading tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Everything you need to know about our technical standards, engagement timelines, security practices, and deliverables.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-slate-950 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-red-600 bg-white"
          />
        </div>
      </div>

      {/* Accordion FAQ List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = !!openItems[faq.id];
          return (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all shadow-xs"
            >
              <button
                onClick={() => toggleItem(faq.id)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                aria-expanded={isOpen}
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-red-600 font-bold">
                    {faq.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 font-heading">
                    {faq.question}
                  </h3>
                </div>
                <div className={`p-1.5 rounded-full bg-slate-100 text-slate-500 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 bg-red-50 text-red-600' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredFaqs.length === 0 && (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-sm text-slate-500 font-mono">No matching questions found.</p>
        </div>
      )}

      {/* Still have questions */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-lg font-bold font-heading">Have a specific technical question?</h3>
          <p className="text-xs text-slate-400">Our engineering architects are happy to provide detailed answers.</p>
        </div>
        <button
          onClick={() => onNavigate('/contact')}
          className="shrink-0 px-6 py-3 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow-md transition-all"
        >
          Ask an Architect
        </button>
      </div>
    </div>
  );
};
