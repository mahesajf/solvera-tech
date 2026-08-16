import React, { useState, useRef } from 'react';
import { 
  Bold, 
  Italic, 
  Heading2, 
  Heading3, 
  List, 
  ListOrdered, 
  Quote, 
  Code, 
  Link as LinkIcon, 
  Eye, 
  Code2, 
  Eraser,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { sanitizeHtml } from '../../lib/sanitizer';

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  label?: string;
  placeholder?: string;
  minHeight?: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  label = 'Content (Rich Text Editor)',
  placeholder = 'Write content here. Use the formatting toolbar for headings, bullet points, code blocks, and lists...',
  minHeight = '240px',
}) => {
  const [viewMode, setViewMode] = useState<'editor' | 'preview' | 'html'>('editor');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Helper to wrap or insert formatting in the textarea
  const insertFormatting = (prefix: string, suffix = '', defaultText = 'text') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end) || defaultText;

    const before = textarea.value.substring(0, start);
    const after = textarea.value.substring(end);

    const newContent = `${before}${prefix}${selectedText}${suffix}${after}`;
    onChange(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selectedText.length
      );
    }, 0);
  };

  const handleBold = () => insertFormatting('<strong>', '</strong>', 'bold text');
  const handleItalic = () => insertFormatting('<em>', '</em>', 'italic text');
  const handleH2 = () => insertFormatting('<h2>', '</h2>', 'Section Heading');
  const handleH3 = () => insertFormatting('<h3>', '</h3>', 'Subheading');
  const handleBulletList = () => insertFormatting('<ul>\n  <li>', '</li>\n  <li>Next item</li>\n</ul>', 'First point');
  const handleOrderedList = () => insertFormatting('<ol>\n  <li>', '</li>\n  <li>Next step</li>\n</ol>', 'Step 1');
  const handleQuote = () => insertFormatting('<blockquote>', '</blockquote>', 'Insightful technical quote');
  const handleCodeBlock = () => insertFormatting('<pre><code>', '</code></pre>', '// Code snippet here');
  const handleLink = () => {
    const url = prompt('Enter link URL (e.g., https://solvera-tech.com):', 'https://');
    if (url) {
      insertFormatting(`<a href="${url}" target="_blank" rel="noopener noreferrer">`, '</a>', 'Link Text');
    }
  };
  const handleClearFormat = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    if (!selectedText) return;
    const stripped = selectedText.replace(/<[^>]*>/g, '');
    const before = textarea.value.substring(0, start);
    const after = textarea.value.substring(end);
    onChange(`${before}${stripped}${after}`);
  };

  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const sanitizedPreview = sanitizeHtml(value);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-slate-800 font-mono">
          {label}
        </label>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[11px] font-mono">
          <button
            type="button"
            onClick={() => setViewMode('editor')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              viewMode === 'editor' ? 'bg-white shadow-xs text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Visual Editor
          </button>
          <button
            type="button"
            onClick={() => setViewMode('preview')}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 ${
              viewMode === 'preview' ? 'bg-white shadow-xs text-red-600 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Sanitized Preview</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('html')}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 ${
              viewMode === 'html' ? 'bg-white shadow-xs text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Code2 className="w-3 h-3" />
            <span>Raw HTML</span>
          </button>
        </div>
      </div>

      <div className="border border-slate-300 rounded-xl overflow-hidden bg-white shadow-xs focus-within:border-red-600 focus-within:ring-1 focus-within:ring-red-600 transition-all">
        {/* Editor Toolbar */}
        {viewMode !== 'preview' && (
          <div className="bg-slate-50 border-b border-slate-200 px-3 py-1.5 flex flex-wrap items-center gap-1 text-slate-700">
            <button
              type="button"
              onClick={handleH2}
              title="Heading 2"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <Heading2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleH3}
              title="Heading 3"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <Heading3 className="w-4 h-4" />
            </button>

            <div className="h-4 w-px bg-slate-300 mx-1"></div>

            <button
              type="button"
              onClick={handleBold}
              title="Bold"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <Bold className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleItalic}
              title="Italic"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <Italic className="w-4 h-4" />
            </button>

            <div className="h-4 w-px bg-slate-300 mx-1"></div>

            <button
              type="button"
              onClick={handleBulletList}
              title="Bullet List"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleOrderedList}
              title="Numbered List"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <ListOrdered className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleQuote}
              title="Quote"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <Quote className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleCodeBlock}
              title="Code Block"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <Code className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleLink}
              title="Insert Link"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-700 transition-colors"
            >
              <LinkIcon className="w-4 h-4" />
            </button>

            <div className="h-4 w-px bg-slate-300 mx-1"></div>

            <button
              type="button"
              onClick={handleClearFormat}
              title="Strip Formatting"
              className="p-1.5 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 transition-colors"
            >
              <Eraser className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Editor Main Content Area */}
        {viewMode === 'preview' ? (
          <div 
            className="p-4 overflow-y-auto bg-slate-50/50 prose prose-slate max-w-none prose-h2:font-bold prose-h2:text-slate-900 prose-h3:font-semibold prose-a:text-red-600 prose-pre:bg-slate-900 prose-pre:text-slate-100 text-sm leading-relaxed"
            style={{ minHeight }}
          >
            {value ? (
              <div dangerouslySetInnerHTML={{ __html: sanitizedPreview }} />
            ) : (
              <div className="text-slate-400 italic text-xs py-8 text-center">
                No content entered yet. Switch to Visual Editor to compose.
              </div>
            )}
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full p-4 text-sm text-slate-800 font-sans focus:outline-none resize-y leading-relaxed"
            style={{ minHeight }}
          />
        )}

        {/* Bottom Status Bar */}
        <div className="bg-slate-50 border-t border-slate-200 px-3 py-1.5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-emerald-600">
              <CheckCircle className="w-3 h-3" />
              <span>DOMPurify XSS Filter Active</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span>{wordCount} words</span>
            <span>{value.length} characters</span>
          </div>
        </div>
      </div>
    </div>
  );
};
