import { useLanguage } from '../context/LanguageContext';

export default function ServicesSection() {
  const { t, lang } = useLanguage();

  const features = [
    'services.feature1',
    'services.feature2',
    'services.feature3',
    'services.feature4',
    'services.feature5',
    'services.feature6',
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
            <div className="inline-block px-4 py-1.5 bg-brand-50 text-brand-500 rounded-full text-sm font-semibold mb-4">
              {t('services.tagline')}
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-brand-500 mb-4">
              {t('services.title')}
            </h2>
            <p className="text-slate-600 leading-loose mb-8">
              {t('services.description')}
            </p>
            <ul className="feature-list">
              {features.map((key, i) => (
                <li key={i}>
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-500/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-brand-500/20 rounded-full blur-2xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"
                alt="Training"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 to-transparent"></div>
              <div className="absolute bottom-6 right-6 left-6 text-white">
                <div className="text-3xl font-black mb-1">15+</div>
                <div className="text-sm">{lang === 'ar' ? 'سنة من التميز في التدريب' : 'Years of Excellence in Training'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
