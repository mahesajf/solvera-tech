-- ====================================================================
-- SOLVERA TECH LABS - COMPLETE SUPABASE MIGRATION SCRIPT
-- Project: https://nhzsxdpactiycagzxoxj.supabase.co
-- ====================================================================

-- 1. Site Settings (Global Branding, Contact & SEO)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY,
  site_name TEXT NOT NULL DEFAULT 'Solvera Tech',
  tagline TEXT NOT NULL DEFAULT 'Precision IT Consulting, Cloud Infrastructure & Modern Web Engineering',
  logo_url TEXT,
  favicon_url TEXT,
  contact_email TEXT NOT NULL DEFAULT 'consulting@solvera-tech.com',
  contact_phone TEXT NOT NULL DEFAULT '+1 (415) 890-3420',
  address TEXT NOT NULL DEFAULT '580 Howard Street, Suite 400, San Francisco, CA 94105',
  working_hours TEXT DEFAULT 'Mon – Fri: 08:00 – 18:00 PST (24/7 Priority SLA for Enterprise Tier)',
  social_links JSONB NOT NULL DEFAULT '{"linkedin": "https://linkedin.com/company/solvera-tech", "github": "https://github.com/solvera-tech", "twitter": "https://twitter.com/solveratech"}'::jsonb,
  seo_defaults JSONB NOT NULL DEFAULT '{"meta_title": "Solvera Tech | IT Consulting & Cloud Architecture", "meta_description": "We diagnose complex system bottlenecks, engineer resilient cloud infrastructures, and build high-performance web applications.", "site_url": "https://solvera-tech.com"}'::jsonb,
  analytics_ids JSONB NOT NULL DEFAULT '{"google_analytics": "G-SOLVERA2026", "google_tag_manager": "GTM-SOLV99"}'::jsonb,
  search_console_verification TEXT DEFAULT 'google-site-verification=sv_9a87d6f54c3b2a1',
  bing_verification TEXT DEFAULT 'msvalidate.01=BING_SOLVERA_TOKEN_2026',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Services (6 Core Disciplines + WordPress Architecture)
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Code2',
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  features TEXT[] NOT NULL DEFAULT '{}',
  deliverables TEXT[] NOT NULL DEFAULT '{}',
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  position INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  pricing_starting TEXT,
  sla TEXT,
  seo JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Portfolio / Case Studies
CREATE TABLE IF NOT EXISTS public.portfolio_items (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  client TEXT NOT NULL,
  industry TEXT NOT NULL,
  cover_image_url TEXT NOT NULL,
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  summary TEXT NOT NULL,
  challenge TEXT NOT NULL,
  solution TEXT NOT NULL,
  results TEXT NOT NULL,
  metrics JSONB NOT NULL DEFAULT '[]'::jsonb,
  tags TEXT[] NOT NULL DEFAULT '{}',
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  published BOOLEAN NOT NULL DEFAULT true,
  featured BOOLEAN NOT NULL DEFAULT false,
  seo JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Blog Categories
CREATE TABLE IF NOT EXISTS public.blog_categories (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT
);

-- 5. Blog Posts / Technical Whitepapers
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  cover_image_url TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  author_id TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL,
  author_avatar TEXT NOT NULL,
  category_id TEXT NOT NULL REFERENCES public.blog_categories(id) ON DELETE CASCADE,
  category_name TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  read_time TEXT NOT NULL DEFAULT '5 min read',
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  published_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  featured BOOLEAN NOT NULL DEFAULT false,
  seo JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 6. Testimonials
CREATE TABLE IF NOT EXISTS public.testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  photo_url TEXT NOT NULL,
  quote TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  project_type TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 7. Team Members
CREATE TABLE IF NOT EXISTS public.team_members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  photo_url TEXT NOT NULL,
  bio TEXT NOT NULL,
  expertise TEXT[] NOT NULL DEFAULT '{}',
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  position INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true
);

-- 8. Hero Slides (Dynamic Multi-Slide Carousel)
CREATE TABLE IF NOT EXISTS public.hero_slides (
  id TEXT PRIMARY KEY,
  badge_text TEXT,
  title_prefix TEXT,
  title_highlight TEXT,
  title_suffix TEXT,
  description TEXT,
  cta_primary_text TEXT,
  cta_primary_link TEXT,
  cta_secondary_text TEXT,
  cta_secondary_link TEXT,
  metric_value TEXT,
  metric_label TEXT,
  background_image_url TEXT,
  position INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 9. Media Items (Asset Manager Repository)
CREATE TABLE IF NOT EXISTS public.media_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  file_name TEXT NOT NULL,
  url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  file_type TEXT NOT NULL DEFAULT 'image',
  mime_type TEXT,
  file_size_kb NUMERIC DEFAULT 0,
  dimensions TEXT,
  alt_text TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 10. Leads & Client Acquisition Inquiries
CREATE TABLE IF NOT EXISTS public.leads (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service_interest TEXT NOT NULL,
  budget_range TEXT,
  timeline TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  ip_address TEXT,
  honeypot_flag BOOLEAN DEFAULT false,
  attachment_url TEXT,
  internal_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 11. Redirect Rules (301 / 302 SEO Manager)
CREATE TABLE IF NOT EXISTS public.redirects (
  id TEXT PRIMARY KEY,
  source_path TEXT UNIQUE NOT NULL,
  destination_path TEXT NOT NULL,
  redirect_type INTEGER NOT NULL DEFAULT 301 CHECK (redirect_type IN (301, 302)),
  hits INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 12. User Profiles & Operator Roles
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor',
  password TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.redirects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- Grant Full Access to Anon & Authenticated via Public APIs
CREATE POLICY "Public Read/Write site_settings" ON public.site_settings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write services" ON public.services FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write portfolio_items" ON public.portfolio_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write blog_categories" ON public.blog_categories FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write blog_posts" ON public.blog_posts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write testimonials" ON public.testimonials FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write team_members" ON public.team_members FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write hero_slides" ON public.hero_slides FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write media_items" ON public.media_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write leads" ON public.leads FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write redirects" ON public.redirects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read/Write user_profiles" ON public.user_profiles FOR ALL USING (true) WITH CHECK (true);

-- ====================================================================
-- STORAGE BUCKETS SETUP
-- ====================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('branding', 'branding', true),
  ('portfolio', 'portfolio', true),
  ('blog', 'blog', true),
  ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Access Media Buckets"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id IN ('branding', 'portfolio', 'blog', 'media'));

CREATE POLICY "Public Upload Media Buckets"
  ON storage.objects FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id IN ('branding', 'portfolio', 'blog', 'media'));
