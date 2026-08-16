import React from 'react';
import { Star, Quote, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Testimonial, SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { generateAggregateRatingSchema } from '../lib/seo';

interface TestimonialsViewProps {
  testimonials: Testimonial[];
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const TestimonialsView: React.FC<TestimonialsViewProps> = ({
  testimonials,
  settings,
  onNavigate,
}) => {
  const ratingSchema = generateAggregateRatingSchema(testimonials, settings);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <SEOHead
        title="Client Endorsements & Enterprise Reviews"
        description="Read what CTOs, VPs of Engineering, and technical leaders say about Solvera Tech's cloud architecture, full-stack web platforms, and reliability engineering."
        canonicalPath="/testimonials"
        settings={settings}
        jsonLd={[ratingSchema].filter(Boolean)}
      />

      <Breadcrumbs
        items={[{ name: 'Testimonials', url: '/testimonials' }]}
        onNavigate={onNavigate}
      />

      {/* Header & Rating Summary */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-slate-200 pb-10">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-mono font-semibold border border-red-200">
            <span>Verified Executive Endorsements</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-heading tracking-tight">
            Trusted by Technology Leaders Building High-Stakes Systems
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Real feedback from engineering directors, fintech founders, and e-commerce leaders who trust Solvera Tech with mission-critical architectures.
          </p>
        </div>

        {/* Aggregate Score Card */}
        <div className="p-6 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-2 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-extrabold font-mono text-emerald-400">5.0</span>
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
          <div className="text-xs font-mono text-slate-400">
            Verified Enterprise Client Rating (100% Recommended)
          </div>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-lg transition-all"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-slate-200" />
              </div>

              <blockquote className="text-sm text-slate-700 leading-relaxed italic">
                "{t.quote}"
              </blockquote>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center gap-4">
              <img
                src={t.photo_url}
                alt={t.name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-xs shrink-0"
              />
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-950 truncate">{t.name}</div>
                <div className="text-xs text-slate-500 truncate">{t.role}</div>
                <div className="text-[11px] font-mono text-red-600 font-medium truncate">{t.company}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Box */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-extrabold font-heading">
            Experience the Solvera Engineering Standard
          </h2>
          <p className="text-sm text-slate-300">
            Let us inspect your codebase, identify bottlenecks, and engineer your next leap in performance.
          </p>
        </div>
        <button
          onClick={() => onNavigate('/contact')}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg transition-all"
        >
          <span>Schedule Technical Discovery Call</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
