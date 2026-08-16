import { createClient, SupabaseClient } from '@supabase/supabase-js';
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
  UserProfile,
  BackupPayload,
  BackupSnapshot,
  HeroSlide,
  ActivityLog,
  PerformanceMetricData,
  SEOPageMeta,
  MediaItem
} from '../types';
import { 
  initialSiteSettings, 
  initialServices, 
  initialPortfolio, 
  initialBlogPosts, 
  initialBlogCategories, 
  initialTestimonials, 
  initialTeamMembers, 
  initialLeads, 
  initialRedirects,
  initialUsers,
  initialHeroSlides,
  initialActivityLogs,
  initialPerformanceMetrics,
  initialSEOPages,
  initialMediaItems
} from '../data/seedData';

// Supabase Environment variables
export const SUPABASE_PROJECT_URL = typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SUPABASE_URL 
  ? process.env.NEXT_PUBLIC_SUPABASE_URL 
  : (import.meta as any).env?.VITE_SUPABASE_URL || 'https://nhzsxdpactiycagzxoxj.supabase.co';

export const SUPABASE_ANON_KEY = typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SUPABASE_ANON_KEY 
  ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY 
  : (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5oenN4ZHBhY3RpeWNhZ3p4b3hqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY5MDQ4MTgsImV4cCI6MjEwMjQ4MDgxOH0.q10v4MVEngER4mo88N4-Lu-LQBZZ0Z_5BCn87JG54Bc';

const supabaseUrl = SUPABASE_PROJECT_URL;
const supabaseAnonKey = SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-project') &&
  !supabaseAnonKey.includes('your-anon')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// Local persistent store keys for standalone & preview environments
const STORAGE_KEYS = {
  SETTINGS: 'solvera_settings_v1',
  SERVICES: 'solvera_services_v1',
  PORTFOLIO: 'solvera_portfolio_v1',
  BLOG_POSTS: 'solvera_blog_posts_v1',
  BLOG_CATEGORIES: 'solvera_blog_categories_v1',
  TESTIMONIALS: 'solvera_testimonials_v1',
  TEAM: 'solvera_team_v1',
  LEADS: 'solvera_leads_v1',
  REDIRECTS: 'solvera_redirects_v1',
  AUTH_USER: 'solvera_auth_user_v1',
  AUTH_SESSION_EXPIRES: 'solvera_auth_expires_v1',
  AUTH_ATTEMPTS: 'solvera_auth_attempts_v1',
  USERS: 'solvera_users_v1',
  SNAPSHOTS: 'solvera_snapshots_v1',
  HERO_SLIDES: 'solvera_hero_slides_v1',
  ACTIVITY_LOGS: 'solvera_activity_logs_v1',
  PERFORMANCE: 'solvera_performance_v1',
  SEO_PAGES: 'solvera_seo_pages_v1',
  MEDIA: 'solvera_media_items_v1',
};

// Safe localStorage helper
function getLocalItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    return JSON.parse(item) as T;
  } catch (err) {
    console.warn(`Error reading localStorage key ${key}:`, err);
    return fallback;
  }
}

function setLocalItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Error writing localStorage key ${key}:`, err);
  }
}

// Database Layer API Functions
export const db = {
  // --- Site Settings ---
  async getSettings(): Promise<SiteSettings> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('site_settings').select('*').single();
        if (!error && data) return data as SiteSettings;
      } catch (err) {
        console.warn('Supabase getSettings fallback to local:', err);
      }
    }
    return getLocalItem<SiteSettings>(STORAGE_KEYS.SETTINGS, initialSiteSettings);
  },

  async updateSettings(updated: Partial<SiteSettings>): Promise<SiteSettings> {
    const current = await this.getSettings();
    const merged: SiteSettings = { ...current, ...updated, updated_at: new Date().toISOString() };

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('site_settings').upsert(merged);
      } catch (err) {
        console.warn('Supabase updateSettings error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.SETTINGS, merged);
    return merged;
  },

  // --- Services ---
  async getServices(includeUnpublished = false): Promise<Service[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        let query = supabase.from('services').select('*').order('position', { ascending: true });
        if (!includeUnpublished) query = query.eq('published', true);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data as Service[];
      } catch (err) {
        console.warn('Supabase getServices fallback to local:', err);
      }
    }
    const all = getLocalItem<Service[]>(STORAGE_KEYS.SERVICES, initialServices);
    return includeUnpublished ? all : all.filter(s => s.published);
  },

  async getServiceBySlug(slug: string): Promise<Service | null> {
    const services = await this.getServices(true);
    return services.find(s => s.slug === slug) || null;
  },

  async saveService(service: Service): Promise<Service> {
    const all = await this.getServices(true);
    const index = all.findIndex(s => s.id === service.id);
    let updatedList: Service[];
    if (index >= 0) {
      updatedList = [...all];
      updatedList[index] = service;
    } else {
      updatedList = [...all, service];
    }

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('services').upsert(service);
        if (error) {
          console.error('Supabase saveService error:', error);
          throw new Error(`Supabase Error (${error.code || 'DB'}): ${error.message}`);
        }
      } catch (err) {
        console.warn('Supabase saveService error:', err);
        throw err;
      }
    }
    setLocalItem(STORAGE_KEYS.SERVICES, updatedList);
    return service;
  },

  async deleteService(id: string): Promise<void> {
    const all = await this.getServices(true);
    const updatedList = all.filter(s => s.id !== id);
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('services').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase deleteService error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.SERVICES, updatedList);
  },

  // --- Portfolio / Case Studies ---
  async getPortfolio(includeUnpublished = false): Promise<PortfolioItem[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        let query = supabase.from('portfolio_items').select('*').order('created_at', { ascending: false });
        if (!includeUnpublished) query = query.eq('published', true);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data as PortfolioItem[];
      } catch (err) {
        console.warn('Supabase getPortfolio fallback to local:', err);
      }
    }
    const all = getLocalItem<PortfolioItem[]>(STORAGE_KEYS.PORTFOLIO, initialPortfolio);
    return includeUnpublished ? all : all.filter(p => p.published);
  },

  async getPortfolioBySlug(slug: string): Promise<PortfolioItem | null> {
    const items = await this.getPortfolio(true);
    return items.find(p => p.slug === slug) || null;
  },

  async savePortfolioItem(item: PortfolioItem): Promise<PortfolioItem> {
    const all = await this.getPortfolio(true);
    const index = all.findIndex(p => p.id === item.id);
    let updatedList: PortfolioItem[];
    if (index >= 0) {
      updatedList = [...all];
      updatedList[index] = item;
    } else {
      updatedList = [item, ...all];
    }

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('portfolio_items').upsert(item);
        if (error) {
          console.error('Supabase savePortfolioItem error:', error);
          throw new Error(`Supabase Error (${error.code || 'DB'}): ${error.message}`);
        }
      } catch (err) {
        console.warn('Supabase savePortfolioItem error:', err);
        throw err;
      }
    }
    setLocalItem(STORAGE_KEYS.PORTFOLIO, updatedList);
    return item;
  },

  async deletePortfolioItem(id: string): Promise<void> {
    const all = await this.getPortfolio(true);
    const updatedList = all.filter(p => p.id !== id);
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('portfolio_items').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase deletePortfolioItem error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.PORTFOLIO, updatedList);
  },

  // --- Blog Posts & Categories ---
  async getBlogPosts(includeDrafts = false): Promise<BlogPost[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        let query = supabase.from('blog_posts').select('*').order('published_at', { ascending: false });
        if (!includeDrafts) query = query.eq('status', 'published');
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data as BlogPost[];
      } catch (err) {
        console.warn('Supabase getBlogPosts fallback to local:', err);
      }
    }
    const all = getLocalItem<BlogPost[]>(STORAGE_KEYS.BLOG_POSTS, initialBlogPosts);
    return includeDrafts ? all : all.filter(p => p.status === 'published');
  },

  async getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    const posts = await this.getBlogPosts(true);
    return posts.find(p => p.slug === slug) || null;
  },

  async saveBlogPost(post: BlogPost): Promise<BlogPost> {
    const all = await this.getBlogPosts(true);
    const index = all.findIndex(p => p.id === post.id);
    let updatedList: BlogPost[];
    if (index >= 0) {
      updatedList = [...all];
      updatedList[index] = post;
    } else {
      updatedList = [post, ...all];
    }

    if (isSupabaseConfigured && supabase) {
      try {
        // Ensure the category exists in Supabase first to satisfy foreign key constraints
        if (post.category_id) {
          const categoryName = post.category_name || 'Software Engineering';
          await supabase.from('blog_categories').upsert({
            id: post.category_id,
            slug: post.category_id.replace('cat-', ''),
            name: categoryName,
            description: `Articles in ${categoryName}`
          });
        }

        const { error } = await supabase.from('blog_posts').upsert({
          id: post.id,
          slug: post.slug,
          title: post.title,
          cover_image_url: post.cover_image_url,
          excerpt: post.excerpt,
          content: post.content,
          author_id: post.author_id || 'team-1',
          author_name: post.author_name || 'Solvera Engineering',
          author_role: post.author_role || 'Staff Engineer',
          author_avatar: post.author_avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
          category_id: post.category_id,
          category_name: post.category_name,
          tags: post.tags || [],
          read_time: post.read_time || '5 min read',
          status: post.status || 'published',
          published_at: post.published_at || new Date().toISOString(),
          featured: !!post.featured,
          seo: post.seo || {},
          created_at: post.created_at || new Date().toISOString()
        });

        if (error) {
          console.error('Supabase saveBlogPost error:', error);
          throw new Error(`Supabase Error (${error.code || 'DB'}): ${error.message}`);
        }
      } catch (err: any) {
        console.error('Supabase saveBlogPost catch:', err);
        throw err;
      }
    }
    setLocalItem(STORAGE_KEYS.BLOG_POSTS, updatedList);
    return post;
  },

  async deleteBlogPost(id: string): Promise<void> {
    const all = await this.getBlogPosts(true);
    const updatedList = all.filter(p => p.id !== id);
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('blog_posts').delete().eq('id', id);
        if (error) {
          console.error('Supabase deleteBlogPost error:', error);
          throw new Error(error.message);
        }
      } catch (err) {
        console.warn('Supabase deleteBlogPost error:', err);
        throw err;
      }
    }
    setLocalItem(STORAGE_KEYS.BLOG_POSTS, updatedList);
  },

  async getBlogCategories(): Promise<BlogCategory[]> {
    return getLocalItem<BlogCategory[]>(STORAGE_KEYS.BLOG_CATEGORIES, initialBlogCategories);
  },

  async saveBlogCategory(category: BlogCategory): Promise<BlogCategory> {
    const categories = await this.getBlogCategories();
    const index = categories.findIndex(c => c.id === category.id);
    let updated: BlogCategory[];
    if (index >= 0) {
      updated = [...categories];
      updated[index] = category;
    } else {
      updated = [...categories, category];
    }
    setLocalItem(STORAGE_KEYS.BLOG_CATEGORIES, updated);
    return category;
  },

  // --- Testimonials ---
  async getTestimonials(includeUnpublished = false): Promise<Testimonial[]> {
    const all = getLocalItem<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, initialTestimonials);
    return includeUnpublished ? all : all.filter(t => t.published);
  },

  async saveTestimonial(testimonial: Testimonial): Promise<Testimonial> {
    const all = await this.getTestimonials(true);
    const index = all.findIndex(t => t.id === testimonial.id);
    let updated: Testimonial[];
    if (index >= 0) {
      updated = [...all];
      updated[index] = testimonial;
    } else {
      updated = [testimonial, ...all];
    }
    setLocalItem(STORAGE_KEYS.TESTIMONIALS, updated);
    return testimonial;
  },

  async deleteTestimonial(id: string): Promise<void> {
    const all = await this.getTestimonials(true);
    setLocalItem(STORAGE_KEYS.TESTIMONIALS, all.filter(t => t.id !== id));
  },

  // --- Team Members ---
  async getTeamMembers(includeUnpublished = false): Promise<TeamMember[]> {
    const all = getLocalItem<TeamMember[]>(STORAGE_KEYS.TEAM, initialTeamMembers);
    const sorted = [...all].sort((a, b) => a.position - b.position);
    return includeUnpublished ? sorted : sorted.filter(t => t.published);
  },

  async saveTeamMember(member: TeamMember): Promise<TeamMember> {
    const all = await this.getTeamMembers(true);
    const index = all.findIndex(t => t.id === member.id);
    let updated: TeamMember[];
    if (index >= 0) {
      updated = [...all];
      updated[index] = member;
    } else {
      updated = [...all, member];
    }
    setLocalItem(STORAGE_KEYS.TEAM, updated);
    return member;
  },

  async deleteTeamMember(id: string): Promise<void> {
    const all = await this.getTeamMembers(true);
    setLocalItem(STORAGE_KEYS.TEAM, all.filter(t => t.id !== id));
  },

  // --- Leads / CRM Inbox ---
  async getLeads(): Promise<Lead[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
        if (!error && data) return data as Lead[];
      } catch (err) {
        console.warn('Supabase getLeads error:', err);
      }
    }
    return getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, initialLeads);
  },

  async createLead(leadData: Omit<Lead, 'id' | 'created_at' | 'status'> | Lead): Promise<Lead> {
    const newLead: Lead = {
      ...leadData,
      id: (leadData as any).id || `lead-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      status: (leadData as any).status || 'new',
      created_at: (leadData as any).created_at || new Date().toISOString(),
    };

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('leads').insert(newLead);
      } catch (err) {
        console.warn('Supabase createLead error:', err);
      }
    }

    const all = await this.getLeads();
    setLocalItem(STORAGE_KEYS.LEADS, [newLead, ...all]);
    return newLead;
  },

  async submitLead(leadData: any): Promise<Lead> {
    return this.createLead(leadData);
  },

  async updateLeadStatus(id: string, status: Lead['status'], internal_notes?: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      try {
        const updatePayload: any = { status };
        if (internal_notes !== undefined) updatePayload.internal_notes = internal_notes;
        await supabase.from('leads').update(updatePayload).eq('id', id);
      } catch (err) {
        console.warn('Supabase updateLeadStatus error:', err);
      }
    }
    const all = await this.getLeads();
    const updated = all.map(l => l.id === id ? { ...l, status, ...(internal_notes !== undefined ? { internal_notes } : {}) } : l);
    setLocalItem(STORAGE_KEYS.LEADS, updated);
  },

  async deleteLead(id: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('leads').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase deleteLead error:', err);
      }
    }
    const all = await this.getLeads();
    setLocalItem(STORAGE_KEYS.LEADS, all.filter(l => l.id !== id));
  },

  // --- Redirects ---
  async getRedirects(): Promise<RedirectRule[]> {
    return getLocalItem<RedirectRule[]>(STORAGE_KEYS.REDIRECTS, initialRedirects);
  },

  async saveRedirect(redirect: RedirectRule): Promise<RedirectRule> {
    const all = await this.getRedirects();
    const index = all.findIndex(r => r.id === redirect.id);
    let updated: RedirectRule[];
    if (index >= 0) {
      updated = [...all];
      updated[index] = redirect;
    } else {
      updated = [redirect, ...all];
    }
    setLocalItem(STORAGE_KEYS.REDIRECTS, updated);
    return redirect;
  },

  async deleteRedirect(id: string): Promise<void> {
    const all = await this.getRedirects();
    setLocalItem(STORAGE_KEYS.REDIRECTS, all.filter(r => r.id !== id));
  },

  // --- Image & File Upload ---
  async uploadFile(file: File, bucket = 'branding'): Promise<string> {
    // Validate MIME type
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error(`Invalid file type: ${file.type}. Allowed types: PNG, JPEG, WebP, SVG`);
    }

    // Validate size (max 5MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      throw new Error('File size exceeds the 5MB limit.');
    }

    // If Supabase Storage is connected, upload to the bucket
    if (isSupabaseConfigured && supabase) {
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${bucket}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
        const { error: uploadError } = await supabase.storage.from(bucket).upload(fileName, file);
        if (!uploadError) {
          const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
          if (data?.publicUrl) return data.publicUrl;
        }
      } catch (err) {
        console.warn('Supabase storage upload fallback to data URI:', err);
      }
    }

    // Standalone / Preview environment fallback: return Base64 Data URL for instant rendering & persistence
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Failed to read upload file'));
      reader.readAsDataURL(file);
    });
  },

  // --- User Management (CMS Access Control) ---
  async getUsers(): Promise<UserProfile[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('user_profiles').select('*').order('created_at', { ascending: true });
        if (!error && data && data.length > 0) return data as UserProfile[];
      } catch (err) {
        console.warn('Supabase getUsers fallback to local:', err);
      }
    }
    return getLocalItem<UserProfile[]>(STORAGE_KEYS.USERS, initialUsers);
  },

  async getUserById(id: string): Promise<UserProfile | null> {
    const users = await this.getUsers();
    return users.find(u => u.id === id) || null;
  },

  async saveUser(user: UserProfile): Promise<UserProfile> {
    const users = await this.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    let updatedList: UserProfile[];

    if (index >= 0) {
      updatedList = [...users];
      updatedList[index] = { ...user };
    } else {
      const newUser: UserProfile = {
        ...user,
        id: user.id || `usr-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        created_at: user.created_at || new Date().toISOString(),
        status: user.status || 'active',
      };
      updatedList = [...users, newUser];
      user = newUser;
    }

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('user_profiles').upsert(user);
      } catch (err) {
        console.warn('Supabase saveUser error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.USERS, updatedList);
    return user;
  },

  async deleteUser(id: string): Promise<void> {
    const users = await this.getUsers();
    const filtered = users.filter(u => u.id !== id);
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('user_profiles').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase deleteUser error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.USERS, filtered);
  },

  // --- Backup & Restore Engine ---
  async exportFullBackup(): Promise<BackupPayload> {
    const [
      settings,
      services,
      portfolio,
      posts,
      categories,
      testimonials,
      team,
      leads,
      redirects,
      users
    ] = await Promise.all([
      this.getSettings(),
      this.getServices(true),
      this.getPortfolio(true),
      this.getBlogPosts(true),
      this.getBlogCategories(),
      this.getTestimonials(true),
      this.getTeamMembers(true),
      this.getLeads(),
      this.getRedirects(),
      this.getUsers(),
    ]);

    const backup: BackupPayload = {
      version: '2026.1.0',
      exported_at: new Date().toISOString(),
      app_name: 'Solvera Tech Labs',
      domain: 'solvera-tech.com',
      data: {
        settings,
        services,
        portfolio,
        posts,
        categories,
        testimonials,
        team,
        leads,
        redirects,
        users,
      },
    };

    return backup;
  },

  async importFullBackup(payload: BackupPayload): Promise<void> {
    if (!payload || !payload.data) {
      throw new Error('Invalid backup file structure. Missing data payload.');
    }

    const { data } = payload;
    if (data.settings) {
      setLocalItem(STORAGE_KEYS.SETTINGS, data.settings);
    }
    if (Array.isArray(data.services)) {
      setLocalItem(STORAGE_KEYS.SERVICES, data.services);
    }
    if (Array.isArray(data.portfolio)) {
      setLocalItem(STORAGE_KEYS.PORTFOLIO, data.portfolio);
    }
    if (Array.isArray(data.posts)) {
      setLocalItem(STORAGE_KEYS.BLOG_POSTS, data.posts);
    }
    if (Array.isArray(data.categories)) {
      setLocalItem(STORAGE_KEYS.BLOG_CATEGORIES, data.categories);
    }
    if (Array.isArray(data.testimonials)) {
      setLocalItem(STORAGE_KEYS.TESTIMONIALS, data.testimonials);
    }
    if (Array.isArray(data.team)) {
      setLocalItem(STORAGE_KEYS.TEAM, data.team);
    }
    if (Array.isArray(data.leads)) {
      setLocalItem(STORAGE_KEYS.LEADS, data.leads);
    }
    if (Array.isArray(data.redirects)) {
      setLocalItem(STORAGE_KEYS.REDIRECTS, data.redirects);
    }
    if (Array.isArray(data.users)) {
      setLocalItem(STORAGE_KEYS.USERS, data.users);
    }
  },

  // --- Snapshot Management ---
  async getSnapshots(): Promise<BackupSnapshot[]> {
    return getLocalItem<BackupSnapshot[]>(STORAGE_KEYS.SNAPSHOTS, []);
  },

  async createSnapshot(name: string, description?: string): Promise<BackupSnapshot> {
    const fullBackup = await this.exportFullBackup();
    const snapshots = await this.getSnapshots();

    const newSnapshot: BackupSnapshot = {
      id: `snap-${Date.now()}`,
      name: name || `Snapshot ${new Date().toLocaleDateString()}`,
      description: description || 'Manual backup point',
      created_at: new Date().toISOString(),
      item_counts: {
        services: fullBackup.data.services.length,
        portfolio: fullBackup.data.portfolio.length,
        posts: fullBackup.data.posts.length,
        leads: fullBackup.data.leads.length,
        users: fullBackup.data.users.length,
      },
      data: fullBackup,
    };

    const updated = [newSnapshot, ...snapshots].slice(0, 10); // Keep latest 10 snapshots
    setLocalItem(STORAGE_KEYS.SNAPSHOTS, updated);
    return newSnapshot;
  },

  async restoreSnapshot(id: string): Promise<void> {
    const snapshots = await this.getSnapshots();
    const match = snapshots.find(s => s.id === id);
    if (!match) throw new Error('Snapshot not found');
    await this.importFullBackup(match.data);
  },

  async deleteSnapshot(id: string): Promise<void> {
    const snapshots = await this.getSnapshots();
    const filtered = snapshots.filter(s => s.id !== id);
    setLocalItem(STORAGE_KEYS.SNAPSHOTS, filtered);
  },

  // --- Hero Slides Management ---
  async getHeroSlides(includeUnpublished = false): Promise<HeroSlide[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        let query = supabase.from('hero_slides').select('*').order('position', { ascending: true });
        if (!includeUnpublished) query = query.eq('published', true);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data as HeroSlide[];
      } catch (err) {
        console.warn('Supabase getHeroSlides fallback:', err);
      }
    }
    const all = getLocalItem<HeroSlide[]>(STORAGE_KEYS.HERO_SLIDES, initialHeroSlides);
    return includeUnpublished ? all.sort((a, b) => a.position - b.position) : all.filter(s => s.published).sort((a, b) => a.position - b.position);
  },

  async saveHeroSlide(slide: HeroSlide): Promise<HeroSlide> {
    const all = await this.getHeroSlides(true);
    const index = all.findIndex(s => s.id === slide.id);
    let updatedList: HeroSlide[];
    if (index >= 0) {
      updatedList = [...all];
      updatedList[index] = slide;
    } else {
      updatedList = [...all, slide];
    }

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('hero_slides').upsert(slide);
      } catch (err) {
        console.warn('Supabase saveHeroSlide error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.HERO_SLIDES, updatedList);
    return slide;
  },

  async deleteHeroSlide(id: string): Promise<void> {
    const all = await this.getHeroSlides(true);
    const updated = all.filter(s => s.id !== id);
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('hero_slides').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase deleteHeroSlide error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.HERO_SLIDES, updated);
  },

  async reorderHeroSlides(slides: HeroSlide[]): Promise<void> {
    const updated = slides.map((s, idx) => ({ ...s, position: idx + 1 }));
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('hero_slides').upsert(updated);
      } catch (err) {
        console.warn('Supabase reorderHeroSlides error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.HERO_SLIDES, updated);
  },

  // --- Client & Admin Activity Logs (Audit Trail) ---
  async getActivityLogs(): Promise<ActivityLog[]> {
    return getLocalItem<ActivityLog[]>(STORAGE_KEYS.ACTIVITY_LOGS, initialActivityLogs);
  },

  async addActivityLog(entry: Omit<ActivityLog, 'id' | 'timestamp'>): Promise<ActivityLog> {
    const current = await this.getActivityLogs();
    const newLog: ActivityLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      timestamp: new Date().toISOString(),
      ...entry,
    };
    const updated = [newLog, ...current].slice(0, 100); // Keep latest 100 audit logs
    setLocalItem(STORAGE_KEYS.ACTIVITY_LOGS, updated);
    return newLog;
  },

  async clearActivityLogs(): Promise<void> {
    setLocalItem(STORAGE_KEYS.ACTIVITY_LOGS, []);
  },

  // --- Real-time Performance Metrics & Core Web Vitals ---
  async getPerformanceMetrics(): Promise<PerformanceMetricData> {
    return getLocalItem<PerformanceMetricData>(STORAGE_KEYS.PERFORMANCE, initialPerformanceMetrics);
  },

  async updatePerformanceMetrics(data: Partial<PerformanceMetricData>): Promise<PerformanceMetricData> {
    const current = await this.getPerformanceMetrics();
    const merged: PerformanceMetricData = { ...current, ...data };
    setLocalItem(STORAGE_KEYS.PERFORMANCE, merged);
    return merged;
  },

  // --- SEO Pages Metadata Manager ---
  async getSEOPages(): Promise<SEOPageMeta[]> {
    return getLocalItem<SEOPageMeta[]>(STORAGE_KEYS.SEO_PAGES, initialSEOPages);
  },

  async saveSEOPage(page: SEOPageMeta): Promise<SEOPageMeta> {
    const pages = await this.getSEOPages();
    const index = pages.findIndex(p => p.route === page.route);
    let updated: SEOPageMeta[];
    if (index >= 0) {
      updated = [...pages];
      updated[index] = page;
    } else {
      updated = [...pages, page];
    }
    setLocalItem(STORAGE_KEYS.SEO_PAGES, updated);
    return page;
  },

  // --- Automated Sitemap XML Generator ---
  async generateSitemapXML(baseUrl = 'https://solvera-tech.com'): Promise<string> {
    const pages = await this.getSEOPages();
    const services = await this.getServices();
    const portfolio = await this.getPortfolio();
    const posts = await this.getBlogPosts();

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Static managed pages
    for (const page of pages.filter(p => !p.no_index)) {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}${page.route === '/' ? '' : page.route}</loc>\n`;
      xml += `    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n`;
      xml += `    <changefreq>${page.change_freq}</changefreq>\n`;
      xml += `    <priority>${page.priority.toFixed(1)}</priority>\n`;
      xml += `  </url>\n`;
    }

    // Dynamic services
    for (const service of services) {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/services/${service.slug}</loc>\n`;
      xml += `    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.8</priority>\n`;
      xml += `  </url>\n`;
    }

    // Dynamic blog posts
    for (const post of posts) {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/blog/${post.slug}</loc>\n`;
      xml += `    <lastmod>${post.published_at ? post.published_at.split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>\n`;
      xml += `    <changefreq>monthly</changefreq>\n`;
      xml += `    <priority>0.7</priority>\n`;
      xml += `  </url>\n`;
    }

    xml += `</urlset>`;
    return xml;
  },

    // --- Push / Sync Local Dataset to Cloud Supabase ---
  async syncAllToSupabase(): Promise<{ success: boolean; details: Record<string, number> }> {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase client is not configured or missing credentials.');
    }

    const details: Record<string, number> = {};

    // 1. Site Settings
    const settings = await this.getSettings();
    const { error: errSettings } = await supabase.from('site_settings').upsert(settings);
    if (!errSettings) details['site_settings'] = 1;

    // 2. Services
    const services = await this.getServices(true);
    if (services.length > 0) {
      const { error } = await supabase.from('services').upsert(services);
      if (!error) details['services'] = services.length;
    }

    // 3. Portfolio
    const portfolio = await this.getPortfolio(true);
    if (portfolio.length > 0) {
      const { error } = await supabase.from('portfolio_items').upsert(portfolio);
      if (!error) details['portfolio_items'] = portfolio.length;
    }

    // 4. Categories
    const categories = await this.getBlogCategories();
    if (categories.length > 0) {
      const { error } = await supabase.from('blog_categories').upsert(categories);
      if (!error) details['blog_categories'] = categories.length;
    }

    // 5. Blog Posts
    const posts = await this.getBlogPosts(true);
    if (posts.length > 0) {
      const { error } = await supabase.from('blog_posts').upsert(posts);
      if (!error) details['blog_posts'] = posts.length;
    }

    // 6. Testimonials
    const testimonials = await this.getTestimonials(true);
    if (testimonials.length > 0) {
      const { error } = await supabase.from('testimonials').upsert(testimonials);
      if (!error) details['testimonials'] = testimonials.length;
    }

    // 7. Team
    const team = await this.getTeamMembers(true);
    if (team.length > 0) {
      const { error } = await supabase.from('team_members').upsert(team);
      if (!error) details['team_members'] = team.length;
    }

    // 8. Hero Slides
    const heroSlides = await this.getHeroSlides(true);
    if (heroSlides.length > 0) {
      const { error } = await supabase.from('hero_slides').upsert(heroSlides);
      if (!error) details['hero_slides'] = heroSlides.length;
    }

    // 9. Media Items
    const media = await this.getMedia();
    if (media.length > 0) {
      const { error } = await supabase.from('media_items').upsert(media);
      if (!error) details['media_items'] = media.length;
    }

    // 10. Users
    const users = await this.getUsers();
    if (users.length > 0) {
      const { error } = await supabase.from('user_profiles').upsert(users);
      if (!error) details['user_profiles'] = users.length;
    }

    return { success: true, details };
  },

  // --- Reset to Factory Seed Data ---
  async resetToSeed(): Promise<void> {
    setLocalItem(STORAGE_KEYS.SETTINGS, initialSiteSettings);
    setLocalItem(STORAGE_KEYS.SERVICES, initialServices);
    setLocalItem(STORAGE_KEYS.PORTFOLIO, initialPortfolio);
    setLocalItem(STORAGE_KEYS.BLOG_POSTS, initialBlogPosts);
    setLocalItem(STORAGE_KEYS.BLOG_CATEGORIES, initialBlogCategories);
    setLocalItem(STORAGE_KEYS.TESTIMONIALS, initialTestimonials);
    setLocalItem(STORAGE_KEYS.TEAM, initialTeamMembers);
    setLocalItem(STORAGE_KEYS.LEADS, initialLeads);
    setLocalItem(STORAGE_KEYS.REDIRECTS, initialRedirects);
    setLocalItem(STORAGE_KEYS.USERS, initialUsers);
    setLocalItem(STORAGE_KEYS.HERO_SLIDES, initialHeroSlides);
    setLocalItem(STORAGE_KEYS.ACTIVITY_LOGS, initialActivityLogs);
    setLocalItem(STORAGE_KEYS.PERFORMANCE, initialPerformanceMetrics);
    setLocalItem(STORAGE_KEYS.SEO_PAGES, initialSEOPages);
  },

  // --- Auth & Admin Session Management / Supabase Auth ---
  async getCurrentUser(): Promise<UserProfile | null> {
    // Check session expiration (default: 8 hours maximum session duration)
    const expiresAt = getLocalItem<number | null>(STORAGE_KEYS.AUTH_SESSION_EXPIRES, null);
    if (expiresAt && Date.now() > expiresAt) {
      // Session expired -> clear and log out
      await this.logout();
      return null;
    }

    if (isSupabaseConfigured && supabase) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          return {
            id: user.id,
            email: user.email || 'admin@solvera-tech.com',
            name: user.user_metadata?.name || 'Administrator',
            role: (user.user_metadata?.role as any) || 'admin',
            last_login: new Date().toISOString(),
          };
        }
      } catch (err) {
        console.warn('Supabase auth getUser error:', err);
      }
    }
    return getLocalItem<UserProfile | null>(STORAGE_KEYS.AUTH_USER, null);
  },

  async login(email: string, passwordAttempt: string): Promise<UserProfile> {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = passwordAttempt.trim();

    // 1. Rate Limiting & Brute Force Lockout Defense
    const attemptsRecord = getLocalItem<{ count: number; lockedUntil: number | null }>(
      STORAGE_KEYS.AUTH_ATTEMPTS,
      { count: 0, lockedUntil: null }
    );

    if (attemptsRecord.lockedUntil && Date.now() < attemptsRecord.lockedUntil) {
      const remainingSec = Math.ceil((attemptsRecord.lockedUntil - Date.now()) / 1000);
      throw new Error(`Account temporarily locked due to excessive failed attempts. Please retry in ${remainingSec} seconds.`);
    }

    const recordFailedAttempt = () => {
      const newCount = (attemptsRecord.count || 0) + 1;
      const lockedUntil = newCount >= 5 ? Date.now() + 5 * 60 * 1000 : null; // 5 minute lockout after 5 fails
      setLocalItem(STORAGE_KEYS.AUTH_ATTEMPTS, { count: newCount, lockedUntil });
    };

    const clearFailedAttempts = () => {
      setLocalItem(STORAGE_KEYS.AUTH_ATTEMPTS, { count: 0, lockedUntil: null });
      // Set session expiration: 8 hours from now
      setLocalItem(STORAGE_KEYS.AUTH_SESSION_EXPIRES, Date.now() + 8 * 60 * 60 * 1000);
    };

    // 2. Supabase Cloud Auth attempt if configured
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password: cleanPass });
        if (!error && data.user) {
          clearFailedAttempts();
          const profile: UserProfile = {
            id: data.user.id,
            email: data.user.email || cleanEmail,
            name: data.user.user_metadata?.name || 'Solvera Admin',
            role: 'admin',
            last_login: new Date().toISOString(),
          };
          setLocalItem(STORAGE_KEYS.AUTH_USER, profile);
          await this.addActivityLog({
            action: 'USER_LOGIN',
            actor_name: profile.name,
            actor_email: profile.email,
            details: 'Admin successfully authenticated via Supabase Cloud Auth.',
            status: 'success'
          });
          return profile;
        }
      } catch (err: any) {
        console.warn('Supabase login check:', err);
      }
    }

    // 3. Authenticate against internal registered user directory
    const registeredUsers = await this.getUsers();
    const matchedUser = registeredUsers.find(
      u => u.email.toLowerCase() === cleanEmail
    );

    if (matchedUser) {
      if (matchedUser.status === 'inactive') {
        recordFailedAttempt();
        await this.addActivityLog({
          action: 'LOGIN_BLOCKED',
          actor_name: matchedUser.name,
          actor_email: cleanEmail,
          details: 'Deactivated account attempted login.',
          status: 'warning'
        });
        throw new Error('This account has been deactivated. Please contact your system administrator.');
      }

      // Verify the password strictly matches the user's configured password
      if (matchedUser.password) {
        if (cleanPass !== matchedUser.password) {
          recordFailedAttempt();
          await this.addActivityLog({
            action: 'LOGIN_FAILED',
            actor_name: 'Unknown',
            actor_email: cleanEmail,
            details: 'Incorrect password attempt.',
            status: 'warning'
          });
          throw new Error('Incorrect password. Please verify credentials.');
        }
      } else {
        recordFailedAttempt();
        throw new Error('Account security credentials not configured. Please contact administrator.');
      }

      clearFailedAttempts();
      const updatedUser: UserProfile = {
        ...matchedUser,
        last_login: new Date().toISOString()
      };
      await this.saveUser(updatedUser);
      setLocalItem(STORAGE_KEYS.AUTH_USER, updatedUser);

      await this.addActivityLog({
        action: 'USER_LOGIN',
        actor_name: updatedUser.name,
        actor_email: updatedUser.email,
        details: `Operator logged in with role: ${updatedUser.role}`,
        status: 'success'
      });

      return updatedUser;
    }

    // Fallback: Default admin accounts if not yet registered in custom list
    if (cleanEmail === 'admin@solvera-tech.com') {
      if (cleanPass !== 'admin@solvera2026' && cleanPass !== 'solvera2026') {
        recordFailedAttempt();
        await this.addActivityLog({
          action: 'LOGIN_FAILED',
          actor_name: 'Super Administrator',
          actor_email: cleanEmail,
          details: 'Failed password attempt on primary admin account.',
          status: 'warning'
        });
        throw new Error('Incorrect password. Please verify credentials.');
      }

      clearFailedAttempts();
      const defaultAdmin: UserProfile = {
        id: 'usr-admin-primary',
        email: cleanEmail,
        name: 'Super Administrator',
        role: 'admin',
        password: 'admin@solvera2026',
        status: 'active',
        last_login: new Date().toISOString(),
      };
      await this.saveUser(defaultAdmin);
      setLocalItem(STORAGE_KEYS.AUTH_USER, defaultAdmin);

      await this.addActivityLog({
        action: 'USER_LOGIN',
        actor_name: defaultAdmin.name,
        actor_email: defaultAdmin.email,
        details: 'Super Administrator logged in.',
        status: 'success'
      });

      return defaultAdmin;
    }

    recordFailedAttempt();
    await this.addActivityLog({
      action: 'LOGIN_FAILED',
      actor_name: 'Unknown',
      actor_email: cleanEmail,
      details: 'Unregistered email attempt.',
      status: 'warning'
    });

    throw new Error(`No account found for "${email}". Please verify email or contact administrator.`);
  },

  async logout(): Promise<void> {
    const current = getLocalItem<UserProfile | null>(STORAGE_KEYS.AUTH_USER, null);
    if (current) {
      await this.addActivityLog({
        action: 'USER_LOGOUT',
        actor_name: current.name,
        actor_email: current.email,
        details: 'Operator signed out of control center.',
        status: 'info'
      });
    }

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Supabase signOut error:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.AUTH_USER, null);
    setLocalItem(STORAGE_KEYS.AUTH_SESSION_EXPIRES, null);
  },

  // --- Media Library Management ---
  async getMedia(): Promise<MediaItem[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('media_items')
          .select('*')
          .order('uploaded_at', { ascending: false });
        if (!error && data) return data as MediaItem[];
      } catch (err) {
        console.warn('Supabase getMedia fallback to local:', err);
      }
    }
    return getLocalItem<MediaItem[]>(STORAGE_KEYS.MEDIA, initialMediaItems);
  },

  async saveMedia(item: MediaItem): Promise<MediaItem> {
    const list = await this.getMedia();
    const index = list.findIndex(m => m.id === item.id);
    let updatedList: MediaItem[];
    if (index >= 0) {
      updatedList = [...list];
      updatedList[index] = item;
    } else {
      updatedList = [item, ...list];
    }

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('media_items').upsert(item);
      } catch (err) {
        console.warn('Supabase saveMedia fallback:', err);
      }
    }

    setLocalItem(STORAGE_KEYS.MEDIA, updatedList);
    return item;
  },

  async deleteMedia(id: string): Promise<void> {
    const list = await this.getMedia();
    const filtered = list.filter(m => m.id !== id);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('media_items').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase deleteMedia fallback:', err);
      }
    }

    setLocalItem(STORAGE_KEYS.MEDIA, filtered);
  },

  // --- Database Connection Diagnostic & Health Check ---
  async verifyConnection(): Promise<{
    configured: boolean;
    connected: boolean;
    projectUrl: string;
    latencyMs: number;
    tables: Record<string, { ok: boolean; count?: number; error?: string }>;
    error?: string;
  }> {
    const result: {
      configured: boolean;
      connected: boolean;
      projectUrl: string;
      latencyMs: number;
      tables: Record<string, { ok: boolean; count?: number; error?: string }>;
      error?: string;
    } = {
      configured: isSupabaseConfigured,
      projectUrl: SUPABASE_PROJECT_URL || 'Not Configured',
      connected: false,
      latencyMs: 0,
      tables: {}
    };

    if (!isSupabaseConfigured || !supabase) {
      result.error = 'Supabase client is not initialized or environment variables are missing.';
      return result;
    }

    const startTime = performance.now();
    const tableNames = [
      'site_settings',
      'services',
      'portfolio_items',
      'blog_posts',
      'blog_categories',
      'testimonials',
      'team_members',
      'hero_slides',
      'media_items',
      'leads',
      'redirects',
      'user_profiles'
    ];

    try {
      // Test basic connectivity via ping on site_settings
      const { count, error } = await supabase
        .from('site_settings')
        .select('*', { count: 'exact', head: true });

      result.latencyMs = Math.round(performance.now() - startTime);

      if (error) {
        result.error = `${error.message} (${error.code || 'ERR'})`;
        result.connected = false;
      } else {
        result.connected = true;
      }

      // Query each table status concurrently
      await Promise.all(
        tableNames.map(async (table) => {
          try {
            const { count: tableCount, error: tableErr } = await supabase!
              .from(table)
              .select('*', { count: 'exact', head: true });

            if (tableErr) {
              result.tables[table] = {
                ok: false,
                error: tableErr.message
              };
            } else {
              result.tables[table] = {
                ok: true,
                count: tableCount ?? 0
              };
            }
          } catch (err: any) {
            result.tables[table] = {
              ok: false,
              error: err?.message || 'Query failed'
            };
          }
        })
      );
    } catch (err: any) {
      result.error = err?.message || 'Network error connecting to Supabase.';
      result.connected = false;
    }

    return result;
  }
};
