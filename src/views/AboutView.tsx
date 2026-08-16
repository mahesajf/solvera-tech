import React from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Lock,
  Layers,
  Server,
  Globe2,
  Code2
} from 'lucide-react';
import { SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';

interface AboutViewProps {
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ settings, onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      <SEOHead
        title="About Solvera Tech Labs | Engineering Philosophy & Standards"
        description="Learn about Solvera Tech Labs' mission to deliver deterministic software engineering, WordPress modernization, and verified production reliability."
        canonicalPath="/about"
        settings={settings}
      />

      <Breadcrumbs
        items={[{ name: 'About Solvera Tech Labs', url: '/about' }]}
        onNavigate={onNavigate}
      />

      {/* Header / Mission */}
      <div className="space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-mono font-semibold border border-red-200">
          <span>Our Engineering Creed</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 font-heading tracking-tight leading-tight">
          We believe high performance is an architectural choice, not an afterthought.
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
          Solvera Tech Labs was founded on a simple premise: modern digital platforms and software development have become burdened with bloated dependencies, unmanaged cloud bills, and fragile abstractions. We exist to bring mathematical rigor, clean design, and unwavering operational reliability back to enterprise technology.
        </p>
      </div>

      {/* Core Principles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-950 font-heading">
            Deterministic Delivery
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            No hand-waving estimates. We architect systems with clear mathematical bounds, comprehensive test suites, and transparent sprint velocity.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-red-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-950 font-heading">
            Enterprise Security Baseline
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Zero-trust architecture, automated vulnerability scanning in CI/CD, least-privilege IAM policies, and strict SOC 2 Type II compliance standards.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-950 font-heading">
            FinOps & Cloud Efficiency
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We ruthlessly eliminate idle cloud over-provisioning. Our auto-scaling and database indexing setups consistently reduce operational costs while improving latency.
          </p>
        </div>
      </div>

      {/* Engineering Pillars */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-red-600 font-bold">
            Engineering Methodology
          </div>
          <h2 className="text-3xl font-extrabold text-slate-950 font-heading">
            How Solvera Tech Labs Operates
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We treat software engineering as an exact science with verifiable benchmarks, automated regression tests, and zero technical debt compromises.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-mono font-bold text-sm">
              01
            </div>
            <h4 className="font-bold text-slate-950 text-sm font-heading">Sub-Second Benchmarks</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every interface and API endpoint is engineered to satisfy sub-second P99 response benchmarks under heavy concurrent traffic.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center font-mono font-bold text-sm">
              02
            </div>
            <h4 className="font-bold text-slate-950 text-sm font-heading">Modernized WordPress</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Headless architectures, customized plugin development, and security hardening that elevate WordPress into enterprise-grade software.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-mono font-bold text-sm">
              03
            </div>
            <h4 className="font-bold text-slate-950 text-sm font-heading">Automated Infrastructure</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Terraform and OpenTofu IaC pipelines ensuring identical, reproducible staging and production clusters with zero manual drift.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center font-mono font-bold text-sm">
              04
            </div>
            <h4 className="font-bold text-slate-950 text-sm font-heading">Complete IP Ownership</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              You retain 100% full ownership of all repositories, pipelines, design token assets, and deployment scripts upon delivery.
            </p>
          </div>
        </div>
      </div>

      {/* Compliance & Guarantees */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
            <Lock className="w-4 h-4" />
            <span>Guaranteed Protections</span>
          </div>
          <h2 className="text-3xl font-extrabold font-heading">
            Uncompromising Standards for Enterprise Peace of Mind
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Every engagement includes 100% intellectual property assignment, dedicated NDA protection, strict data residency controls, and direct Slack/Teams shared channels.
          </p>
        </div>

        <div className="space-y-3 font-mono text-xs text-slate-300">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>99.99% Uptime SLA with financial credit backing</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Complete Git repository & CI/CD pipeline handover</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>15-minute emergency response time for Tier-1 incidents</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center space-y-6 pt-4">
        <h2 className="text-3xl font-bold text-slate-950 font-heading">
          Ready to partner with Solvera Tech Labs?
        </h2>
        <button
          onClick={() => onNavigate('/contact')}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg transition-all cursor-pointer"
        >
          <span>Schedule an Architecture Discovery Call</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
