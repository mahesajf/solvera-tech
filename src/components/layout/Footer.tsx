import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Twitter, 
  ExternalLink,
  Server,
  FileCode2,
  FileText
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { SiteSettings, Service } from '../../types';

interface FooterProps {
  settings: SiteSettings | null;
  services: Service[];
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  services,
  onNavigate,
}) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section: Brand & Contact Quick CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-slate-800/80">
          <div className="lg:col-span-5 space-y-4">
            <button
              onClick={() => onNavigate('/')}
              className="text-left focus:outline-none"
            >
              <Logo settings={settings} size="lg" variant="dark" />
            </button>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              {settings?.tagline || 'Precision IT consulting, cloud infrastructure engineering, and modern web architectures designed for fault-tolerance and sub-second performance.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>SOC 2 Type II Baseline</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                <Server className="w-3.5 h-3.5 text-sky-400" />
                <span>99.99% SLA Uptime</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                <FileCode2 className="w-3.5 h-3.5 text-amber-400" />
                <span>TypeScript Strict</span>
              </div>
            </div>
          </div>

          {/* Consultation Fast Form Prompt */}
          <div className="lg:col-span-7 bg-slate-900/70 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-base font-bold text-white font-heading">
                Ready to resolve your technical bottleneck?
              </div>
              <p className="text-xs text-slate-400 max-w-sm">
                Speak directly with a Principal Architect. No sales gatekeeping, strictly engineering-led discovery.
              </p>
            </div>
            <button
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-700 text-white shadow-lg transition-all active:scale-[0.98]"
            >
              <span>Schedule Architecture Audit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Middle Section: Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-12 border-b border-slate-800/80 text-xs">
          {/* Services Column */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2 space-y-3">
            <div className="font-mono uppercase tracking-wider text-slate-200 font-semibold text-[11px]">
              Core Service Lines
            </div>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onNavigate(`/services/${service.slug}`)}
                    className="text-slate-400 hover:text-white transition-colors text-left flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600/60 group-hover:bg-red-500 transition-colors"></span>
                    <span>{service.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Engineering Column */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-slate-200 font-semibold text-[11px]">
              Company & Work
            </div>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-white transition-colors">
                  About Solvera Tech Labs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/portfolio')} className="hover:text-white transition-colors">
                  Case Studies & Proof
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/blog')} className="hover:text-white transition-colors">
                  Engineering Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/faq')} className="hover:text-white transition-colors">
                  Consulting FAQ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/testimonials')} className="hover:text-white transition-colors">
                  Client Endorsements
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-slate-200 font-semibold text-[11px]">
              Legal & Trust
            </div>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => onNavigate('/privacy')} className="hover:text-white transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/terms')} className="hover:text-white transition-colors">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-white transition-colors">
                  Compliance & Security
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/admin')} className="hover:text-white transition-colors text-slate-500 hover:text-slate-300">
                  Control Center
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-slate-200 font-semibold text-[11px]">
              Headquarters
            </div>
            <div className="space-y-2.5 text-slate-400 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{settings?.address || '580 Howard Street, Suite 400, San Francisco, CA 94105'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a href={`mailto:${settings?.contact_email || 'consulting@solvera-tech.com'}`} className="hover:text-white transition-colors">
                  {settings?.contact_email || 'consulting@solvera-tech.com'}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href={`tel:${settings?.contact_phone || '+14158903420'}`} className="hover:text-white transition-colors">
                  {settings?.contact_phone || '+1 (415) 890-3420'}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {settings?.site_name || 'Solvera Tech Labs'}. All rights reserved.
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {settings?.social_links?.linkedin && (
              <a
                href={settings.social_links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {settings?.social_links?.github && (
              <a
                href={settings.social_links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {settings?.social_links?.twitter && (
              <a
                href={settings.social_links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
