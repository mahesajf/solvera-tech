import React from 'react';
import { SiteSettings } from '../../types';

interface LogoProps {
  settings?: SiteSettings | null;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark' | 'auto';
}

export const Logo: React.FC<LogoProps> = ({ 
  settings, 
  className = '', 
  size = 'md',
  variant = 'auto' 
}) => {
  const logoUrl = settings?.logo_url;
  const siteName = settings?.site_name || 'Solvera Tech';

  const sizeClasses = {
    sm: 'h-6 text-base',
    md: 'h-8 text-xl',
    lg: 'h-11 text-2xl',
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-9 h-9',
  };

  // If a custom logo has been uploaded to Supabase Storage, render it
  if (logoUrl) {
    return (
      <div className={`flex items-center gap-2.5 select-none ${className}`}>
        <img
          src={logoUrl}
          alt={siteName}
          referrerPolicy="no-referrer"
          className={`${sizeClasses[size].split(' ')[0]} w-auto object-contain max-w-[200px]`}
        />
      </div>
    );
  }

  // Fallback to distinct Solvera Tech engineered wordmark
  return (
    <div className={`flex items-center gap-2.5 font-bold tracking-tight select-none ${className}`}>
      {/* Precision Geometric Monogram Icon */}
      <div className={`relative flex items-center justify-center rounded-lg bg-slate-950 text-white shadow-sm ring-1 ring-slate-800 ${iconSizes[size]}`}>
        <svg viewBox="0 0 24 24" fill="none" className="w-4/5 h-4/5">
          {/* Signal Red Diagnostic Node Accent */}
          <path
            d="M4 8L12 4L20 8L12 12L4 8Z"
            fill="#C5222D"
          />
          <path
            d="M4 12L12 16L20 12"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 16L12 20L20 16"
            stroke="#94A3B8"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Styled Wordmark */}
      <div className="flex items-baseline tracking-tight">
        <span className={`font-extrabold uppercase font-heading ${
          variant === 'dark' ? 'text-white' : variant === 'light' ? 'text-slate-950' : 'text-slate-900'
        } ${sizeClasses[size].split(' ')[1]}`}>
          SOLVERA
        </span>
        <span className={`ml-1.5 font-bold text-red-600 uppercase font-mono tracking-wider ${
          size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-xs' : 'text-[11px]'
        }`}>
          TECH LABS
        </span>
      </div>
    </div>
  );
};
