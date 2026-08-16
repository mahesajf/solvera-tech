import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Pause, 
  Play, 
  Sparkles, 
  Layers,
  ShieldCheck,
  Zap,
  Server
} from 'lucide-react';
import { HeroSlide } from '../../types';

interface HeroSliderProps {
  slides: HeroSlide[];
  onNavigate: (path: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  slides,
  onNavigate,
}) => {
  const activeSlides = slides.filter(s => s.published);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = activeSlides.length;

  useEffect(() => {
    if (total <= 1 || !isPlaying) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [total, isPlaying, currentIndex]);

  if (total === 0) return null;

  const currentSlide = activeSlides[currentIndex] || activeSlides[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  return (
    <div 
      className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 text-white shadow-2xl transition-all duration-300"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Background Graphic & Image with Layered Overlay */}
      <div className="absolute inset-0 z-0">
        {currentSlide.bg_image_url && (
          <img
            src={currentSlide.bg_image_url}
            alt={currentSlide.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-20 filter contrast-125 scale-105 transition-all duration-1000"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/70" />
        <div className="absolute inset-0 subtle-grid-bg opacity-30 pointer-events-none" />
      </div>

      {/* Slide Content */}
      <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-12 sm:py-20 lg:py-24 max-w-5xl space-y-8">
        {/* Badge & Metrics Row */}
        <div className="flex flex-wrap items-center gap-3">
          {currentSlide.badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-xs font-mono text-slate-200 shadow-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="font-semibold">{currentSlide.badge}</span>
            </div>
          )}
          {currentSlide.metrics_badge && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/60 border border-red-800/80 text-[11px] font-mono text-red-300">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>{currentSlide.metrics_badge}</span>
            </div>
          )}
        </div>

        {/* Title and Tagline */}
        <div className="space-y-4 max-w-4xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-heading">
            {currentSlide.title}{' '}
            {currentSlide.highlighted_text && (
              <span className="text-red-500 underline decoration-red-600/50 decoration-wavy decoration-2">
                {currentSlide.highlighted_text}
              </span>
            )}
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed font-normal max-w-3xl">
            {currentSlide.subtitle}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
          {currentSlide.primary_cta_text && (
            <button
              onClick={() => onNavigate(currentSlide.primary_cta_link || '/contact')}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-red-900/30 transition-all active:scale-[0.98] group"
            >
              <span>{currentSlide.primary_cta_text}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          )}

          {currentSlide.secondary_cta_text && (
            <button
              onClick={() => onNavigate(currentSlide.secondary_cta_link || '/portfolio')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm sm:text-base font-semibold bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 transition-colors backdrop-blur-sm"
            >
              <span>{currentSlide.secondary_cta_text}</span>
            </button>
          )}
        </div>

        {/* Tech Stack Pills */}
        {currentSlide.tech_tags && currentSlide.tech_tags.length > 0 && (
          <div className="pt-4 flex flex-wrap items-center gap-2 border-t border-slate-800/80">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1">
              Stack & Protocols:
            </span>
            {currentSlide.tech_tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Slider Controls Bar (Bottom) */}
      {total > 1 && (
        <div className="relative z-20 px-6 sm:px-12 py-4 bg-slate-950/80 border-t border-slate-800/80 backdrop-blur-md flex items-center justify-between gap-4">
          {/* Dot Indicators */}
          <div className="flex items-center gap-2">
            {activeSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx 
                    ? 'w-8 bg-red-600' 
                    : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
            <span className="ml-2 text-xs font-mono text-slate-400">
              0{currentIndex + 1} / 0{total}
            </span>
          </div>

          {/* Controls: Prev, Pause/Play, Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 text-xs transition-colors"
              title={isPlaying ? 'Pause Auto-slide' : 'Resume Auto-slide'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={handlePrev}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
