import { Service, BlogPost, FAQItem, Testimonial, SiteSettings } from '../types';

export function getBaseUrl(settings?: SiteSettings): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return settings?.seo_defaults?.site_url || 'https://solvera-tech.com';
}

export function generateOrganizationSchema(settings: SiteSettings) {
  const baseUrl = getBaseUrl(settings);
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${baseUrl}/#organization`,
    name: settings.site_name || 'Solvera Tech',
    url: baseUrl,
    logo: settings.logo_url || `${baseUrl}/logo.svg`,
    description: settings.tagline || 'Strategic IT Consulting & Engineering Agency',
    email: settings.contact_email,
    telephone: settings.contact_phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address,
      addressCountry: 'US'
    },
    sameAs: [
      settings.social_links.linkedin,
      settings.social_links.github,
      settings.social_links.twitter,
    ].filter(Boolean),
    knowsAbout: [
      'Web Development',
      'Cloud Architecture',
      'DevOps Automation',
      'Technical SEO',
      'UI/UX Design Systems',
      'High-Availability Web Maintenance',
      'Technical Copywriting'
    ],
    priceRange: '$$$$'
  };
}

export function generateServiceSchema(service: Service, settings: SiteSettings) {
  const baseUrl = getBaseUrl(settings);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${baseUrl}/services/${service.slug}#service`,
    name: `${service.title} | Solvera Tech`,
    serviceType: service.title,
    provider: {
      '@type': 'Organization',
      name: settings.site_name,
      url: baseUrl
    },
    description: service.summary,
    offers: {
      '@type': 'Offer',
      price: service.pricing_starting?.replace(/[^0-9]/g, '') || '5000',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Core Capabilities`,
      itemListElement: service.features.map((feat, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: feat
        },
        position: index + 1
      }))
    }
  };
}

export function generateArticleSchema(post: BlogPost, settings: SiteSettings) {
  const baseUrl = getBaseUrl(settings);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/blog/${post.slug}`
    },
    headline: post.title,
    description: post.excerpt,
    image: [post.cover_image_url],
    datePublished: post.published_at,
    dateModified: post.published_at,
    author: {
      '@type': 'Person',
      name: post.author_name,
      jobTitle: post.author_role
    },
    publisher: {
      '@type': 'Organization',
      name: settings.site_name,
      logo: {
        '@type': 'ImageObject',
        url: settings.logo_url || `${baseUrl}/logo.svg`
      }
    }
  };
}

export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[], settings: SiteSettings) {
  const baseUrl = getBaseUrl(settings);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`
    }))
  };
}

export function generateAggregateRatingSchema(testimonials: Testimonial[], settings: SiteSettings) {
  if (!testimonials || testimonials.length === 0) return null;
  const baseUrl = getBaseUrl(settings);
  const avg = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1);

  return {
    '@context': 'https://schema.org',
    '@type': 'EmployerReview',
    itemReviewed: {
      '@type': 'Organization',
      name: settings.site_name,
      url: baseUrl
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: avg,
      bestRating: '5',
      worstRating: '1'
    },
    author: {
      '@type': 'Organization',
      name: 'Client Reviews Index'
    }
  };
}
