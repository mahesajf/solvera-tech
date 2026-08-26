import React, { useState, useEffect, useCallback } from 'react';
import { 
  SiteSettings, 
  Service, 
  PortfolioItem, 
  BlogPost, 
  BlogCategory, 
  Testimonial, 
  TeamMember, 
  Lead, 
  RedirectRule, 
  FAQItem,
  HeroSlide
} from './types';
import { db } from './lib/supabase';
import { faqItems as defaultFaqs, initialSiteSettings, initialHeroSlides } from './data/seedData';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingEmailButton } from './components/common/FloatingEmailButton';
import { QuickAuditModal } from './components/common/QuickAuditModal';

import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

// Public Views
import { HomeView } from './views/HomeView';
import { ServicesIndexView } from './views/ServicesIndexView';
import { ServiceDetailView } from './views/ServiceDetailView';
import { PortfolioView } from './views/PortfolioView';
import { BlogView } from './views/BlogView';
import { BlogPostView } from './views/BlogPostView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { TestimonialsView } from './views/TestimonialsView';
import { FAQView } from './views/FAQView';
import { LegalView } from './views/LegalView';
import { NotFoundView } from './views/NotFoundView';

// Admin View Layout
import { AdminLayout } from './views/admin/AdminLayout';

function resolveCurrentPath(): string {
  if (typeof window === 'undefined') return '/';
  
  // 1. Check Query Parameter: ?page=admin, ?path=/admin, ?p=admin, ?view=admin
  const urlParams = new URLSearchParams(window.location.search);
  const queryPath = urlParams.get('path') || urlParams.get('page') || urlParams.get('p') || urlParams.get('view');
  if (queryPath) {
    return queryPath.startsWith('/') ? queryPath : `/${queryPath}`;
  }

  // 2. Check Hash Route: /#/admin or /#admin
  const hash = window.location.hash;
  if (hash) {
    const cleanHash = hash.replace(/^#\/?/, '/');
    if (cleanHash && cleanHash !== '/') {
      return cleanHash;
    }
  }

  // 3. Standard Pathname
  return window.location.pathname || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(resolveCurrentPath);

  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [services, setServices] = useState<Service[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(initialHeroSlides);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [redirects, setRedirects] = useState<RedirectRule[]>([]);
  const [faqs] = useState<FAQItem[]>(defaultFaqs);
  const [isLoading, setIsLoading] = useState(true);
  const [isQuickAuditOpen, setIsQuickAuditOpen] = useState(false);

  // Central data loader
  const loadData = useCallback(async () => {
    try {
      const [
        loadedSettings,
        loadedServices,
        loadedPortfolio,
        loadedPosts,
        loadedCategories,
        loadedReviews,
        loadedTeam,
        loadedSlides,
        loadedLeads,
        loadedRedirects,
      ] = await Promise.all([
        db.getSettings(),
        db.getServices(true),
        db.getPortfolio(true),
        db.getBlogPosts(true),
        db.getBlogCategories(),
        db.getTestimonials(true),
        db.getTeamMembers(true),
        db.getHeroSlides(true),
        db.getLeads(),
        db.getRedirects(),
      ]);

      setSettings(loadedSettings);
      setServices(loadedServices);
      setPortfolio(loadedPortfolio);
      setBlogPosts(loadedPosts);
      setCategories(loadedCategories);
      setTestimonials(loadedReviews);
      setTeamMembers(loadedTeam);
      setHeroSlides(loadedSlides.length > 0 ? loadedSlides : initialHeroSlides);
      setLeads(loadedLeads);
      setRedirects(loadedRedirects);
    } catch (err) {
      console.error('Failed to load application data:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle browser popstate & hash navigation (Back / Forward / Direct Link)
  useEffect(() => {
    const handleUrlChange = () => {
      setCurrentPath(resolveCurrentPath());
    };
    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  // Central Router Navigation Function
  const navigate = useCallback((path: string, replace = false) => {
    // Check if target matches an active 301/302 Redirect Rule
    const matchedRule = redirects.find(r => r.source_path.toLowerCase() === path.toLowerCase());
    let resolvedPath = path;

    if (matchedRule) {
      resolvedPath = matchedRule.destination_path;
      // Increment hit counter asynchronously
      db.saveRedirect({ ...matchedRule, hits: matchedRule.hits + 1 });
    }

    if (typeof window !== 'undefined') {
      if (replace) {
        window.history.replaceState({}, '', resolvedPath);
      } else {
        window.history.pushState({}, '', resolvedPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPath(resolvedPath);
  }, [redirects]);

  // Auto-resolve redirects on initial load
  useEffect(() => {
    const matchedRule = redirects.find(r => r.source_path.toLowerCase() === currentPath.toLowerCase());
    if (matchedRule) {
      navigate(matchedRule.destination_path, true);
    }
  }, [currentPath, redirects, navigate]);

  // Helper function to dynamically update meta tags for each page view (SEO Performance)
  const updateMetaTags = useCallback((title: string, description: string, urlPath: string) => {
    const siteName = settings.site_name || 'Solvera Tech';
    const finalTitle = title ? `${title} | ${siteName}` : siteName;
    document.title = finalTitle;
    
    // Helper to safely set meta tags
    const setMeta = (name: string, content: string, isProperty = false) => {
      if (!content) return;
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Update standard meta descriptions and open graph tags
    setMeta('description', description);
    setMeta('og:title', finalTitle, true);
    setMeta('og:description', description, true);
    setMeta('og:type', 'website', true);
    setMeta('og:site_name', siteName, true);
    setMeta('twitter:title', finalTitle);
    setMeta('twitter:description', description);
    
    // Manage Canonical URL to prevent duplicate content penalty
    const baseUrl = settings.seo_defaults?.site_url?.replace(/\/$/, '') || window.location.origin;
    const finalCanonical = `${baseUrl}${urlPath.startsWith('/') ? urlPath : `/${urlPath}`}`;
    setMeta('og:url', finalCanonical, true);
    
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', finalCanonical);
  }, [settings]);

  // Trigger SEO meta tags update whenever route or data changes
  useEffect(() => {
    if (isLoading) return;

    let pageTitle = settings.seo_defaults?.meta_title || 'IT Consulting & Cloud Architecture';
    let pageDesc = settings.seo_defaults?.meta_description || settings.tagline;

    if (currentPath === '/') {
      pageTitle = 'Enterprise Cloud Architecture';
    } else if (currentPath === '/services') {
      pageTitle = 'Our Services';
    } else if (currentPath.startsWith('/services/')) {
      const slug = currentPath.split('/')[2];
      const srv = services.find(s => s.slug === slug);
      if (srv) {
        pageTitle = srv.seo?.meta_title || srv.title;
        pageDesc = srv.seo?.meta_description || srv.summary;
      }
    } else if (currentPath === '/portfolio') {
      pageTitle = 'Client Portfolio';
    } else if (currentPath.startsWith('/portfolio/')) {
      const slug = currentPath.split('/')[2];
      const port = portfolio.find(p => p.slug === slug);
      if (port) {
        pageTitle = port.seo?.meta_title || port.title;
        pageDesc = port.seo?.meta_description || port.summary;
      }
    } else if (currentPath === '/blog') {
      pageTitle = 'Technical Insights';
    } else if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.split('/')[2];
      const post = blogPosts.find(p => p.slug === slug);
      if (post) {
        pageTitle = post.seo?.meta_title || post.title;
        pageDesc = post.seo?.meta_description || post.excerpt;
      }
    } else if (currentPath === '/about') {
      pageTitle = 'About Us';
    } else if (currentPath === '/contact' || currentPath === '/pricing') {
      pageTitle = 'Contact Us';
    } else if (currentPath === '/testimonials') {
      pageTitle = 'Client Testimonials';
    } else if (currentPath === '/faq') {
      pageTitle = 'Frequently Asked Questions';
    } else if (currentPath === '/privacy') {
      pageTitle = 'Privacy Policy';
    } else if (currentPath === '/terms') {
      pageTitle = 'Terms of Service';
    } else if (currentPath.startsWith('/admin')) {
      pageTitle = 'Administrative Console';
    } else {
      pageTitle = 'Page Not Found';
    }

    updateMetaTags(pageTitle, pageDesc, currentPath);
  }, [currentPath, settings, services, portfolio, blogPosts, isLoading, updateMetaTags]);

  // Loading state skeleton
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center font-mono font-black text-white text-xl animate-pulse">
          S
        </div>
        <div className="text-xs font-mono text-slate-400">
          Initializing Solvera Systems Cluster...
        </div>
      </div>
    );
  }

  // Admin Route Guard & Isolation
  if (currentPath.startsWith('/admin')) {
    return (
      <AdminLayout
        settings={settings}
        services={services}
        portfolio={portfolio}
        posts={blogPosts}
        categories={categories}
        leads={leads}
        redirects={redirects}
        onRefreshData={loadData}
        onNavigatePublic={navigate}
      />
    );
  }

  // Published filter for public site views
  const publishedServices = services.filter(s => s.published);
  const publishedPortfolio = portfolio.filter(p => p.published);
  const publishedPosts = blogPosts.filter(p => p.status === 'published');
  const publishedTestimonials = testimonials.filter(t => t.published);

  // Dynamic Route Resolution
  const renderView = () => {
    // 1. Home
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomeView
          settings={settings}
          services={publishedServices}
          portfolio={publishedPortfolio}
          blogPosts={publishedPosts}
          testimonials={publishedTestimonials}
          heroSlides={heroSlides}
          onNavigate={navigate}
        />
      );
    }

    // 2. Services Index
    if (currentPath === '/services') {
      return (
        <ServicesIndexView
          services={publishedServices}
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 3. Service Detail Route (/services/:slug)
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '').split('?')[0].replace(/\/$/, '');
      const matchedService = services.find(s => s.slug === slug);
      if (matchedService) {
        return (
          <ServiceDetailView
            service={matchedService}
            allServices={publishedServices}
            portfolio={publishedPortfolio}
            settings={settings}
            onNavigate={navigate}
          />
        );
      }
      return <NotFoundView settings={settings} onNavigate={navigate} />;
    }

    // 4. Portfolio / Case Studies
    if (currentPath === '/portfolio' || currentPath === '/case-studies') {
      return (
        <PortfolioView
          portfolio={publishedPortfolio}
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 5. Portfolio Detail (/portfolio/:slug)
    if (currentPath.startsWith('/portfolio/')) {
      return (
        <PortfolioView
          portfolio={publishedPortfolio}
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 6. Blog Index
    if (currentPath === '/blog' || currentPath.startsWith('/blog?')) {
      return (
        <BlogView
          posts={publishedPosts}
          categories={categories}
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 7. Blog Post Detail (/blog/:slug)
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '').split('?')[0].replace(/\/$/, '');
      const matchedPost = blogPosts.find(p => p.slug === slug);
      if (matchedPost) {
        return (
          <BlogPostView
            post={matchedPost}
            allPosts={publishedPosts}
            settings={settings}
            onNavigate={navigate}
          />
        );
      }
      return <NotFoundView settings={settings} onNavigate={navigate} />;
    }

    // 8. About Page
    if (currentPath === '/about') {
      return (
        <AboutView
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 9. Contact / Scope Inquiries
    if (currentPath === '/contact' || currentPath === '/pricing') {
      return (
        <ContactView
          settings={settings}
          services={publishedServices}
          onNavigate={navigate}
        />
      );
    }

    // 11. Testimonials / Endorsements
    if (currentPath === '/testimonials') {
      return (
        <TestimonialsView
          testimonials={publishedTestimonials}
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 12. FAQ
    if (currentPath === '/faq') {
      return (
        <FAQView
          faqs={faqs}
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 13. Privacy Policy
    if (currentPath === '/privacy') {
      return (
        <LegalView
          type="privacy"
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 14. Terms of Service
    if (currentPath === '/terms') {
      return (
        <LegalView
          type="terms"
          settings={settings}
          onNavigate={navigate}
        />
      );
    }

    // 15. 404 Fallback
    return <NotFoundView settings={settings} onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans antialiased selection:bg-red-500 selection:text-white">
      {/* Global Header */}
      <Header
        settings={settings}
        services={publishedServices}
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenQuickAudit={() => setIsQuickAuditOpen(true)}
      />

      {/* Main View Container */}
      <main className="flex-1">
        <ErrorBoundary>
          {renderView()}
        </ErrorBoundary>
      </main>

      {/* Quick Architecture Audit Modal (High-converting CTA) */}
      <QuickAuditModal
        isOpen={isQuickAuditOpen}
        onClose={() => setIsQuickAuditOpen(false)}
        onSuccess={() => loadData()}
      />

      {/* Direct Contact Floating Action Button */}
      <FloatingEmailButton
        settings={settings}
        onNavigateContact={() => navigate('/contact')}
      />

      {/* Global Footer */}
      <Footer
        settings={settings}
        services={publishedServices}
        onNavigate={navigate}
      />
      
      {/* Vercel Analytics for production logging */}
      <Analytics />
      {/* Vercel Speed Insights for core web vitals */}
      <SpeedInsights />
    </div>
  );
}
