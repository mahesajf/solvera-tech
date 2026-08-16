import React, { useEffect } from 'react';
import { SiteSettings, SEOFields } from '../../types';
import { getBaseUrl } from '../../lib/seo';

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  ogImage?: string;
  noIndex?: boolean;
  settings?: SiteSettings | null;
  seoFields?: SEOFields;
  jsonLd?: Record<string, any> | Array<Record<string, any>> | null;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath = '',
  ogImage,
  noIndex = false,
  settings,
  seoFields,
  jsonLd,
}) => {
  const siteName = settings?.site_name || 'Solvera Tech';
  const baseUrl = getBaseUrl(settings || undefined);
  
  // Resolve meta title
  const finalTitle = seoFields?.meta_title || title 
    ? `${seoFields?.meta_title || title} | ${siteName}`
    : settings?.seo_defaults?.meta_title || `${siteName} | IT Consulting & Cloud Architecture`;

  // Resolve meta description
  const finalDescription = seoFields?.meta_description 
    || description 
    || settings?.seo_defaults?.meta_description 
    || 'Precision IT consulting agency specializing in modern web development, Kubernetes cloud infrastructure, technical SEO, and 24/7 web maintenance.';

  // Resolve canonical URL
  const finalCanonical = seoFields?.canonical_url 
    || (canonicalPath ? `${baseUrl}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}` : baseUrl);

  // Resolve OG Image
  const finalOgImage = seoFields?.og_image_url 
    || ogImage 
    || settings?.seo_defaults?.og_image_url 
    || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&h=630&q=80';

  const shouldNoIndex = seoFields?.no_index ?? noIndex;

  useEffect(() => {
    // Dynamically update document title
    document.title = finalTitle;

    // Helper to set or create meta tag
    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Meta
    setMeta('description', finalDescription);
    setMeta('robots', shouldNoIndex ? 'noindex, nofollow' : 'index, follow');

    // OpenGraph
    setMeta('og:title', finalTitle, true);
    setMeta('og:description', finalDescription, true);
    setMeta('og:url', finalCanonical, true);
    setMeta('og:image', finalOgImage, true);
    setMeta('og:type', 'website', true);
    setMeta('og:site_name', siteName, true);

    // Twitter Card
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', finalTitle);
    setMeta('twitter:description', finalDescription);
    setMeta('twitter:image', finalOgImage);
    if (settings?.seo_defaults?.twitter_handle) {
      setMeta('twitter:site', settings.seo_defaults.twitter_handle);
    }

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', finalCanonical);

    // JSON-LD Injection
    const existingScripts = document.querySelectorAll('script[type="application/ld+json"][data-solvera-seo="true"]');
    existingScripts.forEach(el => el.remove());

    if (jsonLd) {
      const schemas = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      schemas.forEach(schema => {
        if (!schema) return;
        const script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('data-solvera-seo', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }
  }, [finalTitle, finalDescription, finalCanonical, finalOgImage, shouldNoIndex, jsonLd, siteName, settings]);

  return null;
};
