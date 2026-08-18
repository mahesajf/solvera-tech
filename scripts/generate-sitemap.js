import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://nhzsxdpactiycagzxoxj.supabase.co';
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5oenN4ZHBhY3RpeWNhZ3p4b3hqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY5MDQ4MTgsImV4cCI6MjEwMjQ4MDgxOH0.q10v4MVEngER4mo88N4-Lu-LQBZZ0Z_5BCn87JG54Bc';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function generateSitemap() {
  console.log('Generating dynamic sitemap...');

  try {
    // Fetch settings to get the base URL safely
    const { data: settings, error: settingsError } = await supabase.from('site_settings').select('seo_defaults').single();
    if (settingsError) {
      console.warn('Could not fetch settings for sitemap, using fallback URL:', settingsError.message);
    }
    let siteUrl = settings?.seo_defaults?.site_url || 'https://solvera-tech.com';
    siteUrl = siteUrl.replace(/\/$/, '');

    const urls = [
      { loc: `${siteUrl}/`, priority: '1.0', changefreq: 'weekly' },
      { loc: `${siteUrl}/services`, priority: '0.8', changefreq: 'weekly' },
      { loc: `${siteUrl}/portfolio`, priority: '0.8', changefreq: 'monthly' },
      { loc: `${siteUrl}/blog`, priority: '0.8', changefreq: 'weekly' },
      { loc: `${siteUrl}/about`, priority: '0.7', changefreq: 'monthly' },
      { loc: `${siteUrl}/contact`, priority: '0.7', changefreq: 'monthly' },
      { loc: `${siteUrl}/testimonials`, priority: '0.6', changefreq: 'monthly' },
      { loc: `${siteUrl}/faq`, priority: '0.6', changefreq: 'monthly' },
      { loc: `${siteUrl}/privacy`, priority: '0.3', changefreq: 'yearly' },
      { loc: `${siteUrl}/terms`, priority: '0.3', changefreq: 'yearly' },
    ];

    // Fetch dynamic routes from Supabase
    
    // 1. Services
    try {
      const { data: services } = await supabase.from('services').select('slug, updated_at').eq('published', true);
      if (services) {
        services.forEach(service => {
          if (service.slug) {
            urls.push({
              loc: `${siteUrl}/services/${service.slug}`,
              priority: '0.9',
              changefreq: 'monthly',
              lastmod: service.updated_at ? new Date(service.updated_at).toISOString() : undefined
            });
          }
        });
      }
    } catch (e) {
      console.warn('Could not fetch services for sitemap:', e);
    }

    // 2. Portfolio
    try {
      const { data: portfolio } = await supabase.from('portfolio_items').select('slug, updated_at').eq('published', true);
      if (portfolio) {
        portfolio.forEach(item => {
          if (item.slug) {
            urls.push({
              loc: `${siteUrl}/portfolio/${item.slug}`,
              priority: '0.8',
              changefreq: 'monthly',
              lastmod: item.updated_at ? new Date(item.updated_at).toISOString() : undefined
            });
          }
        });
      }
    } catch (e) {
      console.warn('Could not fetch portfolio for sitemap:', e);
    }

    // 3. Blog Posts
    try {
      const { data: blogPosts } = await supabase.from('blog_posts').select('slug, updated_at').eq('published', true);
      if (blogPosts) {
        blogPosts.forEach(post => {
          if (post.slug) {
            urls.push({
              loc: `${siteUrl}/blog/${post.slug}`,
              priority: '0.7',
              changefreq: 'monthly',
              lastmod: post.updated_at ? new Date(post.updated_at).toISOString() : undefined
            });
          }
        });
      }
    } catch (e) {
      console.warn('Could not fetch blog posts for sitemap:', e);
    }

    // Generate XML content
    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>${url.lastmod ? `\n    <lastmod>${url.lastmod}</lastmod>` : ''}
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    // Write to public/sitemap.xml
    const publicDir = path.join(__dirname, '../public');
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir);
    }
    
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent);
    console.log('✅ Sitemap successfully generated at public/sitemap.xml');
    console.log(`Total URLs indexed: ${urls.length}`);
    
  } catch (error) {
    console.error('❌ Error generating sitemap:', error);
    process.exit(1);
  }
}

generateSitemap();
