import { useLanguage } from '../context/LanguageContext';

export default function ClientsSection() {
  const { t } = useLanguage();

  const clients = [
    { name: 'Saudi Aramco', logo: '🛢️' },
    { name: 'KFUPM', logo: '🎓' },
    { name: 'IPA', logo: '🏛️' },
    { name: 'Monshaat', logo: '🏢' },
    { name: 'HRDF', logo: '💼' },
    { name: 'Chamber of Commerce', logo: '🏪' },
    { name: 'NEOM', logo: '🏙️' },
    { name: 'SABIC', logo: '🏭' },
    { name: 'STC', logo: '📡' },
    { name: 'SAMI', logo: '🛡️' },
    { name: 'TAQA', logo: '⚡' },
    { name: 'Maaden', logo: '⛏️' },
  ];

  return (
    <section id="clients" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title section-title-center">
            {t('clients.title')}
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-relaxed">
            {t('clients.description')}
          </p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {clients.map((client, i) => (
            <div
              key={i}
              className="aspect-square bg-white border-2 border-slate-100 rounded-2xl flex flex-col items-center justify-center p-4 hover:border-brand-500 hover:shadow-xl transition-all group"
            >
              <div className="text-4xl md:text-5xl mb-2 group-hover:scale-110 transition-transform">
                {client.logo}
              </div>
              <div className="text-xs font-bold text-slate-700 text-center">
                {client.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
