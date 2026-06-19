import { useLanguage } from '../context/LanguageContext';

export default function CertificatesSection() {
  const { t, lang } = useLanguage();

  const certs = ['certs.item1', 'certs.item2', 'certs.item3'];

  return (
    <section id="certificates" className="py-20 bg-gradient-to-br from-brand-500 to-brand-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern opacity-20"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-tight">
              {t('certs.title')}
            </h2>
            <p className="text-cyan-100 leading-loose mb-8 text-lg">
              {t('certs.description')}
            </p>
            <ul className="space-y-4">
              {certs.map((key, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-cyan-50 text-lg leading-relaxed">{t(key)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Certificates Image Slider */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {[
                'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=400',
                'https://images.unsplash.com/photo-1606166325683-e6deb697d301?w=400',
                'https://images.unsplash.com/photo-1532635241-17e820acc59f?w=400',
                'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400',
              ].map((img, i) => (
                <div key={i} className={`rounded-xl overflow-hidden shadow-2xl ${i % 2 === 1 ? 'mt-8' : ''}`}>
                  <img src={img} alt={`Certificate ${i + 1}`} className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500" />
                </div>
              ))}
            </div>
            {/* Decorative badge */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent-500 rounded-full flex items-center justify-center text-white font-black text-center shadow-2xl">
              <div>
                <div className="text-2xl">15+</div>
                <div className="text-[9px]">{lang === 'ar' ? 'سنة' : 'Years'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
