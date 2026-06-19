import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { heroSlides } from '../data/siteData';

interface Slide {
  image: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  badge: { ar: string; en: string };
}

export default function PremiumSlider() {
  const { lang } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<number | null>(null);
  const progressRef = useRef<number | null>(null);

  const SLIDE_DURATION = 8000; // 8 seconds
  const slides = heroSlides as Slide[];

  // Auto-play with progress
  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);

    let elapsed = (progress / 100) * SLIDE_DURATION;
    const startTime = Date.now() - elapsed;

    intervalRef.current = window.setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
      setProgress(0);
    }, SLIDE_DURATION - elapsed);

    progressRef.current = window.setInterval(() => {
      const newElapsed = Date.now() - startTime;
      const newProgress = (newElapsed / SLIDE_DURATION) * 100;
      if (newProgress >= 100) {
        setProgress(0);
      } else {
        setProgress(newProgress);
      }
    }, 50);
  }, [progress, slides.length]);

  useEffect(() => {
    if (!isPaused) {
      startAutoPlay();
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [current, isPaused, startAutoPlay]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        if (lang === 'ar') nextSlide(); else prevSlide();
      } else if (e.key === 'ArrowRight') {
        if (lang === 'ar') prevSlide(); else nextSlide();
      } else if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        setIsPaused(p => !p);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lang]);

  // Touch handlers
  const touchStart = useRef(0);
  const touchEnd = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.targetTouches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStart.current - touchEnd.current;
    if (Math.abs(diff) > 75) {
      if (diff > 0) {
        if (lang === 'ar') prevSlide(); else nextSlide();
      } else {
        if (lang === 'ar') nextSlide(); else prevSlide();
      }
    }
  };

  const nextSlide = () => {
    setCurrent(prev => (prev + 1) % slides.length);
    setProgress(0);
  };
  const prevSlide = () => {
    setCurrent(prev => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };
  const goToSlide = (idx: number) => {
    setCurrent(idx);
    setProgress(0);
  };

  // Parallax mouse effect
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  

  const slide = slides[current];

  return (
    <section
      ref={containerRef}
      className="relative h-[650px] sm:h-[750px] overflow-hidden bg-brand-900 group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchMove={(e) => { touchEnd.current = e.targetTouches[0].clientX; }}
      onTouchEnd={handleTouchEnd}
    >
      {/* ============ SLIDES LAYER ============ */}
      {slides.map((s, i) => {
        const isActive = i === current;
        return (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-[1500ms] ease-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
            style={{
              transform: isActive ? 'scale(1)' : 'scale(1.1)',
              transitionProperty: 'opacity, transform',
            }}
          >
            {/* Image with Ken Burns */}
            <img
              src={s.image}
              className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-out ${
                isActive ? 'scale-110' : 'scale-100'
              }`}
              alt={s.title[lang]}
              style={{
                transform: isActive ? `scale(1.1) translate(${(mousePos.x - 50) * -0.02}px, ${(mousePos.y - 50) * -0.02}px)` : 'scale(1)',
                transition: 'transform 10s ease-out',
              }}
            />
            {/* Gradient overlays */}
            <div className="absolute inset-0 hero-gradient opacity-90"></div>
            <div className="absolute inset-0 hero-pattern opacity-50"></div>
            {/* Vignette effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-brand-900/30"></div>
          </div>
        );
      })}

      {/* ============ DECORATIVE SHAPES ============ */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl animate-float pointer-events-none"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-accent-400 rounded-full animate-pulse pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-white rounded-full animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>

      {/* ============ CONTENT ============ */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Text Content */}
          <div
            className={`text-white ${lang === 'ar' ? 'text-right' : 'text-left'}`}
            key={`text-${current}`}
          >
            {/* Logo Only */}
            <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
              <img
                src="/logo.svg"
                alt="NAFT"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white p-1 shadow-2xl animate-float"
              />
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4 overflow-hidden">
              <span
                className="block opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]"
                style={{ transform: `translateY(${(mousePos.y - 50) * -0.05}px)` }}
              >
                <span className="bg-gradient-to-r from-accent-300 via-accent-400 to-amber-200 bg-clip-text text-transparent">
                  {lang === 'ar' ? slide.title.ar : slide.title.en}
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-white/90 leading-relaxed mb-8 max-w-xl opacity-0 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]">
              {lang === 'ar' ? slide.subtitle.ar : slide.subtitle.en}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.6s_forwards]">
              <Link
                to="/programs"
                className="group/btn relative inline-flex items-center gap-2 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-7 py-3.5 rounded-xl font-black transition-all shadow-2xl shadow-accent-500/40 hover:scale-105 overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></span>
                <span className="relative">{lang === 'ar' ? 'تصفح الدورات' : 'Browse Courses'}</span>
                <svg className={`relative w-5 h-5 ${lang === 'ar' ? 'rotate-180' : ''} group-hover/btn:translate-x-1 transition-transform`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border-2 border-white/30 px-7 py-3.5 rounded-xl font-black transition-all hover:scale-105"
              >
                <span>{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</span>
              </Link>
            </div>
          </div>

          {/* Visual Card */}
          <div className="hidden lg:block" key={`visual-${current}`}>
            <div className="relative w-full max-w-md mx-auto">
              {/* Animated rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/30 animate-spin-slow"></div>
              <div className="absolute inset-6 rounded-full border border-white/20" style={{ animation: 'spin 20s linear infinite reverse' }}></div>
              <div className="absolute inset-12 rounded-full border border-accent-400/30" style={{ animation: 'spin 15s linear infinite' }}></div>

              {/* Center Card with parallax */}
              <div
                className="relative aspect-square bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center text-9xl opacity-0 animate-[fadeInUp_1s_ease-out_0.3s_forwards]"
                style={{ transform: `translate(${(mousePos.x - 50) * -0.03}px, ${(mousePos.y - 50) * -0.03}px)` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-accent-500/10"></div>
                <div className="relative text-center">
                  <div className="text-9xl animate-float">🎓</div>
                  <div className="mt-4 px-4">
                    <div className="text-2xl font-black text-white mb-1">
                      {lang === 'ar' ? 'شركة نفط للتموين' : 'NAFT Catering'}
                    </div>
                    <div className="text-xs text-accent-300 font-bold">
                      {lang === 'ar' ? 'شركة نفط للتموين' : 'NAFT Catering'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Icons with parallax */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent-500 rounded-2xl flex items-center justify-center text-3xl shadow-2xl animate-float">
                🏆
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-2xl animate-float" style={{ animationDelay: '1s' }}>
                ⭐
              </div>
              <div className="absolute top-1/3 -left-6 w-14 h-14 bg-brand-500 rounded-2xl flex items-center justify-center text-2xl shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                🎯
              </div>
              <div className="absolute bottom-1/3 -right-6 w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-xl animate-float" style={{ animationDelay: '1.5s' }}>
                💡
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ NAVIGATION ARROWS ============ */}
      <button
        onClick={lang === 'ar' ? nextSlide : prevSlide}
        className={`absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'right-4 md:right-8' : 'left-4 md:left-8'} z-30 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-accent-500 backdrop-blur-md border border-white/20 hover:border-accent-500 flex items-center justify-center text-white transition-all hover:scale-110 opacity-0 group-hover:opacity-100`}
        aria-label="Previous slide"
      >
        <svg className={`w-6 h-6 ${lang === 'ar' ? '' : 'rotate-180'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        onClick={lang === 'ar' ? prevSlide : nextSlide}
        className={`absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'left-4 md:left-8' : 'right-4 md:right-8'} z-30 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-accent-500 backdrop-blur-md border border-white/20 hover:border-accent-500 flex items-center justify-center text-white transition-all hover:scale-110 opacity-0 group-hover:opacity-100`}
        aria-label="Next slide"
      >
        <svg className={`w-6 h-6 ${lang === 'ar' ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* ============ SLIDE COUNTER ============ */}
      <div className="absolute top-6 right-6 md:top-8 md:right-8 z-30 glass px-4 py-2 rounded-full">
        <div className="text-white font-black text-sm flex items-center gap-2">
          <span className="text-accent-400">{String(current + 1).padStart(2, '0')}</span>
          <span className="text-white/50">/</span>
          <span className="text-white/70">{String(slides.length).padStart(2, '0')}</span>
        </div>
      </div>

      {/* ============ DOTS NAVIGATION ============ */}
      <div className="absolute bottom-24 md:bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`group relative transition-all rounded-full ${
              idx === current ? 'w-12 h-3' : 'w-3 h-3'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          >
            <div className={`absolute inset-0 rounded-full transition-all ${
              idx === current ? 'bg-accent-500' : 'bg-white/40 group-hover:bg-white/70'
            }`}></div>
            {idx === current && (
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-accent-500 text-white text-[10px] font-bold px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {String(idx + 1).padStart(2, '0')}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* ============ PROGRESS BAR ============ */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-1.5 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-accent-400 via-accent-500 to-accent-400 relative overflow-hidden"
          style={{ width: `${progress}%`, transition: 'width 50ms linear' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent" style={{ animation: 'shimmer 2s infinite' }}></div>
        </div>
      </div>

      {/* ============ PLAY/PAUSE INDICATOR ============ */}
      <button
        onClick={() => setIsPaused(p => !p)}
        className={`absolute bottom-6 ${lang === 'ar' ? 'left-6' : 'right-6'} z-30 w-10 h-10 rounded-full glass hover:bg-white/20 flex items-center justify-center text-white text-sm transition-all`}
        aria-label={isPaused ? 'Play' : 'Pause'}
      >
        {isPaused ? '▶' : '⏸'}
      </button>

      {/* ============ SCROLL INDICATOR ============ */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 hidden md:flex flex-col items-center gap-1 text-white/70 animate-bounce">
        <span className="text-[10px] font-bold tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>

      

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>
    </section>
  );
}