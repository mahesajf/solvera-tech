import React, { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Save, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Clock, 
  FileText,
  Sparkles
} from 'lucide-react';
import { BlogPost, BlogCategory } from '../../types';
import { db } from '../../lib/supabase';
import { RichTextEditor } from '../../components/common/RichTextEditor';
import { FileUpload } from '../../components/common/FileUpload';
import { SEOFieldsEditor } from '../../components/admin/SEOFieldsEditor';
import { StatusBadge } from '../../components/common/StatusBadge';

interface AdminPostsProps {
  posts: BlogPost[];
  categories: BlogCategory[];
  onRefresh: () => void;
  onPreviewPublic: (slug: string) => void;
}

export const AdminPosts: React.FC<AdminPostsProps> = ({
  posts,
  categories,
  onRefresh,
  onPreviewPublic,
}) => {
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateNew = () => {
    setEditingPost({
      title: '',
      slug: '',
      excerpt: '',
      content: '<h2>Architectural Context</h2>\n<p>Describe the technical situation and requirements here...</p>\n\n<h2>The Engineering Problem</h2>\n<p>Explain why standard solutions failed or created bottlenecks...</p>\n\n<h2>Our Implementation</h2>\n<pre><code>// Clean implementation pattern\nexport async function handleRequest() {\n  return { status: 200 };\n}</code></pre>',
      cover_image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      category_id: categories[0]?.id || 'cat-web',
      category_name: categories[0]?.name || 'Web Architecture',
      author_name: 'Elena Rostova',
      author_role: 'Principal Architect',
      author_avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      tags: ['Next.js', 'Architecture'],
      read_time: '6 min read',
      status: 'draft',
      featured: false,
      seo: {
        meta_title: '',
        meta_description: '',
      }
    });
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost({ ...post });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this technical publication?')) return;
    try {
      await db.deleteBlogPost(id);
      onRefresh();
    } catch (err: any) {
      alert(err?.message || 'Failed to delete post');
    }
  };

  const handleAutoSlug = (title: string) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleTitleChange = (newTitle: string) => {
    if (!editingPost) return;
    const shouldAutoSlug = !editingPost.id || !editingPost.slug || editingPost.slug === handleAutoSlug(editingPost.title || '');
    setEditingPost({
      ...editingPost,
      title: newTitle,
      slug: shouldAutoSlug ? handleAutoSlug(newTitle) : editingPost.slug,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !editingPost.title || !editingPost.slug) {
      setSaveError('Title and URL slug are required.');
      return;
    }

    setIsSaving(true);
    setSaveError(null);
    try {
      const selectedCategory = categories.find(c => c.id === editingPost.category_id);
      const postPayload: BlogPost = {
        id: editingPost.id || `post-${Date.now()}`,
        title: editingPost.title,
        slug: editingPost.slug,
        excerpt: editingPost.excerpt || '',
        content: editingPost.content || '',
        cover_image_url: editingPost.cover_image_url || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        category_id: editingPost.category_id || categories[0]?.id || 'cat-web',
        category_name: selectedCategory?.name || editingPost.category_name || 'Web Architecture',
        author_id: editingPost.author_id || 'team-1',
        author_name: editingPost.author_name || 'Solvera Engineering',
        author_role: editingPost.author_role || 'Staff Engineer',
        author_avatar: editingPost.author_avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
        tags: Array.isArray(editingPost.tags) ? editingPost.tags : (typeof editingPost.tags === 'string' ? (editingPost.tags as string).split(',').map(t => t.trim()) : []),
        read_time: editingPost.read_time || '5 min read',
        status: editingPost.status || 'published',
        featured: !!editingPost.featured,
        published_at: editingPost.published_at || new Date().toISOString(),
        created_at: editingPost.created_at || new Date().toISOString(),
        updated_at: new Date().toISOString(),
        seo: editingPost.seo,
      };

      await db.saveBlogPost(postPayload);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setEditingPost(null);
        onRefresh();
      }, 600);
    } catch (err: any) {
      setSaveError(err?.message || 'Failed to save publication');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* If currently editing / creating a post */}
      {editingPost ? (
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-950 font-heading">
                {editingPost.id ? 'Edit Engineering Publication' : 'Draft New Technical Article'}
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                Rich Markdown/HTML composer with sanitization & schema generation
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingPost(null)}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-6">
              {/* Title */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-800 font-mono">
                  Article Title <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={editingPost.title || ''}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Solving PostgreSQL Cascade Lockups at 50,000 QPS"
                  className="w-full px-4 py-2.5 text-base font-bold border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 font-heading"
                  required
                />
              </div>

              {/* Slug */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-800 font-mono">
                  URL Path Slug <span className="text-red-600">*</span>
                </label>
                <div className="flex items-center">
                  <span className="px-3 py-2 text-xs font-mono bg-slate-100 border border-r-0 border-slate-300 rounded-l-xl text-slate-500">
                    /blog/
                  </span>
                  <input
                    type="text"
                    value={editingPost.slug || ''}
                    onChange={(e) => setEditingPost({ ...editingPost, slug: handleAutoSlug(e.target.value) })}
                    placeholder="solving-postgresql-lockups"
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-r-xl focus:outline-none focus:border-red-600"
                    required
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-800 font-mono">
                  Executive Excerpt / Abstract
                </label>
                <textarea
                  rows={3}
                  value={editingPost.excerpt || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  placeholder="A concise 2-sentence summary of the architecture and verified outcome..."
                  className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600"
                />
              </div>

              {/* Rich Text Editor */}
              <RichTextEditor
                value={editingPost.content || ''}
                onChange={(content) => setEditingPost({ ...editingPost, content })}
                label="Article Body (Rich Text + Code Blocks)"
                minHeight="350px"
              />

              {/* SEO & Social Graph Meta Editor */}
              <SEOFieldsEditor
                value={editingPost.seo || {}}
                onChange={(seo) => setEditingPost({ ...editingPost, seo })}
                defaultTitle={editingPost.title}
                defaultDescription={editingPost.excerpt}
                slug={`blog/${editingPost.slug}`}
              />
            </div>

            {/* Sidebar Column: Settings & Author */}
            <div className="lg:col-span-4 space-y-6">
              {/* Publish State */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <h4 className="text-xs font-bold font-mono text-slate-900 uppercase">
                  Publishing Controls
                </h4>

                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-600">Publication Status</label>
                  <select
                    value={editingPost.status || 'draft'}
                    onChange={(e) => setEditingPost({ ...editingPost, status: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-red-600"
                  >
                    <option value="published">Published Live</option>
                    <option value="draft">Draft (Private)</option>
                  </select>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-mono text-slate-700">Feature on Homepage</span>
                  <input
                    type="checkbox"
                    checked={!!editingPost.featured}
                    onChange={(e) => setEditingPost({ ...editingPost, featured: e.target.checked })}
                    className="w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500 accent-red-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Category & Read Time */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-600">Discipline Category</label>
                  <select
                    value={editingPost.category_id || categories[0]?.id}
                    onChange={(e) => {
                      const cat = categories.find(c => c.id === e.target.value);
                      setEditingPost({
                        ...editingPost,
                        category_id: e.target.value,
                        category_name: cat?.name || 'Web Architecture'
                      });
                    }}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-red-600"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-600">Estimated Reading Time</label>
                  <input
                    type="text"
                    value={editingPost.read_time || '6 min read'}
                    onChange={(e) => setEditingPost({ ...editingPost, read_time: e.target.value })}
                    placeholder="e.g. 6 min read"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-600">Tags (Comma-separated)</label>
                  <input
                    type="text"
                    value={Array.isArray(editingPost.tags) ? editingPost.tags.join(', ') : (editingPost.tags || '')}
                    onChange={(e) => setEditingPost({
                      ...editingPost,
                      tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                    })}
                    placeholder="Next.js, PostgreSQL, FinOps"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-red-600 font-mono"
                  />
                </div>
              </div>

              {/* Cover Image Upload */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <FileUpload
                  value={editingPost.cover_image_url || null}
                  onChange={(url) => setEditingPost({ ...editingPost, cover_image_url: url || '' })}
                  bucket="content"
                  label="Cover Image"
                  helperText="1200x630px WebP or PNG recommended"
                />
              </div>

              {/* Author Details */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold font-mono text-slate-900 uppercase">
                  Author Signature
                </h4>
                <div className="space-y-1">
                  <label className="block text-[11px] font-mono text-slate-600">Author Name</label>
                  <input
                    type="text"
                    value={editingPost.author_name || ''}
                    onChange={(e) => setEditingPost({ ...editingPost, author_name: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-mono text-slate-600">Author Role</label>
                  <input
                    type="text"
                    value={editingPost.author_role || ''}
                    onChange={(e) => setEditingPost({ ...editingPost, author_role: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
            {saveError && (
              <div className="flex items-center gap-1.5 text-xs text-red-600 font-mono">
                <AlertCircle className="w-4 h-4" />
                <span>{saveError}</span>
              </div>
            )}
            {saveSuccess && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-mono font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Article Saved Successfully!</span>
              </div>
            )}
            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-mono font-medium text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-mono font-bold text-white shadow-sm flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving...' : 'Save Publication'}</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        /* Posts Table List */
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by title..."
                className="w-full pl-9 pr-4 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-white"
              />
            </div>
            <button
              onClick={handleCreateNew}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-mono font-bold text-white shadow-xs flex items-center justify-center gap-2 transition-colors self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Article</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-6 py-3.5">Article Title</th>
                    <th className="px-4 py-3.5">Category</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Author</th>
                    <th className="px-4 py-3.5">Published</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900 text-sm hover:text-red-600 cursor-pointer" onClick={() => handleEdit(post)}>
                          {post.title}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                          /blog/{post.slug}
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono text-[11px] text-slate-600">
                        {post.category_name}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={post.status} />
                      </td>
                      <td className="px-4 py-4 font-mono text-[11px]">
                        {post.author_name}
                      </td>
                      <td className="px-4 py-4 font-mono text-[11px] text-slate-500">
                        {new Date(post.published_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => onPreviewPublic(post.slug)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                          title="Preview public page"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(post)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Edit article"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete article"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredPosts.length === 0 && (
              <div className="p-12 text-center text-xs font-mono text-slate-500">
                No articles match your search query.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
