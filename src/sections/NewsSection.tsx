import { useLanguage } from '../context/LanguageContext';

export default function NewsSection() {
  const { t, lang } = useLanguage();

  const news = [
    {
      title: { ar: 'فرصة مميزة لطلاب ليبيا - SolidWorks مجاناً', en: 'Special Opportunity for Libyan Students - SolidWorks Free' },
      desc: { ar: 'دورة SolidWorks المجانية المقدمة لطلاب الهندسة في ليبيا', en: 'Free SolidWorks course for engineering students in Libya' },
      date: '2025-08-27',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600',
    },
    {
      title: { ar: 'مشروع الرقمنة', en: 'Digital Transformation Project' },
      desc: { ar: 'انطلاق المجموعات التاسعة والعاشرة من برنامج "الموظف الرقمي" المعتمد في مدينة طرابلس', en: 'Launching the 9th and 10th batches of the certified "Digital Employee" program in Tripoli' },
      date: '2024-08-23',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600',
    },
    {
      title: { ar: 'البرنامج التدريبي سوليد ورك الكهربائي', en: 'SolidWorks Electrical Training Program' },
      desc: { ar: 'دورة تدريبية متخصصة في التصميم الكهربائي باستخدام SolidWorks', en: 'Specialized training course in electrical design using SolidWorks' },
      date: '2024-08-23',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600',
    },
    {
      title: { ar: 'تخريج دفعة جديدة من المتدربين', en: 'Graduation of New Trainee Batch' },
      desc: { ar: 'احتفالية تخريج الدفعة الجديدة من برنامج القيادة والإدارة', en: 'Graduation ceremony of the new batch of the Leadership and Management program' },
      date: '2024-07-15',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600',
    },
  ];

  return (
    <section id="news" className="py-20 bg-slate-50 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title section-title-center">
            {t('news.title')}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((item, i) => (
            <div key={i} className="news-card">
              <div className="overflow-hidden">
                <img src={item.image} alt={item.title[lang]} />
              </div>
              <div className="p-5">
                <div className="text-xs text-brand-500 font-semibold mb-2">
                  {new Date(item.date).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
                <h3 className="font-black text-slate-900 mb-2 line-clamp-2 leading-snug">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                  {item.desc[lang]}
                </p>
                <button className="text-brand-500 hover:text-accent-500 font-bold text-sm inline-flex items-center gap-1 transition-colors">
                  {t('news.read.more')}
                  {lang === 'ar' ? (
                    <svg className="w-4 h-4 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
