import React, { useState } from 'react';
import { Search, ArrowRight, BookOpen, Clock, Tag, ChevronRight } from 'lucide-react';
import { BlogPost, BlogCategory, SiteSettings } from '../types';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';

interface BlogViewProps {
  posts: BlogPost[];
  categories: BlogCategory[];
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const BlogView: React.FC<BlogViewProps> = ({
  posts,
  categories,
  settings,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category_id === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = posts.find(p => p.featured) || posts[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SEOHead
        title="Engineering Blog & Architecture Insights"
        description="Deep architectural analysis, Kubernetes tutorials, Next.js optimization guides, and technical SEO benchmarks from Solvera Tech architects."
        canonicalPath="/blog"
        settings={settings}
      />

      <Breadcrumbs
        items={[{ name: 'Blog', url: '/blog' }]}
        onNavigate={onNavigate}
      />

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-mono font-semibold border border-red-200">
          <span>Engineering Insights & Benchmarks</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-heading tracking-tight">
          Modern Web Engineering, Cloud Systems & Technical SEO
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          In-depth technical publications, performance audits, and practical architecture guides written directly by our senior engineers.
        </p>
      </div>

      {/* Featured Post Hero */}
      {featuredPost && selectedCategory === 'all' && searchQuery === '' && (
        <div
          onClick={() => onNavigate(`/blog/${featuredPost.slug}`)}
          className="bg-slate-950 text-white rounded-3xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-12 group shadow-xl"
        >
          <div className="lg:col-span-7 aspect-video lg:aspect-auto overflow-hidden">
            <img
              src={featuredPost.cover_image_url}
              alt={featuredPost.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="px-2.5 py-1 rounded bg-red-600/30 text-red-300 border border-red-500/40">
                  Featured Insight
                </span>
                <span className="text-slate-400">{featuredPost.read_time}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading leading-snug group-hover:text-red-400 transition-colors">
                {featuredPost.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={featuredPost.author_avatar}
                  alt={featuredPost.author_name}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-slate-700"
                />
                <div className="text-xs">
                  <div className="font-bold text-white">{featuredPost.author_name}</div>
                  <div className="text-slate-400 text-[11px]">{featuredPost.author_role}</div>
                </div>
              </div>

              <span className="text-xs font-bold text-red-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                Read Article
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Category Pills & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedCategory === 'all'
                ? 'bg-slate-950 text-white font-bold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Disciplines
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedCategory === cat.id
                  ? 'bg-slate-950 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search engineering articles..."
            className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-red-600 bg-white"
          />
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            onClick={() => onNavigate(`/blog/${post.slug}`)}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-red-600/60 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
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
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {post.read_time}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-950 group-hover:text-red-600 transition-colors font-heading leading-snug">
                  {post.title}
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 pt-2">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-500 text-[10px] font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 mt-4">
              <div className="flex items-center gap-2">
                <img
                  src={post.author_avatar}
                  alt={post.author_name}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span className="truncate max-w-[120px]">{post.author_name}</span>
              </div>

              <span className="font-semibold text-red-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                Read
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-sm text-slate-500 font-mono">No articles found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};
