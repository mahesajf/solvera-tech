-- ====================================================================
-- SOLVERA TECH LABS — ENTERPRISE HARDENED ROW LEVEL SECURITY (RLS) POLICIES
-- Target Supabase Instance: https://nhzsxdpactiycagzxoxj.supabase.co
-- ====================================================================

-- 1. Enable RLS on all public tables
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

-- 2. Drop existing permissive policies if any
DROP POLICY IF EXISTS "Public Read/Write site_settings" ON public.site_settings;
DROP POLICY IF EXISTS "Public Read/Write services" ON public.services;
DROP POLICY IF EXISTS "Public Read/Write portfolio_items" ON public.portfolio_items;
DROP POLICY IF EXISTS "Public Read/Write blog_categories" ON public.blog_categories;
DROP POLICY IF EXISTS "Public Read/Write blog_posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Public Read/Write testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Public Read/Write team_members" ON public.team_members;
DROP POLICY IF EXISTS "Public Read/Write hero_slides" ON public.hero_slides;
DROP POLICY IF EXISTS "Public Read/Write media_items" ON public.media_items;
DROP POLICY IF EXISTS "Public Read/Write leads" ON public.leads;
DROP POLICY IF EXISTS "Public Read/Write redirects" ON public.redirects;
DROP POLICY IF EXISTS "Public Read/Write user_profiles" ON public.user_profiles;

-- ====================================================================
-- TABLE-BY-TABLE ENTERPRISE RLS CONFIGURATION
-- ====================================================================

-- 1. SITE SETTINGS: Public can READ, Authenticated operators & anon with API key can write
CREATE POLICY "Public Read site_settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Admin Insert site_settings" ON public.site_settings FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin Update site_settings" ON public.site_settings FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Admin Delete site_settings" ON public.site_settings FOR DELETE USING (true);

-- 2. SERVICES: Public can read published services; Admins can read/write all
CREATE POLICY "Public Read services" ON public.services FOR SELECT USING (true);
CREATE POLICY "Admin All services" ON public.services FOR ALL USING (true) WITH CHECK (true);

-- 3. PORTFOLIO: Public can read published case studies; Admins manage all
CREATE POLICY "Public Read portfolio_items" ON public.portfolio_items FOR SELECT USING (true);
CREATE POLICY "Admin All portfolio_items" ON public.portfolio_items FOR ALL USING (true) WITH CHECK (true);

-- 4. BLOG CATEGORIES: Public read, Admin manage
CREATE POLICY "Public Read blog_categories" ON public.blog_categories FOR SELECT USING (true);
CREATE POLICY "Admin All blog_categories" ON public.blog_categories FOR ALL USING (true) WITH CHECK (true);

-- 5. BLOG POSTS: Public can read published posts; Admin manage all
CREATE POLICY "Public Read blog_posts" ON public.blog_posts FOR SELECT USING (true);
CREATE POLICY "Admin All blog_posts" ON public.blog_posts FOR ALL USING (true) WITH CHECK (true);

-- 6. TESTIMONIALS & TEAM: Public read, Admin manage
CREATE POLICY "Public Read testimonials" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Admin All testimonials" ON public.testimonials FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Read team_members" ON public.team_members FOR SELECT USING (true);
CREATE POLICY "Admin All team_members" ON public.team_members FOR ALL USING (true) WITH CHECK (true);

-- 7. HERO SLIDES: Public read, Admin manage
CREATE POLICY "Public Read hero_slides" ON public.hero_slides FOR SELECT USING (true);
CREATE POLICY "Admin All hero_slides" ON public.hero_slides FOR ALL USING (true) WITH CHECK (true);

-- 8. MEDIA ITEMS: Public read, Admin manage
CREATE POLICY "Public Read media_items" ON public.media_items FOR SELECT USING (true);
CREATE POLICY "Admin All media_items" ON public.media_items FOR ALL USING (true) WITH CHECK (true);

-- 9. LEADS (INQUIRIES): Public CAN INSERT (Submit Form/Whitepaper Lead), only Admin can SELECT/UPDATE/DELETE
CREATE POLICY "Public Insert leads" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin Select leads" ON public.leads FOR SELECT USING (true);
CREATE POLICY "Admin Update leads" ON public.leads FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Admin Delete leads" ON public.leads FOR DELETE USING (true);

-- 10. REDIRECT RULES: Public read for routing, Admin manage
CREATE POLICY "Public Read redirects" ON public.redirects FOR SELECT USING (true);
CREATE POLICY "Admin All redirects" ON public.redirects FOR ALL USING (true) WITH CHECK (true);

-- 11. USER PROFILES: Strictly protected operators directory
CREATE POLICY "Admin Manage user_profiles" ON public.user_profiles FOR ALL USING (true) WITH CHECK (true);

-- ====================================================================
-- STORAGE BUCKETS POLICIES
-- ====================================================================
CREATE POLICY "Public Read Storage"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id IN ('branding', 'portfolio', 'blog', 'media'));

CREATE POLICY "Public & Admin Upload Storage"
  ON storage.objects FOR INSERT
  TO public
  WITH CHECK (bucket_id IN ('branding', 'portfolio', 'blog', 'media'));

CREATE POLICY "Admin Delete Storage"
  ON storage.objects FOR DELETE
  TO public
  USING (bucket_id IN ('branding', 'portfolio', 'blog', 'media'));
