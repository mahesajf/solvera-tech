import DOMPurify from 'dompurify';

export function sanitizeHtml(dirtyHtml: string): string {
  if (!dirtyHtml || typeof dirtyHtml !== 'string') return '';

  return DOMPurify.sanitize(dirtyHtml, {
    ALLOWED_TAGS: [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'p', 'br', 'hr',
      'ul', 'ol', 'li',
      'strong', 'b', 'em', 'i', 'u', 's', 'del', 'mark',
      'blockquote', 'q', 'cite',
      'pre', 'code', 'kbd',
      'a', 'img',
      'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
      'span', 'div', 'section', 'article',
      'figure', 'figcaption'
    ],
    ALLOWED_ATTR: [
      'href', 'target', 'rel',
      'src', 'alt', 'title', 'width', 'height', 'loading',
      'class', 'id', 'data-*'
    ],
    ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
    ADD_ATTR: ['target'],
    FORCE_BODY: false,
  });
}

/**
 * Format markdown-like text to clean HTML if simple syntax was entered
 */
export function formatContentToHtml(raw: string): string {
  if (!raw) return '';
  // If it already looks like HTML, sanitize it
  if (raw.includes('<p>') || raw.includes('<div>') || raw.includes('<h2>')) {
    return sanitizeHtml(raw);
  }

  // Convert simple markdown headings and paragraphs
  const processed = raw
    .split('\n\n')
    .map(block => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('### ')) return `<h3>${trimmed.replace('### ', '')}</h3>`;
      if (trimmed.startsWith('## ')) return `<h2>${trimmed.replace('## ', '')}</h2>`;
      if (trimmed.startsWith('# ')) return `<h1>${trimmed.replace('# ', '')}</h1>`;
      if (trimmed.startsWith('- ')) {
        const items = trimmed.split('\n').map(i => `<li>${i.replace(/^-\s*/, '')}</li>`).join('');
        return `<ul>${items}</ul>`;
      }
      if (trimmed.startsWith('> ')) return `<blockquote>${trimmed.replace(/^>\s*/, '')}</blockquote>`;
      return `<p>${trimmed.replace(/\n/g, '<br/>')}</p>`;
    })
    .join('');

  return sanitizeHtml(processed);
}
