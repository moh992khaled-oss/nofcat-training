import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { libraryResources as resources } from '../data/siteData';

const allResources = [
  ...resources,
  { id: 3, type: 'video', title: { ar: 'شرح Power BI للمبتدئين', en: 'Power BI for Beginners' } },
  { id: 4, type: 'pdf', title: { ar: 'دليل HACCP الشامل', en: 'Complete HACCP Guide' } },
  { id: 5, type: 'article', title: { ar: 'فن القيادة في المؤسسات', en: 'Leadership Art' } },
  { id: 6, type: 'guide', title: { ar: 'إرشادات سلامة الغذاء', en: 'Food Safety Guidelines' } },
];

export default function ResourcesPage() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'pdf' | 'video' | 'guide' | 'article'>('all');

  const filtered = filter === 'all' ? allResources : allResources.filter(r => r.type === filter);

  const filters = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'pdf', ar: 'PDF', en: 'PDF' },
    { id: 'video', ar: 'فيديو', en: 'Video' },
    { id: 'guide', ar: 'أدلة', en: 'Guides' },
    { id: 'article', ar: 'مقالات', en: 'Articles' },
  ];

  const getIcon = (type: string) => {
    if (type === 'pdf') return '📄';
    if (type === 'video') return '🎥';
    if (type === 'guide') return '📖';
    return '📰';
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-l from-brand-500 to-brand-700 py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-black mb-4">{lang === 'ar' ? 'المكتبة التعليمية' : 'Learning Library'}</h1>
          <p className="text-accent-400 text-lg font-bold">
            {lang === 'ar' ? 'مصادر تعليمية متكاملة لدعم رحلتك في التعلم' : 'Educational resources to support your learning journey'}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-2">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className={`px-5 py-2 rounded-full font-black text-sm transition-all ${
                filter === f.id ? 'bg-brand-500 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {lang === 'ar' ? f.ar : f.en}
            </button>
          ))}
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(r => (
            <div key={r.id} className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-all flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                {getIcon(r.type)}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-800 text-sm">{lang === 'ar' ? r.title.ar : r.title.en}</h3>
                <span className="text-[10px] uppercase tracking-wider font-bold text-accent-500">{r.type}</span>
              </div>
              <button className="text-brand-500 hover:text-accent-500 text-xl">↓</button>
            </div>
          ))}
        </div>
      </section>

      {/* Certificate Verification */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-gradient-to-br from-brand-500 to-brand-700 rounded-3xl p-8 sm:p-12 text-white text-center shadow-2xl">
            <div className="text-5xl mb-4">🏅</div>
            <h2 className="text-2xl sm:text-3xl font-black mb-4">{lang === 'ar' ? 'التحقق من الشهادات' : 'Verify Certificate'}</h2>
            <p className="text-brand-100 mb-8 text-sm">
              {lang === 'ar' ? 'أدخل رمز الشهادة للتحقق من صحتها' : 'Enter certificate code to verify authenticity'}
            </p>
            <input
              type="text"
              placeholder="NAFT-2026-XXXX"
              className="w-full bg-white/10 border-2 border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 outline-none focus:bg-white/20 mb-4"
            />
            <button className="w-full bg-accent-500 hover:bg-accent-600 py-3 rounded-xl font-black transition-all">
              {lang === 'ar' ? 'تحقق الآن' : 'Verify Now'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
