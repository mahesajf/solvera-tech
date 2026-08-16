import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight, 
  ShieldCheck, 
  Sliders, 
  Code2, 
  Cloud, 
  TrendingUp, 
  Palette, 
  FileText,
  Activity,
  Globe2
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { SiteSettings, Service } from '../../types';

interface HeaderProps {
  settings: SiteSettings | null;
  services: Service[];
  currentPath: string;
  onNavigate: (path: string) => void;
  isAdminLoggedIn?: boolean;
  onOpenQuickAudit?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  services,
  currentPath,
  onNavigate,
  isAdminLoggedIn = false,
  onOpenQuickAudit
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5 text-red-600" />;
      case 'Globe2': return <Globe2 className="w-5 h-5 text-emerald-600" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-sky-600" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-teal-600" />;
      case 'Palette': return <Palette className="w-5 h-5 text-amber-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-indigo-600" />;
      case 'FileText': return <FileText className="w-5 h-5 text-purple-600" />;
      default: return <Code2 className="w-5 h-5 text-red-600" />;
    }
  };

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Case Studies', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <>
      {/* Top Engineering Telemetry Bar */}
      <div className="bg-slate-950 text-slate-400 text-xs py-1.5 px-4 border-b border-slate-800/80 font-mono flex items-center justify-between z-50 relative">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[11px] font-medium text-emerald-400">All Systems Operational</span>
            </div>
            <span className="hidden sm:inline text-slate-600">•</span>
            <div className="hidden sm:flex items-center gap-1 text-[11px]">
              <span className="text-slate-500">Target SLA:</span>
              <span className="text-slate-300 font-semibold">99.99%</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${settings?.contact_phone || '+14158903420'}`}
              className="hidden sm:inline text-[11px] text-slate-400 hover:text-slate-200 transition-colors"
            >
              {settings?.contact_phone || '+1 (415) 890-3420'}
            </a>
            <span className="hidden sm:inline text-slate-600">•</span>
            <a
              href={`mailto:${settings?.contact_email || 'consulting@solvera-tech.com'}`}
              className="inline text-[11px] text-slate-400 hover:text-slate-200 transition-colors"
            >
              {settings?.contact_email || 'consulting@solvera-tech.com'}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs'
            : 'bg-white border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center text-left focus:outline-none group"
          >
            <Logo settings={settings} size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => onNavigate('/')}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPath === '/' 
                  ? 'text-red-700 bg-red-50/70 font-semibold' 
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            {/* Services Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <button
                onClick={() => onNavigate('/services')}
                className={`px-3.5 py-2 text-sm font-medium rounded-md inline-flex items-center gap-1 transition-colors ${
                  currentPath.startsWith('/services')
                    ? 'text-red-700 bg-red-50/70 font-semibold'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesDropdownOpen ? 'rotate-180 text-red-600' : 'text-slate-400'}`} />
              </button>

              {/* Dropdown Menu */}
              {isServicesDropdownOpen && (
                <div className="absolute top-full left-0 w-[580px] p-3 bg-white rounded-xl shadow-xl border border-slate-200 mt-1 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => {
                        setIsServicesDropdownOpen(false);
                        onNavigate(`/services/${service.slug}`);
                      }}
                      className="flex items-start gap-3 p-2.5 rounded-lg text-left hover:bg-slate-50 transition-colors group/item"
                    >
                      <div className="p-2 rounded-md bg-slate-100 group-hover/item:bg-white group-hover/item:shadow-xs transition-all shrink-0">
                        {getServiceIcon(service.icon_name)}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900 group-hover/item:text-red-600 flex items-center gap-1 transition-colors">
                          {service.title}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                          {service.summary}
                        </p>
                      </div>
                    </button>
                  ))}
                  
                  <div className="col-span-2 pt-2 border-t border-slate-100 flex items-center justify-between px-2">
                    <span className="text-[11px] text-slate-400 font-mono">6 Core Service Lines</span>
                    <button
                      onClick={() => {
                        setIsServicesDropdownOpen(false);
                        onNavigate('/services');
                      }}
                      className="text-xs font-semibold text-red-600 hover:text-red-700 inline-flex items-center gap-1"
                    >
                      View All Services
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => onNavigate(link.path)}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                  currentPath === link.path
                    ? 'text-red-700 bg-red-50/70 font-semibold'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Action CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            {onOpenQuickAudit && (
              <button
                onClick={onOpenQuickAudit}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-900 transition-colors border border-slate-200"
              >
                <Activity className="w-3.5 h-3.5 text-red-600" />
                <span>Free 30-Min Audit</span>
              </button>
            )}
            <button
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white shadow-xs hover:shadow-sm transition-all active:scale-[0.98]"
            >
              <span>Consult an Architect</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            {onOpenQuickAudit && (
              <button
                onClick={onOpenQuickAudit}
                className="px-2.5 py-1.5 rounded-md text-[11px] font-semibold bg-slate-100 border border-slate-200 text-slate-900"
              >
                Free Audit
              </button>
            )}
            <button
              onClick={() => onNavigate('/contact')}
              className="px-3 py-1.5 rounded-md text-xs font-semibold bg-red-600 text-white"
            >
              Consult
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('/');
              }}
              className={`w-full text-left px-3 py-2 text-sm font-medium rounded-md ${
                currentPath === '/' ? 'text-red-700 bg-red-50 font-bold' : 'text-slate-800'
              }`}
            >
              Home
            </button>

            <div className="pt-2 pb-1 border-t border-slate-100">
              <div className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 font-mono">
                Services
              </div>
              <div className="space-y-1">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onNavigate(`/services/${service.slug}`);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-md flex items-center gap-2.5"
                  >
                    {getServiceIcon(service.icon_name)}
                    <span className="font-medium">{service.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onNavigate(link.path)}
                  }
                  className={`w-full text-left px-3 py-2 text-sm font-medium rounded-md ${
                    currentPath === link.path ? 'text-red-700 bg-red-50 font-bold' : 'text-slate-800'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="pt-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate('/contact');
                }}
                className="w-full py-3 rounded-lg text-sm font-bold bg-red-600 hover:bg-red-700 text-white text-center flex items-center justify-center gap-2"
              >
                <span>Request Architecture Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
