import React, { useState } from 'react';
import { 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Mail, 
  Phone, 
  Building, 
  User, 
  MessageSquare,
  Sparkles,
  Loader2
} from 'lucide-react';
import { leadFormSchema } from '../lib/zodSchemas';
import { db } from '../lib/supabase';
import { SiteSettings, Service } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { FileUpload } from '../components/common/FileUpload';

interface ContactViewProps {
  settings: SiteSettings;
  services: Service[];
  onNavigate: (path: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  settings,
  services,
  onNavigate,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service_interested: 'Web Development (Next.js / React)',
    budget_range: '$10,000 - $25,000',
    timeline: 'Within 30 Days',
    message: '',
    honeypot: '', // bot trap
  });

  const [attachmentUrl, setAttachmentUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const budgetOptions = [
    '< $10,000 (Diagnostic Audit)',
    '$10,000 - $25,000 (Core Build)',
    '$25,000 - $50,000 (Scale & Infrastructure)',
    '$50,000+ (Enterprise Transformation)',
  ];

  const timelineOptions = [
    'Immediate (Next 7 Days)',
    'Within 30 Days',
    'Next Quarter (60-90 Days)',
    'Exploratory / Discovery',
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);

    // 1. Honeypot check: If bot filled the hidden honeypot field, simulate success silently without writing
    if (formData.honeypot) {
      setIsSubmitted(true);
      return;
    }

    // 2. Validate using Zod schema
    const validation = leadFormSchema.safeParse({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      company: formData.company || undefined,
      service_interest: formData.service_interested,
      budget_range: formData.budget_range,
      timeline: formData.timeline,
      message: formData.message,
    });

    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach(err => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    // 3. Submit to database
    setIsSubmitting(true);
    try {
      await db.createLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        company: formData.company || undefined,
        service_interest: formData.service_interested,
        service_interested: formData.service_interested,
        budget_range: formData.budget_range,
        timeline: formData.timeline,
        message: formData.message,
        attachment_url: attachmentUrl || undefined,
      });

      setIsSubmitted(true);
    } catch (err: any) {
      setSubmissionError(err?.message || 'Failed to submit inquiry. Please try again or contact us directly via email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <SEOHead
        title="Schedule Architecture Discovery | Contact Solvera Tech"
        description="Book a technical discovery session with Solvera Tech's principal architects. We review your system bottlenecks, cloud infrastructure, and project scope."
        canonicalPath="/contact"
        settings={settings}
      />

      <Breadcrumbs
        items={[{ name: 'Contact & Scoping', url: '/contact' }]}
        onNavigate={onNavigate}
      />

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-mono font-semibold border border-red-200">
          <span>Direct Engineering Inquiries</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-heading tracking-tight">
          Let’s Solve Your Core Technical Challenges
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Submit your project requirements below. Our Principal Architect will review your specifications and schedule a 30-minute technical roadmap call within 24 business hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: The Form */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xl">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-2xl font-extrabold text-slate-950 font-heading">
                  Discovery Request Received
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Your technical inquiry has been routed directly to our Principal Architecture Pod.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 max-w-md mx-auto space-y-1 text-left">
                <div className="flex justify-between">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-bold">{formData.service_interested}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">SLA Response Window:</span>
                  <span className="text-emerald-600 font-bold">&lt; 24 Business Hours</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      company: '',
                      service_interested: 'Web Development (Next.js / React)',
                      budget_range: '$10,000 - $25,000',
                      timeline: 'Within 30 Days',
                      message: '',
                      honeypot: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-mono font-semibold text-slate-700 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field (hidden from human users, catches bots) */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="honeypot"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={handleInputChange}
                />
              </div>

              {/* Row 1: Name & Work Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Alex Henderson"
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none transition-all ${
                        errors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-300 focus:border-red-600 focus:ring-1 focus:ring-red-600'
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-[11px] text-red-600 font-mono">{errors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">
                    Work Email <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="alex@company.com"
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none transition-all ${
                        errors.email ? 'border-red-500 bg-red-50/20' : 'border-slate-300 focus:border-red-600 focus:ring-1 focus:ring-red-600'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-[11px] text-red-600 font-mono">{errors.email}</p>}
                </div>
              </div>

              {/* Row 2: Company & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">
                    Company / Organization
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Apex Global Systems"
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">
                    Phone / Direct Line
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 019-2834"
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Service Selection */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-800 font-mono">
                  Primary Service Discipline Required <span className="text-red-600">*</span>
                </label>
                <select
                  name="service_interested"
                  value={formData.service_interested}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 bg-white"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Multi-Discipline Engineering Pod">
                    Multi-Discipline Engineering Pod (Custom Cross-Functional)
                  </option>
                </select>
              </div>

              {/* Row 4: Budget & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">
                    Anticipated Budget Range
                  </label>
                  <select
                    name="budget_range"
                    value={formData.budget_range}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 bg-white"
                  >
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800 font-mono">
                    Target Start Timeline
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 bg-white"
                  >
                    {timelineOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 5: Message & Architecture Requirements */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-800 font-mono">
                  Technical Problem or Project Scope <span className="text-red-600">*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Describe your current tech stack, main bottlenecks (latency, cloud bills, SEO, database locks), and target deliverables..."
                  className={`w-full p-4 text-sm border rounded-xl focus:outline-none transition-all ${
                    errors.message ? 'border-red-500 bg-red-50/20' : 'border-slate-300 focus:border-red-600 focus:ring-1 focus:ring-red-600'
                  }`}
                />
                {errors.message && <p className="text-[11px] text-red-600 font-mono">{errors.message}</p>}
              </div>

              {/* Optional File Attachment */}
              <div className="space-y-2">
                <FileUpload
                  value={attachmentUrl}
                  onChange={setAttachmentUrl}
                  bucket="lead-attachments"
                  label="Attach System Diagram or Architecture Spec (Optional)"
                  helperText="PDF, PNG, JPEG, SVG up to 5MB"
                />
              </div>

              {/* Submission Error Banner */}
              {submissionError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submissionError}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl text-base font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Transmitting Specs to Architects...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Technical Discovery Request</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Direct Info & Guarantees */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 text-white rounded-3xl p-7 border border-slate-800 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold">
                Direct Contact
              </div>
              <h3 className="text-xl font-bold font-heading">
                Solvera Tech Headquarters
              </h3>
            </div>

            <div className="space-y-4 text-xs font-mono text-slate-300">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-400">Engineering Inquiries:</div>
                  <a href={`mailto:${settings.contact_email}`} className="text-white hover:text-red-400 transition-colors font-bold">
                    {settings.contact_email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-400">Direct Office Phone:</div>
                  <a href={`tel:${settings.contact_phone}`} className="text-white hover:text-red-400 transition-colors font-bold">
                    {settings.contact_phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-400">Primary Office:</div>
                  <div className="text-white">{settings.contact_address}</div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 space-y-3">
              <div className="text-xs font-bold text-white font-heading">Engagement Commitments:</div>
              <div className="space-y-2 text-[11px] text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Strict NDA signed prior to code access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>No non-technical intermediaries</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Free initial architecture assessment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
