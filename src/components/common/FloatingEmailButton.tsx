import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, X, Sparkles } from 'lucide-react';
import { SiteSettings } from '../../types';

interface FloatingEmailButtonProps {
  settings: SiteSettings | null;
  onNavigateContact?: () => void;
}

export const FloatingEmailButton: React.FC<FloatingEmailButtonProps> = ({
  settings,
  onNavigateContact,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = settings?.contact_email || 'consulting@solvera-tech.com';

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating Popup Card */}
      {isOpen && (
        <div className="mb-3 w-80 bg-slate-950 text-white border border-slate-800 rounded-2xl p-5 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-800">
            <div className="space-y-0.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-950/80 text-red-400 text-[10px] font-mono font-medium border border-red-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                <span>Direct Engineering Desk</span>
              </div>
              <h4 className="text-sm font-bold text-white font-heading">
                Talk to a Principal Architect
              </h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close popup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-300 py-3 leading-relaxed">
            Need urgent architecture review, WordPress engineering, or cloud diagnosis? We respond within 1 business day.
          </p>

          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
            <div className="truncate text-xs font-mono text-slate-200">
              {email}
            </div>
            <button
              onClick={handleCopyEmail}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs transition-colors shrink-0 flex items-center gap-1"
              title="Copy Email Address"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] text-emerald-400 font-semibold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <a
              href={`mailto:${email}?subject=Technical%20Consulting%20Inquiry%20-%20Solvera%20Tech%20Labs&body=Hi%20Solvera%20Team,%0A%0AWe%20would%20like%20to%20discuss%20our%20system%20requirements...`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md transition-all active:scale-[0.98]"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Launch Mail App</span>
            </a>
            {onNavigateContact && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onNavigateContact();
                }}
                className="inline-flex items-center justify-center p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 transition-colors"
                title="Open Web Contact Form"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-slate-950 text-white border border-slate-800 shadow-2xl hover:border-red-600/60 hover:shadow-red-900/20 hover:scale-105 transition-all duration-200 focus:outline-none"
        aria-label="Contact via email"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
        </span>
        
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-red-400 group-hover:text-red-300 transition-colors" />
          <span className="text-xs font-bold font-mono tracking-wide hidden sm:inline-block">
            Email Us
          </span>
        </div>

        {/* Small badge count/sparkle */}
        <div className="w-5 h-5 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
          <Sparkles className="w-3 h-3" />
        </div>
      </button>
    </div>
  );
};
