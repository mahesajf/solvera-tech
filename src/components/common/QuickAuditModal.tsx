import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  X, 
  CheckCircle2, 
  Send, 
  Clock, 
  Lock, 
  FileText, 
  ArrowRight,
  Zap,
  Server
} from 'lucide-react';
import { db } from '../../lib/supabase';
import { Lead } from '../../types';

interface QuickAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const QuickAuditModal: React.FC<QuickAuditModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    primary_challenge: 'cloud_modernization',
    tech_stack: '',
    monthly_cloud_spend: '$5k - $25k',
    urgency: 'Immediate (within 30 days)'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const fullMessage = `
[FREE ARCHITECTURE AUDIT REQUEST]
- Primary Challenge: ${formData.primary_challenge}
- Current Tech Stack: ${formData.tech_stack || 'Not specified'}
- Monthly Cloud Spend: ${formData.monthly_cloud_spend}
- Urgency Timeline: ${formData.urgency}
- Direct Phone: ${formData.phone || 'Not provided'}
    `.trim();

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      created_at: new Date().toISOString(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim() || 'Undisclosed Enterprise',
      service_interest: formData.primary_challenge,
      budget_range: formData.monthly_cloud_spend,
      message: fullMessage,
      status: 'new',
      internal_notes: 'Submitted via Quick 30-Min Architecture Audit Modal. 24-hr NDA guaranteed.'
    };

    try {
      await db.submitLead(newLead);
      setIsSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to submit request. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-fade-in relative max-h-[95vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-6 bg-slate-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600/20 text-red-400 border border-red-500/30 text-[11px] font-bold uppercase tracking-wider mb-2 font-mono">
            <Zap className="w-3.5 h-3.5" />
            <span>Priority Fast-Track Intake</span>
          </div>

          <h3 className="text-xl font-bold text-white font-heading">
            Request a Free 30-Minute Architecture Audit
          </h3>
          <p className="text-xs text-slate-300 mt-1 max-w-md">
            Directly connect with our Principal Cloud Solutions Architect. Receive actionable bottleneck diagnostics and an execution roadmap.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {isSuccess ? (
            <div className="py-8 text-center space-y-4 animate-fade-in">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-950 font-heading">
                Audit Request Confirmed!
              </h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Thank you, <strong>{formData.name}</strong>. Our Lead Solutions Architect is reviewing your infrastructure profile and will reach out to <strong>{formData.email}</strong> within 4 business hours with an mutual NDA and calendar invite.
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-left space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Mutual NDA Executed Prior to Technical Disclosure</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>Guaranteed response SLA: Under 4 hours</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold"
              >
                Close & Return
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 bg-red-50 text-red-900 border border-red-200 rounded-xl text-xs">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Corporate Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Company / Organization *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Health Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Phone / WhatsApp (Optional)</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Primary Technical Focus Area *</label>
                <select
                  value={formData.primary_challenge}
                  onChange={(e) => setFormData({ ...formData, primary_challenge: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none font-medium"
                >
                  <option value="cloud_modernization">Cloud Migration & AWS/GCP Cost Optimization</option>
                  <option value="wordpress_woocommerce">WordPress / WooCommerce Enterprise Modernization</option>
                  <option value="fullstack_react_next">High-Performance React/Next.js Web Application</option>
                  <option value="devops_sre">DevOps CI/CD & Kubernetes Cluster Hardening</option>
                  <option value="security_compliance">Zero-Trust Security & SOC2 / HIPAA Compliance Audit</option>
                  <option value="legacy_refactor">Legacy Codebase Refactoring & Technical Debt Relief</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Est. Monthly Cloud / IT Budget</label>
                  <select
                    value={formData.monthly_cloud_spend}
                    onChange={(e) => setFormData({ ...formData, monthly_cloud_spend: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                  >
                    <option value="<$5k/mo">&lt; $5,000 / month</option>
                    <option value="$5k - $25k">$5,000 – $25,000 / month</option>
                    <option value="$25k - $100k">$25,000 – $100,000 / month</option>
                    <option value="$100k+">$100,000+ / month (Tier 1 Enterprise)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Timeline / Urgency</label>
                  <select
                    value={formData.urgency}
                    onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                  >
                    <option value="Immediate (within 30 days)">Immediate (&lt; 30 days)</option>
                    <option value="1-3 Months">1 – 3 Months (Q3 Roadmap)</option>
                    <option value="Exploratory / Discovery">Exploratory / Discovery</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Current Tech Stack (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. AWS ECS, PostgreSQL, WordPress 6.x, React, Node.js"
                  value={formData.tech_stack}
                  onChange={(e) => setFormData({ ...formData, tech_stack: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                />
              </div>

              {/* Guarantees Box */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
                <div className="flex items-center gap-1.5 font-medium">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Strict NDA Protected</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5 text-red-600" />
                  <span>&lt; 4hr Response Time</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                  <Server className="w-3.5 h-3.5 text-slate-600" />
                  <span>Zero Vendor Lock-in</span>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 disabled:bg-slate-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  {isSubmitting ? (
                    <span>Submitting Technical Profile...</span>
                  ) : (
                    <>
                      <span>Submit & Schedule Technical Audit</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
