import React from 'react';
import { Search, Globe, Image as ImageIcon } from 'lucide-react';
import { SEOFields } from '../../types';
import { FileUpload } from '../common/FileUpload';

interface SEOFieldsEditorProps {
  value: SEOFields;
  onChange: (seo: SEOFields) => void;
  defaultTitle?: string;
  defaultDescription?: string;
  slug?: string;
  baseUrl?: string;
}

export const SEOFieldsEditor: React.FC<SEOFieldsEditorProps> = ({
  value,
  onChange,
  defaultTitle = '',
  defaultDescription = '',
  slug = '',
  baseUrl = 'https://solvera-tech.com',
}) => {
  const metaTitle = value?.meta_title || defaultTitle;
  const metaDesc = value?.meta_description || defaultDescription;
  const canonical = value?.canonical_url || `${baseUrl}/${slug}`;
  const ogImage = value?.og_image_url || '';
  const noIndex = !!value?.no_index;

  const handleChange = (field: keyof SEOFields, val: any) => {
    onChange({
      ...value,
      [field]: val,
    });
  };

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-red-600" />
          <h4 className="text-xs font-bold text-slate-900 font-mono uppercase tracking-wider">
            SEO & Social Graph Metadata
          </h4>
        </div>
        <div className="text-[11px] font-mono text-slate-400">
          OpenGraph + Twitter Card + Canonical Schema
        </div>
      </div>

      {/* Google SERP Live Simulation Preview */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-mono text-slate-500 font-semibold uppercase">
          Google Search Engine Snippet Preview
        </label>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1 font-sans">
          <div className="flex items-center gap-1.5 text-xs text-slate-700">
            <span className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center text-[9px] font-bold text-red-600">
              S
            </span>
            <span className="truncate">{baseUrl} › {slug || 'page'}</span>
          </div>
          <div className="text-base text-blue-700 hover:underline font-medium cursor-pointer truncate">
            {metaTitle || 'Page Title Placeholder | Solvera Tech'}
          </div>
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {metaDesc || 'Meta description preview showing how search engines will render this snippet in organic search results...'}
          </p>
        </div>
      </div>

      {/* Inputs */}
      <div className="space-y-4">
        {/* Meta Title */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono font-medium text-slate-700">
            <span>Meta Title Tag</span>
            <span className={metaTitle.length > 60 ? 'text-amber-600' : 'text-slate-400'}>
              {metaTitle.length} / 60 chars
            </span>
          </div>
          <input
            type="text"
            value={value?.meta_title || ''}
            onChange={(e) => handleChange('meta_title', e.target.value)}
            placeholder={defaultTitle || 'Primary Keyword Title | Solvera Tech'}
            className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-white font-sans"
          />
        </div>

        {/* Meta Description */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono font-medium text-slate-700">
            <span>Meta Description Tag</span>
            <span className={metaDesc.length > 160 ? 'text-amber-600' : 'text-slate-400'}>
              {metaDesc.length} / 160 chars
            </span>
          </div>
          <textarea
            rows={2}
            value={value?.meta_description || ''}
            onChange={(e) => handleChange('meta_description', e.target.value)}
            placeholder={defaultDescription || 'Comprehensive description summarizing the page content for search engines and social feeds...'}
            className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-white font-sans"
          />
        </div>

        {/* Canonical URL & NoIndex */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-mono font-medium text-slate-700">
              Canonical URL Override (Optional)
            </label>
            <input
              type="url"
              value={value?.canonical_url || ''}
              onChange={(e) => handleChange('canonical_url', e.target.value)}
              placeholder={canonical}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-red-600 bg-white font-mono"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white self-end">
            <div>
              <div className="text-xs font-bold text-slate-900">Robots NoIndex</div>
              <div className="text-[11px] text-slate-500 font-mono">Exclude page from crawlers</div>
            </div>
            <input
              type="checkbox"
              checked={noIndex}
              onChange={(e) => handleChange('no_index', e.target.checked)}
              className="w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500 accent-red-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Custom Open Graph Image */}
        <div className="space-y-1 pt-2">
          <label className="block text-xs font-mono font-medium text-slate-700">
            OpenGraph / Twitter Share Image (1200x630 Recommended)
          </label>
          <FileUpload
            value={ogImage || null}
            onChange={(url) => handleChange('og_image_url', url || undefined)}
            bucket="branding"
            helperText="1200x630px WebP or PNG recommended for social cards"
          />
        </div>
      </div>
    </div>
  );
};
