export interface SEOFields {
  meta_title?: string;
  meta_description?: string;
  canonical_url?: string;
  og_image_url?: string;
  no_index?: boolean;
  keywords?: string[];
}

export interface SiteSettings {
  id?: string;
  site_name: string;
  tagline: string;
  logo_url: string | null;
  favicon_url: string | null;
  contact_email: string;
  contact_phone: string;
  address: string;
  working_hours?: string;
  social_links: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    dribbble?: string;
  };
  seo_defaults: {
    meta_title: string;
    meta_description: string;
    og_image_url?: string;
    twitter_handle?: string;
    site_url: string;
  };
  analytics_ids: {
    google_analytics?: string;
    google_tag_manager?: string;
  };
  search_console_verification?: string;
  bing_verification?: string;
  updated_at?: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  icon_name: string;
  summary: string;
  content: string;
  features: string[];
  deliverables: string[];
  tech_stack: string[];
  position: number;
  published: boolean;
  pricing_starting?: string;
  sla?: string;
  seo?: SEOFields;
  updated_at?: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  cover_image_url: string;
  gallery: string[];
  summary: string;
  challenge: string;
  solution: string;
  results: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  tech_stack: string[];
  published: boolean;
  featured?: boolean;
  created_at: string;
  updated_at?: string;
  seo?: SEOFields;
}

export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
  description?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  cover_image_url: string;
  excerpt: string;
  content: string;
  author_id: string;
  author_name: string;
  author_role: string;
  author_avatar: string;
  category_id: string;
  category_name: string;
  tags: string[];
  read_time: string;
  status: 'draft' | 'published';
  published_at: string;
  created_at?: string;
  updated_at?: string;
  featured?: boolean;
  seo?: SEOFields;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  photo_url: string;
  quote: string;
  rating: number;
  project_type: string;
  published: boolean;
  created_at?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo_url: string;
  bio: string;
  expertise: string[];
  social_links: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
  position: number;
  published: boolean;
}

export type LeadStatus = 'new' | 'read' | 'contacted' | 'archived';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_interest: string;
  service_interested?: string;
  budget_range?: string;
  timeline?: string;
  message: string;
  status: LeadStatus;
  created_at: string;
  ip_address?: string;
  honeypot_flag?: boolean;
  attachment_url?: string;
  internal_notes?: string;
}

export interface RedirectRule {
  id: string;
  source_path: string;
  destination_path: string;
  redirect_type: 301 | 302;
  hits: number;
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer';
  password?: string;
  status?: 'active' | 'inactive';
  avatar_url?: string;
  created_at?: string;
  last_login?: string;
}

export interface BackupSnapshot {
  id: string;
  name: string;
  description?: string;
  created_at: string;
  item_counts: {
    services: number;
    portfolio: number;
    posts: number;
    leads: number;
    users: number;
  };
  data: BackupPayload;
}

export interface BackupPayload {
  version: string;
  exported_at: string;
  app_name: string;
  domain: string;
  data: {
    settings: SiteSettings;
    services: Service[];
    portfolio: PortfolioItem[];
    posts: BlogPost[];
    categories: BlogCategory[];
    testimonials: Testimonial[];
    team: TeamMember[];
    leads: Lead[];
    redirects: RedirectRule[];
    users: UserProfile[];
  };
}

export interface EngagementModel {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  ideal_for: string;
  pricing_model: string;
  features: string[];
  deliverable_cadence: string;
  cta_text: string;
  recommended?: boolean;
}

export interface FAQItem {
  id: string;
  category: 'Services' | 'DevOps & Tech' | 'Pricing & Contract' | 'Security & SLA';
  question: string;
  answer: string;
}

export interface HeroSlide {
  id: string;
  badge?: string;
  title: string;
  highlighted_text?: string;
  subtitle: string;
  primary_cta_text: string;
  primary_cta_link: string;
  secondary_cta_text?: string;
  secondary_cta_link?: string;
  bg_gradient?: string;
  bg_image_url?: string;
  tech_tags?: string[];
  metrics_badge?: string;
  position: number;
  published: boolean;
}

export interface ActivityLog {
  id: string;
  user_email: string;
  user_name: string;
  action: 'LOGIN' | 'LOGOUT' | 'CREATE' | 'UPDATE' | 'DELETE' | 'BACKUP' | 'RESTORE' | 'EXPORT' | 'SETTINGS_UPDATE';
  entity: 'SERVICE' | 'PORTFOLIO' | 'POST' | 'LEAD' | 'USER' | 'SETTINGS' | 'REDIRECT' | 'SLIDE' | 'BACKUP' | 'SYSTEM';
  details: string;
  timestamp: string;
  ip_address?: string;
  status: 'success' | 'warning' | 'error';
}

export interface PerformanceMetricData {
  lcp: number; // in seconds
  inp: number; // in ms
  cls: number; // ratio
  ttfb: number; // in ms
  uptime_sla: number; // 99.99
  avg_latency: number; // ms
  cache_hit_ratio: number; // %
  daily_requests: number;
  error_rate: number; // %
  lighthouse_performance: number;
  lighthouse_accessibility: number;
  lighthouse_best_practices: number;
  lighthouse_seo: number;
  history: {
    time: string;
    latency: number;
    rpm: number;
    error_count: number;
  }[];
}

export interface SEOPageMeta {
  route: string;
  page_name: string;
  title: string;
  description: string;
  canonical_url: string;
  keywords: string[];
  og_image: string;
  no_index: boolean;
  priority: number;
  change_freq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'document' | 'video' | 'vector';
  category: 'hero' | 'architecture' | 'clients' | 'blog' | 'whitepaper' | 'general';
  mime_type: string;
  size_kb: number;
  width?: number;
  height?: number;
  alt_text: string;
  uploaded_at: string;
  used_in_count?: number;
}

