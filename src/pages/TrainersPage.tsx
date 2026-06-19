import { useLanguage } from '../context/LanguageContext';
import { trainers as initialTrainers } from '../data/siteData';

const additionalTrainers = [
  { id: 4, name: { ar: 'د. فاطمة الزهراني', en: 'Dr. Fatima Al-Zahrani' }, title: { ar: 'خبيرة سلامة الغذاء', en: 'Food Safety Expert' }, img: '👤', courses: 12, exp: '14' },
  { id: 5, name: { ar: 'م. عمر السعيدي', en: 'Eng. Omar Al-Saeedi' }, title: { ar: 'مدرب Power BI', en: 'Power BI Trainer' }, img: '👤', courses: 18, exp: '11' },
  { id: 6, name: { ar: 'أ. منى الحربي', en: 'Mona Al-Harbi' }, title: { ar: 'مدربة خدمة العملاء', en: 'Customer Service' }, img: '👤', courses: 9, exp: '8' },
];

const allTrainers = [...initialTrainers, ...additionalTrainers];

export default function TrainersPage() {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-l from-brand-500 to-brand-700 py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-black mb-4">{lang === 'ar' ? 'المدربون' : 'Trainers'}</h1>
          <p className="text-accent-400 text-lg font-bold">
            {lang === 'ar' ? 'نخبة من أفضل المدربين المعتمدين دولياً' : 'Elite internationally certified trainers'}
          </p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {allTrainers.map(t => (
              <div key={t.id} className="group text-center bg-slate-50 rounded-2xl p-6 hover:shadow-2xl transition-all hover:-translate-y-2 border-b-4 border-transparent hover:border-accent-500">
                <div className="w-full aspect-square bg-gradient-to-br from-brand-100 to-brand-200 rounded-2xl flex items-center justify-center text-7xl text-brand-300 mb-4 border-b-8 border-brand-200 group-hover:border-brand-500 transition-all">
                  {t.img}
                </div>
                <h4 className="font-black text-slate-800 mb-1">{lang === 'ar' ? t.name.ar : t.name.en}</h4>
                <p className="text-xs text-accent-500 font-bold mb-4">{lang === 'ar' ? t.title.ar : t.title.en}</p>
                <div className="grid grid-cols-2 gap-2 text-xs border-t pt-4">
                  <div>
                    <div className="font-black text-brand-500 text-lg">{t.exp}+</div>
                    <div className="text-slate-500">{lang === 'ar' ? 'سنة خبرة' : 'Years'}</div>
                  </div>
                  <div>
                    <div className="font-black text-brand-500 text-lg">{t.courses}+</div>
                    <div className="text-slate-500">{lang === 'ar' ? 'دورة' : 'Courses'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
