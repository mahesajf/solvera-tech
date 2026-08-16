import React, { useState } from 'react';
import { Shield, FileCheck, Lock, ArrowLeft } from 'lucide-react';
import { SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';

interface LegalViewProps {
  type: 'privacy' | 'terms';
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ type, settings, onNavigate }) => {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service & Engagement';
  const effectiveDate = 'January 1, 2026';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SEOHead
        title={`${title} | Solvera Tech`}
        description={`Read Solvera Tech's ${title} regarding data security, intellectual property transfer, and enterprise engagement terms.`}
        canonicalPath={isPrivacy ? '/privacy' : '/terms'}
        settings={settings}
      />

      <Breadcrumbs
        items={[{ name: title, url: isPrivacy ? '/privacy' : '/terms' }]}
        onNavigate={onNavigate}
      />

      {/* Header */}
      <div className="space-y-4 border-b border-slate-200 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-mono font-semibold">
          <Shield className="w-3.5 h-3.5 text-red-600" />
          <span>Legal & Compliance Standard</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-heading">
          {title}
        </h1>
        <p className="text-xs font-mono text-slate-500">
          Last Revised & Effective: {effectiveDate} • Entity: Solvera Tech LLC
        </p>
      </div>

      {/* Document Content */}
      <div className="prose prose-slate max-w-none text-sm leading-relaxed space-y-6">
        {isPrivacy ? (
          <>
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950 font-heading">1. Commitment to Data Protection</h2>
              <p className="text-slate-600">
                Solvera Tech LLC ("Solvera Tech", "we", "us", or "our") respects the privacy and confidentiality of our clients, prospective partners, and site visitors. This Privacy Policy details how we collect, handle, protect, and process data submitted through our website and engineering communication channels.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950 font-heading">2. Information We Collect</h2>
              <p className="text-slate-600">
                We collect information directly provided by you during contact discovery requests, including your name, email address, phone number, company name, project specifications, and architectural diagrams. We also collect standard technical telemetry (IP address, browser user-agent, referrers) strictly for anti-spam verification and site performance monitoring.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950 font-heading">3. Use of Technical & Contact Information</h2>
              <p className="text-slate-600">
                All submitted information is strictly used to evaluate technical project feasibility, communicate architecture recommendations, execute contracts, and provide engineering consulting. We do not sell, rent, or monetize your contact or business data under any circumstances.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950 font-heading">4. Security & Encryption Standards</h2>
              <p className="text-slate-600">
                We adhere to strict industry-standard security protocols, including TLS 1.3 encryption in transit, AES-256 encryption at rest, and zero-trust internal access controls. Project files and architectural diagrams uploaded via our discovery forms are stored in isolated encrypted storage buckets with automated retention policies.
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950 font-heading">1. Consulting Engagement Scope</h2>
              <p className="text-slate-600">
                All engineering services, architectural audits, and dedicated pod agreements delivered by Solvera Tech LLC are governed by these Terms of Service in conjunction with specific Master Services Agreements (MSAs) and Statements of Work (SOWs).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950 font-heading">2. Intellectual Property (IP) Ownership</h2>
              <p className="text-slate-600">
                Unless explicitly agreed otherwise in writing, all source code, database schemas, automated CI/CD configurations, custom design tokens, and technical documentation authored by Solvera Tech for a client are 100% transferred and assigned to the client upon receipt of contractually agreed payments.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950 font-heading">3. Confidentiality & Non-Disclosure (NDA)</h2>
              <p className="text-slate-600">
                Solvera Tech maintains strict mutual confidentiality regarding all proprietary algorithms, business metrics, customer data, and system credentials shared during discovery or active sprint execution.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950 font-heading">4. Service Level Agreements (SLAs)</h2>
              <p className="text-slate-600">
                For clients subscribed to 24/7 SLA Operations, uptime targets of 99.99% and sub-15 minute incident response times are backed by contractual service credits as outlined in the dedicated SLA schedule.
              </p>
            </section>
          </>
        )}
      </div>

      <div className="pt-6 border-t border-slate-200">
        <button
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-600 hover:text-red-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </button>
      </div>
    </div>
  );
};
