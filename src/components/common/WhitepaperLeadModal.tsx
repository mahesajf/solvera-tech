import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  CheckCircle2, 
  X, 
  ShieldCheck, 
  ArrowRight,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { db } from '../../lib/supabase';
import { Lead } from '../../types';

interface WhitepaperLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  whitepaperTitle?: string;
  pdfUrl?: string;
}

export const WhitepaperLeadModal: React.FC<WhitepaperLeadModalProps> = ({
  isOpen,
  onClose,
  whitepaperTitle = 'The 2026 Enterprise Cloud Modernization & WordPress Playbook',
  pdfUrl = 'https://solvera-tech.com/downloads/2026-enterprise-cloud-optimization-guide.pdf'
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const lead: Lead = {
      id: `lead-wp-${Date.now()}`,
      created_at: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || 'Enterprise Prospect',
      service_interest: 'Whitepaper: ' + whitepaperTitle,
      budget_range: 'Technical Research / Lead Magnet',
      message: `Downloaded Whitepaper: ${whitepaperTitle}`,
      status: 'new',
      internal_notes: 'Whitepaper Lead Magnet download. Auto-tagged for nurturing outreach.'
    };

    try {
      await db.submitLead(lead);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to process download. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden animate-fade-in relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 bg-slate-900 text-white">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600/20 text-red-400 border border-red-500/30 text-[10px] font-bold uppercase tracking-wider mb-2 font-mono">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Executive Engineering Whitepaper</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            {whitepaperTitle}
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Free 38-page blueprint covering sub-second TTFB, headless CMS pipelines, and AWS/GCP cost containment.
          </p>
        </div>

        <div className="p-6">
          {isSuccess ? (
            <div className="py-6 text-center space-y-4 animate-fade-in">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-slate-950 font-heading">
                Whitepaper Ready for Download!
              </h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                We have unlocked your download access and sent a permanent copy to <strong>{email}</strong>.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Whitepaper (PDF, 2.4MB)</span>
                </a>
                <button
                  onClick={onClose}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-900 border border-red-200 rounded-xl text-xs">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Work Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="sarah@enterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">Company / Organization</label>
                <input
                  type="text"
                  placeholder="e.g. Apex Global Tech"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Zero spam guarantee. Unsubscribe at any time with one click.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-red-600 hover:bg-red-700 disabled:bg-slate-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all"
              >
                {isSubmitting ? (
                  <span>Generating Secure Download Link...</span>
                ) : (
                  <>
                    <span>Unlock Free Instant Download</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
