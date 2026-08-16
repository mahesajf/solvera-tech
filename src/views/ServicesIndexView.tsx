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
  Terminal,
  Zap,
  Globe2
} from 'lucide-react';
import { Service, SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';

interface ServicesIndexViewProps {
  services: Service[];
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const ServicesIndexView: React.FC<ServicesIndexViewProps> = ({
  services,
  settings,
  onNavigate,
}) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-7 h-7 text-red-600" />;
      case 'Globe2': return <Globe2 className="w-7 h-7 text-emerald-600" />;
      case 'Cloud': return <Cloud className="w-7 h-7 text-sky-600" />;
      case 'TrendingUp': return <TrendingUp className="w-7 h-7 text-teal-600" />;
      case 'Palette': return <Palette className="w-7 h-7 text-amber-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-7 h-7 text-indigo-600" />;
      case 'FileText': return <FileText className="w-7 h-7 text-purple-600" />;
      default: return <Code2 className="w-7 h-7 text-red-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <SEOHead
        title="Core IT Consulting & Engineering Services | Solvera Tech Labs"
        description="Explore Solvera Tech Labs' specialized service lines: Web Development, WordPress Modernization, DevOps & Cloud Infrastructure, Technical SEO, Creative Media, 24/7 Web Maintenance, and Technical Copywriting."
        canonicalPath="/services"
        settings={settings}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[{ name: 'Services', url: '/services' }]}
        onNavigate={onNavigate}
      />

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-mono font-semibold border border-red-200">
          <span>{services.length} Specialized Engineering Disciplines</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-heading tracking-tight">
          Engineered for High Reliability and Predictable Performance
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          We combine staff-level architectural insight with battle-tested modern tooling. Each service line can be engaged standalone via fixed-scope sprints or as an integrated dedicated pod.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <div
            key={service.id}
            onClick={() => onNavigate(`/services/${service.slug}`)}
            className="bg-white rounded-2xl border border-slate-200 p-8 hover:border-red-600/60 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between space-y-8 group"
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:bg-red-50/60 group-hover:border-red-200 transition-colors">
                  {getServiceIcon(service.icon_name)}
                </div>
                <span className="text-xs font-mono font-bold text-slate-400">
                  0{index + 1}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-950 group-hover:text-red-600 transition-colors font-heading">
                  {service.title}
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {service.summary}
                </p>
              </div>

              {/* Key Features List */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-mono font-semibold uppercase text-slate-400">
                  Core Capabilities
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {service.features.slice(0, 4).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {service.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-[11px] font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs font-mono">
                <span className="text-slate-500">Starting from: </span>
                <span className="font-bold text-slate-900">{service.pricing_starting || '$5,000 / sprint'}</span>
              </div>
              <div className="text-xs font-bold text-red-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                <span>View Full Service Specs</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Consultation Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-2xl font-bold font-heading">
            Need a custom multi-discipline engineering team?
          </h3>
          <p className="text-sm text-slate-300 max-w-xl">
            We assemble dedicated cross-functional squads combining Frontend Architects, DevOps Engineers, and Technical Writers.
          </p>
        </div>
        <button
          onClick={() => onNavigate('/contact')}
          className="shrink-0 px-7 py-3.5 rounded-xl text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg transition-all"
        >
          Consult an Architect
        </button>
      </div>
    </div>
  );
};
