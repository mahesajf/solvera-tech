import React from 'react';
import { 
  Clock, 
  Calendar, 
  Tag, 
  ArrowLeft, 
  ArrowRight, 
  Share2, 
  CheckCircle2, 
  Terminal,
  Bookmark,
  ChevronRight
} from 'lucide-react';
import { BlogPost, SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { sanitizeHtml, formatContentToHtml } from '../lib/sanitizer';
import { generateArticleSchema, generateBreadcrumbSchema } from '../lib/seo';

interface BlogPostViewProps {
  post: BlogPost;
  allPosts: BlogPost[];
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({
  post,
  allPosts,
  settings,
  onNavigate,
}) => {
  const relatedPosts = allPosts
    .filter(p => p.id !== post.id && (p.category_id === post.category_id || p.tags.some(t => post.tags.includes(t))))
    .slice(0, 3);

  const articleSchema = generateArticleSchema(post, settings);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Blog', url: '/blog' },
    { name: post.title, url: `/blog/${post.slug}` }
  ], settings);

  const sanitizedHtmlContent = formatContentToHtml(post.content);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (err) {
        // Ignored if cancelled
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Article link copied to clipboard!');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SEOHead
        title={post.seo?.meta_title || post.title}
        description={post.seo?.meta_description || post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        ogImage={post.seo?.og_image_url || post.cover_image_url}
        seoFields={post.seo}
        settings={settings}
        jsonLd={[articleSchema, breadcrumbSchema]}
      />

      <Breadcrumbs
        items={[
          { name: 'Blog', url: '/blog' },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
        onNavigate={onNavigate}
      />

      {/* Article Header */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500">
          <span className="px-2.5 py-1 rounded-md bg-red-50 text-red-700 font-bold border border-red-200">
            {post.category_name}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {new Date(post.published_at).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {post.read_time}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-heading tracking-tight leading-tight">
          {post.title}
        </h1>

        <p className="text-lg text-slate-600 leading-relaxed font-normal">
          {post.excerpt}
        </p>

        {/* Author Bio Bar */}
        <div className="flex items-center justify-between pt-4 pb-6 border-y border-slate-200">
          <div className="flex items-center gap-3">
            <img
              src={post.author_avatar}
              alt={post.author_name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-xs"
            />
            <div>
              <div className="text-sm font-bold text-slate-950">{post.author_name}</div>
              <div className="text-xs text-slate-500 font-mono">{post.author_role}</div>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors flex items-center gap-1.5 text-xs font-mono"
            title="Share this article"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>

      {/* Featured Cover Image */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-video">
        <img
          src={post.cover_image_url}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Sanitized Article Content */}
      <div 
        className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-pre:bg-slate-950 prose-pre:text-slate-100 prose-pre:border prose-pre:border-slate-800 prose-code:font-mono prose-code:text-red-700 prose-pre:code:text-slate-100 prose-a:text-red-600 prose-a:font-semibold"
        dangerouslySetInnerHTML={{ __html: sanitizedHtmlContent }}
      />

      {/* Tags Section */}
      <div className="pt-8 border-t border-slate-200 flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-slate-400 font-semibold mr-2 flex items-center gap-1">
          <Tag className="w-3.5 h-3.5" />
          Tags:
        </span>
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Architecture Discussion Box */}
      <div className="p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-red-400">
          <Terminal className="w-4 h-4" />
          <span>Engineering Advisory</span>
        </div>
        <h3 className="text-2xl font-bold font-heading">
          Facing similar architectural challenges in your stack?
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Solvera Tech conducts comprehensive system audits for engineering teams. Book a discovery session with our Principal Architect to evaluate your bottlenecks.
        </p>
        <button
          onClick={() => onNavigate('/contact')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg transition-all"
        >
          <span>Schedule Architecture Consultation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="space-y-6 pt-6">
          <h3 className="text-2xl font-bold text-slate-950 font-heading">
            Related Technical Publications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rPost) => (
              <div
                key={rPost.id}
                onClick={() => onNavigate(`/blog/${rPost.slug}`)}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:border-red-600/60 transition-all cursor-pointer flex flex-col justify-between space-y-3 group shadow-xs"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-red-600 font-semibold">
                    {rPost.category_name}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                    {rPost.title}
                  </h4>
                </div>
                <div className="text-xs font-semibold text-red-600 flex items-center gap-1 pt-2">
                  <span>Read Article</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Back to Blog */}
      <div className="pt-4">
        <button
          onClick={() => onNavigate('/blog')}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-600 hover:text-red-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Publications</span>
        </button>
      </div>
    </div>
  );
};
