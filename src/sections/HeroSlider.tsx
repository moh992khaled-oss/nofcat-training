import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function HeroSlider() {
  const { t, lang } = useLanguage();
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      id: 1,
      titleKey: 'hero.slide1.title',
      subtitleKey: 'hero.slide1.subtitle',
      bg: 'hero-bg',
    },
    {
      id: 2,
      titleKey: 'hero.slide2.title',
      subtitleKey: 'hero.slide2.subtitle',
      bg: 'hero-bg-2',
    },
    {
      id: 3,
      titleKey: 'hero.slide3.title',
      subtitleKey: 'hero.slide3.subtitle',
      bg: 'hero-bg-3',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-[600px] md:h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          } ${slide.bg}`}
        >
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className={`max-w-3xl ${lang === 'ar' ? 'text-right' : 'text-left'} text-white`}>
                <h1
                  key={`title-${current}`}
                  className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight animate-fade-in-up"
                >
                  {t(slide.titleKey)}
                </h1>
                <p
                  key={`sub-${current}`}
                  className="text-lg md:text-xl text-cyan-100 mb-8 animate-fade-in-up"
                  style={{ animationDelay: '0.2s' }}
                >
                  {t(slide.subtitleKey)}
                </p>
                <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <button
                    onClick={() => scrollTo('about')}
                    className="btn-primary"
                  >
                    {t('hero.cta.more')}
                    {lang === 'ar' ? (
                      <svg className="w-5 h-5 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    )}
                  </button>
                  <button
                    onClick={() => scrollTo('contact')}
                    className="btn-outline"
                  >
                    {t('hero.cta.contact')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`transition-all rounded-full ${
              idx === current ? 'w-12 h-3 bg-white' : 'w-3 h-3 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => setCurrent(prev => (prev - 1 + slides.length) % slides.length)}
        className={`absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'right-4' : 'left-4'} z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur text-white flex items-center justify-center transition-all`}
        aria-label="Previous"
      >
        {lang === 'ar' ? (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polyline points="9 18 15 12 9 6" />
          </svg>
        ) : (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polyline points="15 18 9 12 15 6" />
          </svg>
        )}
      </button>
      <button
        onClick={() => setCurrent(prev => (prev + 1) % slides.length)}
        className={`absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'left-4' : 'right-4'} z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur text-white flex items-center justify-center transition-all`}
        aria-label="Next"
      >
        {lang === 'ar' ? (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polyline points="15 18 9 12 15 6" />
          </svg>
        ) : (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polyline points="9 18 15 12 9 6" />
          </svg>
        )}
      </button>
    </section>
  );
}
