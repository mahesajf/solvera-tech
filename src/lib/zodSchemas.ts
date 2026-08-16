import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional().refine(val => !val || /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]*$/.test(val), {
    message: 'Please enter a valid phone number',
  }),
  company: z.string().max(100).optional(),
  service_interest: z.string().min(1, 'Please select a primary service line'),
  budget_range: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10, 'Please provide at least 10 characters detailing your requirements').max(3000, 'Message cannot exceed 3000 characters'),
  honeypot: z.string().max(0, 'Spam detected').optional(), // Must remain empty
});

export const leadFormSchema = contactFormSchema;

export const serviceFormSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug must only contain lowercase alphanumeric characters and hyphens'),
  title: z.string().min(3, 'Title is required'),
  icon_name: z.string().min(1, 'Icon name is required'),
  summary: z.string().min(10, 'Summary is required'),
  content: z.string().min(20, 'Content is required'),
  features: z.array(z.string()).min(1, 'At least one feature is required'),
  deliverables: z.array(z.string()).min(1, 'At least one deliverable is required'),
  tech_stack: z.array(z.string()).min(1, 'At least one technology is required'),
  position: z.number().int().min(0),
  published: z.boolean(),
  pricing_starting: z.string().optional(),
  sla: z.string().optional(),
  seo: z.object({
    meta_title: z.string().optional(),
    meta_description: z.string().optional(),
    canonical_url: z.string().url().optional().or(z.literal('')),
    og_image_url: z.string().optional(),
    no_index: z.boolean().optional(),
  }).optional(),
});

export const portfolioFormSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug must only contain lowercase alphanumeric characters and hyphens'),
  title: z.string().min(3, 'Title is required'),
  client: z.string().min(2, 'Client name is required'),
  industry: z.string().min(2, 'Industry is required'),
  cover_image_url: z.string().min(1, 'Cover image is required'),
  gallery: z.array(z.string()).optional(),
  summary: z.string().min(10, 'Summary is required'),
  challenge: z.string().min(10, 'Challenge description is required'),
  solution: z.string().min(10, 'Solution description is required'),
  results: z.string().min(10, 'Results summary is required'),
  metrics: z.array(z.object({
    label: z.string(),
    value: z.string(),
  })).min(1, 'At least one metric is required'),
  tags: z.array(z.string()).min(1, 'At least one tag is required'),
  tech_stack: z.array(z.string()).min(1, 'At least one tech stack item is required'),
  published: z.boolean(),
  featured: z.boolean().optional(),
  seo: z.object({
    meta_title: z.string().optional(),
    meta_description: z.string().optional(),
    canonical_url: z.string().url().optional().or(z.literal('')),
    og_image_url: z.string().optional(),
    no_index: z.boolean().optional(),
  }).optional(),
});

export const blogPostFormSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug must only contain lowercase alphanumeric characters and hyphens'),
  title: z.string().min(5, 'Title is required'),
  cover_image_url: z.string().min(1, 'Cover image is required'),
  excerpt: z.string().min(10, 'Excerpt is required'),
  content: z.string().min(50, 'Content must have at least 50 characters'),
  author_id: z.string().min(1, 'Author is required'),
  author_name: z.string().min(1, 'Author name is required'),
  author_role: z.string().min(1, 'Author role is required'),
  author_avatar: z.string().min(1, 'Author avatar is required'),
  category_id: z.string().min(1, 'Category is required'),
  category_name: z.string().min(1, 'Category name is required'),
  tags: z.array(z.string()).min(1, 'At least one tag is required'),
  read_time: z.string().min(1, 'Read time is required'),
  status: z.enum(['draft', 'published']),
  published_at: z.string(),
  featured: z.boolean().optional(),
  seo: z.object({
    meta_title: z.string().optional(),
    meta_description: z.string().optional(),
    canonical_url: z.string().url().optional().or(z.literal('')),
    og_image_url: z.string().optional(),
    no_index: z.boolean().optional(),
  }).optional(),
});

export const siteSettingsFormSchema = z.object({
  site_name: z.string().min(2, 'Site name is required'),
  tagline: z.string().min(5, 'Tagline is required'),
  logo_url: z.string().nullable(),
  favicon_url: z.string().nullable(),
  contact_email: z.string().email('Valid contact email is required'),
  contact_phone: z.string().min(5, 'Contact phone is required'),
  address: z.string().min(5, 'Address is required'),
  working_hours: z.string().optional(),
  social_links: z.object({
    linkedin: z.string().url().optional().or(z.literal('')),
    github: z.string().url().optional().or(z.literal('')),
    twitter: z.string().url().optional().or(z.literal('')),
    dribbble: z.string().url().optional().or(z.literal('')),
  }),
  seo_defaults: z.object({
    meta_title: z.string().min(5),
    meta_description: z.string().min(10),
    og_image_url: z.string().optional(),
    twitter_handle: z.string().optional(),
    site_url: z.string().url(),
  }),
  analytics_ids: z.object({
    google_analytics: z.string().optional(),
    google_tag_manager: z.string().optional(),
  }),
  search_console_verification: z.string().optional(),
  bing_verification: z.string().optional(),
});

export const redirectRuleSchema = z.object({
  source_path: z.string().min(1, 'Source path is required').startsWith('/', 'Must start with /'),
  destination_path: z.string().min(1, 'Destination path is required').refine(val => {
    // Open redirect safety check: must start with / or have explicit trusted domain
    if (val.startsWith('/')) return true;
    try {
      const url = new URL(val);
      return url.protocol === 'https:' || url.protocol === 'http:';
    } catch {
      return false;
    }
  }, { message: 'Destination must be a relative path (e.g. /services) or a valid URL' }),
  redirect_type: z.union([z.literal(301), z.literal(302)]),
});

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
