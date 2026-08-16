import React, { useState, useRef } from 'react';
import { UploadCloud, X, Image as ImageIcon, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { db } from '../../lib/supabase';

interface FileUploadProps {
  value: string | null;
  onChange: (url: string | null) => void;
  bucket?: string;
  label?: string;
  helperText?: string;
  acceptSvg?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  value,
  onChange,
  bucket = 'branding',
  label = 'Upload Image',
  helperText = 'PNG, JPEG, WebP, SVG up to 5MB',
  acceptSvg = true,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [customUrl, setCustomUrl] = useState(value || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedMimeTypes = acceptSvg 
    ? ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
    : ['image/png', 'image/jpeg', 'image/webp'];

  const handleFileProcess = async (file: File) => {
    setErrorMessage(null);

    // MIME type check
    if (!acceptedMimeTypes.includes(file.type)) {
      setErrorMessage(`Invalid file format: ${file.type}. Allowed: PNG, JPEG, WebP${acceptSvg ? ', SVG' : ''}`);
      return;
    }

    // Size limit check (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('File size exceeds 5MB limit.');
      return;
    }

    setIsUploading(true);
    try {
      const uploadedUrl = await db.uploadFile(file, bucket);
      onChange(uploadedUrl);
      setCustomUrl(uploadedUrl);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to upload file');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileProcess(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    onChange(null);
    setCustomUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-xs font-semibold text-slate-800 font-mono">
          {label}
        </label>
      )}

      {/* If file is already selected / uploaded */}
      {value ? (
        <div className="flex items-center gap-4 p-3 rounded-xl border border-slate-200 bg-slate-50/80">
          <div className="w-16 h-16 rounded-lg bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
            <img
              src={value}
              alt="Uploaded file preview"
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 text-xs font-medium text-emerald-700">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Asset Synced & Ready</span>
            </div>
            <div className="text-[11px] text-slate-500 truncate font-mono mt-0.5" title={value}>
              {value.startsWith('data:') ? 'Inline Encoded Data URI' : value}
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* Drag & Drop Upload Zone */
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-red-600 bg-red-50/50'
              : 'border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50/50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={acceptedMimeTypes.join(',')}
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="p-3 rounded-full bg-slate-100 text-slate-600">
              {isUploading ? (
                <Loader2 className="w-6 h-6 animate-spin text-red-600" />
              ) : (
                <UploadCloud className="w-6 h-6 text-red-600" />
              )}
            </div>
            <div className="text-xs font-medium text-slate-800">
              {isUploading ? (
                <span className="text-red-600 font-semibold font-mono">Optimizing & uploading...</span>
              ) : (
                <>
                  <span className="text-red-600 font-semibold underline">Click to upload</span> or drag and drop
                </>
              )}
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              {helperText}
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2 rounded-lg border border-red-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Alternative Direct URL Input Toggle */}
      <div className="pt-1 flex items-center justify-between text-[11px]">
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-slate-500 hover:text-slate-800 underline font-mono"
        >
          {showUrlInput ? 'Hide manual URL input' : 'Or paste direct image URL'}
        </button>
      </div>

      {showUrlInput && (
        <div className="flex gap-2 pt-1">
          <input
            type="url"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="https://images.unsplash.com/photo-..."
            className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 font-mono"
          />
          <button
            type="button"
            onClick={() => {
              onChange(customUrl || null);
            }}
            className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800"
          >
            Apply URL
          </button>
        </div>
      )}
    </div>
  );
};
