-- ====================================================================
-- SOLVERA TECH - PRODUCTION DATABASE SCHEMA & ROW LEVEL SECURITY (RLS)
-- Migration: 20260816000000_init_solveratech.sql
-- ====================================================================

-- 1. Profiles Table (References Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'editor', 'viewer')),
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated admins to read profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow users to update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- 2. Site Settings Table (Singleton Row for Global Branding, SEO & Analytics)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated admins to modify site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- 3. Services Table (6 Core Service Lines + SEO + Features)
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

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to published services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (published = true OR auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated admins to manage services"
  ON public.services FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- 4. Portfolio / Case Studies Table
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

ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to published portfolio"
  ON public.portfolio_items FOR SELECT
  TO anon, authenticated
  USING (published = true OR auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated admins to manage portfolio"
  ON public.portfolio_items FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- 5. Blog Categories Table
CREATE TABLE IF NOT EXISTS public.blog_categories (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT
);

ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to blog categories"
  ON public.blog_categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated admins to manage blog categories"
  ON public.blog_categories FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- 6. Blog Posts Table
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
  category_id TEXT NOT NULL REFERENCES public.blog_categories(id),
  category_name TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  read_time TEXT NOT NULL DEFAULT '5 min read',
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  published_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  featured BOOLEAN NOT NULL DEFAULT false,
  seo JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to published blog posts"
  ON public.blog_posts FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated admins to manage blog posts"
  ON public.blog_posts FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- 7. Testimonials Table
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

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to published testimonials"
  ON public.testimonials FOR SELECT
  TO anon, authenticated
  USING (published = true OR auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated admins to manage testimonials"
  ON public.testimonials FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- 8. Team Members Table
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

ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to published team members"
  ON public.team_members FOR SELECT
  TO anon, authenticated
  USING (published = true OR auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated admins to manage team members"
  ON public.team_members FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- 9. Leads / Contact Form Submissions Table
CREATE TABLE IF NOT EXISTS public.leads (
  id TEXT PRIMARY KEY DEFAULT ('lead-' || floor(extract(epoch from now()))::text || '-' || substr(md5(random()::text), 1, 6)),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service_interest TEXT NOT NULL,
  budget_range TEXT,
  timeline TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'contacted', 'archived')),
  ip_address TEXT,
  honeypot_flag BOOLEAN DEFAULT false,
  attachment_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Anonymous users may INSERT leads through public contact form
CREATE POLICY "Allow public submission of leads"
  ON public.leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated admins can view, update or delete leads
CREATE POLICY "Allow authenticated admins to view and manage leads"
  ON public.leads FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- 10. Redirects Table
CREATE TABLE IF NOT EXISTS public.redirects (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  source_path TEXT UNIQUE NOT NULL,
  destination_path TEXT NOT NULL,
  redirect_type INTEGER NOT NULL DEFAULT 301 CHECK (redirect_type IN (301, 302)),
  hits INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.redirects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to redirects"
  ON public.redirects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated admins to manage redirects"
  ON public.redirects FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- ====================================================================
-- STORAGE BUCKETS SETUP (Branding, Portfolio, Blog, Team)
-- ====================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('branding', 'branding', true),
  ('portfolio', 'portfolio', true),
  ('blog', 'blog', true),
  ('team', 'team', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies for Public Reading and Admin Uploads
CREATE POLICY "Public Access for Branding Media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id IN ('branding', 'portfolio', 'blog', 'team'));

CREATE POLICY "Admin Upload Access for Media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id IN ('branding', 'portfolio', 'blog', 'team'));

-- ====================================================================
-- SEED DATA INITIALIZATION
-- ====================================================================
INSERT INTO public.site_settings (
  id, site_name, tagline, logo_url, favicon_url, contact_email, contact_phone, address, working_hours
) VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Solvera Tech',
  'Precision IT Consulting, Cloud Infrastructure & Modern Web Engineering',
  NULL,
  NULL,
  'consulting@solvera-tech.com',
  '+1 (415) 890-3420',
  '580 Howard Street, Suite 400, San Francisco, CA 94105',
  'Mon – Fri: 08:00 – 18:00 PST (24/7 Priority SLA for Enterprise Tier)'
) ON CONFLICT (id) DO NOTHING;
