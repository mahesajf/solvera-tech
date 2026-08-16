import React from 'react';
import { 
  Code2, 
  Cloud, 
  TrendingUp, 
  Palette, 
  ShieldCheck, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Layers, 
  Cpu, 
  FileCode2,
  ChevronRight
} from 'lucide-react';
import { Service, PortfolioItem, SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { sanitizeHtml } from '../lib/sanitizer';
import { generateServiceSchema, generateBreadcrumbSchema } from '../lib/seo';

interface ServiceDetailViewProps {
  service: Service;
  allServices: Service[];
  portfolio: PortfolioItem[];
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  service,
  allServices,
  portfolio,
  settings,
  onNavigate,
}) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-8 h-8 text-red-600" />;
      case 'Cloud': return <Cloud className="w-8 h-8 text-sky-600" />;
      case 'TrendingUp': return <TrendingUp className="w-8 h-8 text-emerald-600" />;
      case 'Palette': return <Palette className="w-8 h-8 text-amber-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-8 h-8 text-indigo-600" />;
      case 'FileText': return <FileText className="w-8 h-8 text-purple-600" />;
      default: return <Code2 className="w-8 h-8 text-red-600" />;
    }
  };

  const otherServices = allServices.filter(s => s.id !== service.id).slice(0, 3);
  const relatedCaseStudies = portfolio.slice(0, 2);

  const serviceSchema = generateServiceSchema(service, settings);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Services', url: '/services' },
    { name: service.title, url: `/services/${service.slug}` }
  ], settings);

  const sanitizedContent = sanitizeHtml(service.content);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <SEOHead
        title={service.seo?.meta_title || `${service.title} Consulting & Architecture`}
        description={service.seo?.meta_description || service.summary}
        canonicalPath={`/services/${service.slug}`}
        seoFields={service.seo}
        settings={settings}
        jsonLd={[serviceSchema, breadcrumbSchema]}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { name: 'Services', url: '/services' },
          { name: service.title, url: `/services/${service.slug}` },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center">
            {getServiceIcon(service.icon_name)}
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-heading tracking-tight leading-tight">
              {service.title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              {service.summary}
            </p>
          </div>

          {/* Quick SLA & Pricing Pills */}
          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
            {service.pricing_starting && (
              <div className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 font-semibold">
                Investment: <span className="text-red-700">{service.pricing_starting}</span>
              </div>
            )}
            {service.sla && (
              <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{service.sla}</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Card */}
        <div className="lg:col-span-4 bg-slate-900 text-white rounded-2xl p-7 border border-slate-800 space-y-6 shadow-xl">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold">
              Engineering Engagement
            </div>
            <h3 className="text-xl font-bold font-heading">
              Ready to scope your {service.title} initiative?
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Direct technical scoping call with our lead architects. Receive an architectural roadmap in 48 hours.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/contact')}
            className="w-full py-3.5 rounded-xl text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span>Request {service.title} Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="pt-4 border-t border-slate-800 space-y-2 text-[11px] text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Full source code IP transfer</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>SOC 2 Type II compliance standards</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content & Specs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-slate-200 pt-12">
        {/* Left Column: Rich Text Content */}
        <div className="lg:col-span-8 space-y-12">
          {/* Sanitized Rich Text Body */}
          <div 
            className="prose prose-slate max-w-none prose-h3:text-2xl prose-h3:font-bold prose-h3:text-slate-950 prose-h4:text-lg prose-h4:font-semibold prose-h4:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600 prose-strong:text-slate-900"
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />

          {/* Features Grid */}
          <div className="space-y-4 pt-6">
            <h3 className="text-2xl font-bold text-slate-950 font-heading">
              Key Capabilities & Technical Scope
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables Checklist */}
          <div className="space-y-4 pt-4">
            <h3 className="text-2xl font-bold text-slate-950 font-heading">
              Standard Deliverables Checklist
            </h3>
            <div className="space-y-2">
              {service.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3 shadow-xs"
                >
                  <FileCode2 className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="text-xs sm:text-sm text-slate-700 font-mono">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Tech Stack & Related */}
        <div className="lg:col-span-4 space-y-8">
          {/* Tech Stack */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Production Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-800 shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Related Case Studies */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Related Case Studies
            </h4>
            <div className="space-y-3">
              {relatedCaseStudies.map((cs) => (
                <div
                  key={cs.id}
                  onClick={() => onNavigate('/portfolio')}
                  className="p-4 rounded-xl bg-white border border-slate-200 hover:border-red-600/60 transition-all cursor-pointer space-y-2 group shadow-xs"
                >
                  <div className="text-[11px] font-mono text-slate-400">{cs.client}</div>
                  <div className="text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                    {cs.title}
                  </div>
                  <div className="text-xs text-red-600 font-semibold flex items-center gap-1">
                    <span>View Case Study</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Other Services */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Explore Other Disciplines
            </h4>
            <div className="space-y-2">
              {otherServices.map((os) => (
                <button
                  key={os.id}
                  onClick={() => onNavigate(`/services/${os.slug}`)}
                  className="w-full text-left p-3 rounded-lg hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-medium text-slate-700 group"
                >
                  <span className="group-hover:text-red-600 transition-colors">{os.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
