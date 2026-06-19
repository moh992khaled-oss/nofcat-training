import { useLanguage } from '../context/LanguageContext';

export default function TrainingPlansSection() {
  const { t } = useLanguage();

  const plans = [
    { month: 'plans.month.jan', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400' },
    { month: 'plans.month.feb', image: 'https://images.unsplash.com/photo-1554224154-26032cdc0c1b?w=400' },
    { month: 'plans.month.mar', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400' },
    { month: 'plans.month.apr', image: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=400' },
    { month: 'plans.month.may', image: 'https://images.unsplash.com/photo-1554224154-3a589877462e?w=400' },
    { month: 'plans.month.jun', image: 'https://images.unsplash.com/photo-1554224311-beee460c201f?w=400' },
    { month: 'plans.month.jul', image: 'https://images.unsplash.com/photo-1554224155-3a589877462e?w=400' },
    { month: 'plans.month.aug', image: 'https://images.unsplash.com/photo-1554224154-26032cdc0c1b?w=400' },
    { month: 'plans.month.sep', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400' },
    { month: 'plans.month.oct', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400' },
    { month: 'plans.month.nov', image: 'https://images.unsplash.com/photo-1554224311-beee460c201f?w=400' },
    { month: 'plans.month.dec', image: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=400' },
  ];

  return (
    <section id="plans" className="py-20 bg-slate-50 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title section-title-center">
            {t('plans.title')}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {plans.map((plan, i) => (
            <a
              key={i}
              href="#"
              className="group relative block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="aspect-[3/4] bg-white">
                <img
                  src={plan.image}
                  alt={t(plan.month)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <div className="font-black text-lg mb-1">{t(plan.month)}</div>
                <div className="text-xs text-cyan-200 inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {t('plans.download')}
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
