import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Terminal, 
  CheckCircle2, 
  Cpu, 
  TrendingUp, 
  Code2, 
  Cloud, 
  Palette, 
  FileText, 
  Clock, 
  Star, 
  Layers, 
  Zap, 
  Server,
  Lock,
  ChevronRight,
  Globe2
} from 'lucide-react';
import { Service, PortfolioItem, BlogPost, Testimonial, SiteSettings, HeroSlide } from '../types';
import { DiagnosticMatrix } from '../components/common/DiagnosticMatrix';
import { HeroSlider } from '../components/home/HeroSlider';
import { SEOHead } from '../components/common/SEOHead';
import { generateOrganizationSchema, generateAggregateRatingSchema } from '../lib/seo';
import { initialHeroSlides } from '../data/seedData';

interface HomeViewProps {
  settings: SiteSettings;
  services: Service[];
  portfolio: PortfolioItem[];
  blogPosts: BlogPost[];
  testimonials: Testimonial[];
  heroSlides?: HeroSlide[];
  onNavigate: (path: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  settings,
  services,
  portfolio,
  blogPosts,
  testimonials,
  heroSlides = initialHeroSlides,
  onNavigate,
}) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-6 h-6 text-red-600" />;
      case 'Globe2': return <Globe2 className="w-6 h-6 text-emerald-600" />;
      case 'Cloud': return <Cloud className="w-6 h-6 text-sky-600" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-teal-600" />;
      case 'Palette': return <Palette className="w-6 h-6 text-amber-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-indigo-600" />;
      case 'FileText': return <FileText className="w-6 h-6 text-purple-600" />;
      default: return <Code2 className="w-6 h-6 text-red-600" />;
    }
  };

  const featuredPortfolio = portfolio.filter(p => p.featured).slice(0, 3);
  const featuredPosts = blogPosts.slice(0, 3);
  const orgSchema = generateOrganizationSchema(settings);
  const ratingSchema = generateAggregateRatingSchema(testimonials, settings);

  return (
    <div className="space-y-20 sm:space-y-28 pb-24">
      <SEOHead
        settings={settings}
        canonicalPath="/"
        jsonLd={[orgSchema, ratingSchema].filter(Boolean)}
      />

      {/* SECTION 1: DYNAMIC HERO SLIDER & SYSTEM DIAGNOSTIC */}
      <section className="pt-6 sm:pt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <HeroSlider slides={heroSlides} onNavigate={onNavigate} />

        {/* SIGNATURE ELEMENT: SOLVERA DIAGNOSTIC MATRIX */}
        <div className="pt-2">
          <div className="text-center sm:text-left mb-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
              Live Interactive Diagnostic Engine
            </span>
          </div>
          <DiagnosticMatrix />
        </div>
      </section>

      {/* SECTION 2: 6 CORE SERVICE LINES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-red-600 font-bold">
              Engineering Disciplines
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-heading">
              Six Core Service Lines Built for Total Technical Alignment
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We do not outsource or use generic templates. Every discipline is staffed by senior domain specialists with deep production experience.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700 transition-colors self-start md:self-auto"
          >
            <span>Explore All 6 Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              onClick={() => onNavigate(`/services/${service.slug}`)}
              className="bg-white rounded-2xl border border-slate-200 p-7 hover:border-red-600/60 hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:scale-110 group-hover:border-red-200 group-hover:bg-red-50/50 transition-all duration-200">
                  {getServiceIcon(service.icon_name)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-950 group-hover:text-red-600 transition-colors font-heading">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">
                    {service.summary}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {service.tech_stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono font-medium text-slate-500">
                  {service.pricing_starting || 'Custom Scoping'}
                </span>
                <span className="text-xs font-bold text-red-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  <span>View Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: FEATURED CASE STUDIES & METRICS */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold">
                Proven Client Outcomes
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                Verifiable Engineering Results for High-Stakes Enterprises
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Real architectures, zero placeholders. How we stabilized trading systems, scaled Kubernetes clusters, and delivered massive organic search lift.
              </p>
            </div>
            <button
              onClick={() => onNavigate('/portfolio')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold font-mono border border-slate-700 transition-colors self-start md:self-auto"
            >
              <span>View All 5 Case Studies</span>
              <ArrowRight className="w-4 h-4 text-red-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredPortfolio.map((item) => (
              <div
                key={item.id}
                onClick={() => onNavigate(`/portfolio`)}
                className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-video w-full overflow-hidden relative">
                    <img
                      src={item.cover_image_url}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-950/80 backdrop-blur-md text-[11px] font-mono font-medium text-red-400 border border-slate-800">
                      {item.industry}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="text-xs font-mono text-slate-400">{item.client}</div>
                    <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors font-heading leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>

                    {/* Metric Highlights Grid */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      {item.metrics.slice(0, 2).map((m, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                          <div className="text-base font-extrabold text-emerald-400 font-mono">{m.value}</div>
                          <div className="text-[10px] text-slate-400 font-medium truncate">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between text-xs font-semibold text-red-400">
                  <span>Read Full Technical Architecture</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CLIENT TESTIMONIALS & ENDORSEMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="text-xs font-mono uppercase tracking-wider text-red-600 font-bold">
            Executive Endorsements
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-heading">
            Trusted by CTOs, VPs of Engineering & Product Leaders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-6 shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={testimonial.photo_url}
                  alt={testimonial.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900">{testimonial.name}</div>
                  <div className="text-[11px] text-slate-500">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: LATEST ENGINEERING BLOG */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-red-600 font-bold">
              Engineering Insights
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-heading">
              Technical Deep Dives, Benchmarks & Architecture Guides
            </h2>
          </div>
          <button
            onClick={() => onNavigate('/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700 transition-colors self-start md:self-auto"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => onNavigate(`/blog/${post.slug}`)}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-red-600/60 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={post.cover_image_url}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span className="text-red-600 font-semibold">{post.category_name}</span>
                    <span>{post.read_time}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 group-hover:text-red-600 transition-colors font-heading leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 mt-4">
                <span>By {post.author_name}</span>
                <span className="font-semibold text-red-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  Read Article
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 7: FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-14 border border-slate-800 relative overflow-hidden text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-red-400 text-xs font-mono border border-slate-800">
              <Terminal className="w-3.5 h-3.5" />
              <span>Direct Principal Engineering Access</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-tight">
              Ready to eliminate technical drag and scale with precision?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Book a no-obligation technical discovery call with our Principal Architect. We review your architecture, identify immediate wins, and outline a concrete remediation plan.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold bg-red-600 hover:bg-red-700 text-white shadow-xl transition-all active:scale-[0.98]"
            >
              <span>Schedule Technical Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('/pricing')}
              className="w-full sm:w-auto px-7 py-4 rounded-xl text-base font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors"
            >
              <span>Review Engagement Models</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
