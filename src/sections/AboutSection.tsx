import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();
  const [counts, setCounts] = useState({ courses: 0, trainees: 0, trainers: 0, years: 0 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targets = { courses: 120, trainees: 3500, trainers: 45, years: 15 };
          const duration = 2000;
          const steps = 60;
          let step = 0;
          const interval = setInterval(() => {
            step++;
            const progress = step / steps;
            setCounts({
              courses: Math.floor(targets.courses * progress),
              trainees: Math.floor(targets.trainees * progress),
              trainers: Math.floor(targets.trainers * progress),
              years: Math.floor(targets.years * progress),
            });
            if (step >= steps) {
              clearInterval(interval);
              setCounts(targets);
            }
          }, duration / steps);
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img
            src="/logo.svg"
            alt="شركة نفط للتموين"
            className="w-28 h-28 rounded-full bg-white p-1 logo-glow shadow-xl"
          />
        </div>

        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            {t('about.title')}
          </h2>
          <p className="text-lg text-accent-600 font-bold mb-6">
            {t('about.subtitle')}
          </p>
          <div className="max-w-4xl mx-auto text-slate-600 leading-loose text-lg">
            {t('about.description')}
          </div>
        </div>

        {/* Stats */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {[
            { value: counts.courses, label: t('stats.courses'), icon: '📚' },
            { value: counts.trainees, label: t('stats.trainees'), icon: '👥' },
            { value: counts.trainers, label: t('stats.trainers'), icon: '👨‍🏫' },
            { value: counts.years, label: t('stats.years'), icon: '🏆' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 hover:border-brand-500 transition-all hover:shadow-xl">
              <div className="text-5xl mb-3">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-black text-brand-500 mb-1">
                {stat.value.toLocaleString()}+
              </div>
              <div className="text-slate-600 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
