import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { stats, programs, trainers, news, partners } from '../data/siteData';
import PremiumSlider from '../components/PremiumSlider';

export default function HomePage() {
  const { lang } = useLanguage();

  return (
    <div>
      {/* ============ PREMIUM HERO SLIDER ============ */}
      <PremiumSlider />

      {/* ============ STATS ============ */}
      <section className="py-12 bg-brand-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-2xl sm:text-3xl font-black text-accent-500">{s.number}+</div>
              <div className="text-xs text-brand-100 mt-1">{lang === 'ar' ? s.label.ar : s.label.en}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ ABOUT BRIEF ============ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <div className="inline-block px-4 py-1 bg-brand-50 text-brand-500 rounded-full text-sm font-bold mb-4">{lang === 'ar' ? '🏢 من نحن' : '🏢 About Us'}</div>
            <h2 className="azaad-title text-4xl">{lang === 'ar' ? 'عن شركة نفط للتموين' : 'About NAFT Catering'}</h2>
            <p className="text-slate-600 leading-loose text-lg mb-6">
              {lang === 'ar'
                ? 'مركز تدريب رائد ومعتمد دولياً، نقدم برامج تدريبية احترافية بمعايير عالمية لتطوير الكفاءات في المجالات الفنية والإدارية والتقنية.'
                : 'A leading internationally certified training center offering professional training programs with international standards for technical, administrative, and technology fields.'}
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-brand-50 p-4 rounded-xl border-r-4 border-brand-500">
                <h4 className="font-black text-brand-500 mb-1">{lang === 'ar' ? 'رؤيتنا' : 'Vision'}</h4>
                <p className="text-xs text-slate-500">{lang === 'ar' ? 'الريادة في خدمات التموين النفطي' : 'Leading in oil catering services'}</p>
              </div>
              <div className="bg-accent-50 p-4 rounded-xl border-r-4 border-accent-500">
                <h4 className="font-black text-accent-500 mb-1">{lang === 'ar' ? 'رسالتنا' : 'Mission'}</h4>
                <p className="text-xs text-slate-500">{lang === 'ar' ? 'تطوير الكفاءات الوطنية' : 'Developing national capabilities'}</p>
              </div>
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-xl hover:scale-105 transition-all">
              {lang === 'ar' ? 'اقرأ المزيد' : 'Read More'} ←
            </Link>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800" className="w-full h-full object-cover" alt="About" />
              </div>
              <div className="absolute -top-6 -right-6 bg-accent-500 text-white px-6 py-4 rounded-2xl shadow-2xl">
                <div className="text-3xl font-black">15+</div>
                <div className="text-xs">{lang === 'ar' ? 'سنة خبرة' : 'Years'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROGRAMS ============ */}
      <section className="py-20 bg-slate-50 relative">
        <div className="absolute inset-0 pattern-bg"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1 bg-brand-50 text-brand-500 rounded-full text-sm font-bold mb-3">{lang === 'ar' ? '📚 البرامج' : '📚 Programs'}</div>
            <h2 className="text-3xl md:text-4xl font-black text-brand-900 mb-3">{lang === 'ar' ? 'برامجنا التدريبية' : 'Our Training Programs'}</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {programs.slice(0, 6).map(p => (
              <div key={p.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 border-t-4 border-brand-500">
                <div className={`bg-gradient-to-br ${p.cat === 'technical' ? 'from-accent-500 to-accent-700' : p.cat === 'admin' ? 'from-brand-500 to-brand-700' : 'from-violet-500 to-purple-700'} h-32 flex items-center justify-center text-6xl relative overflow-hidden`}>
                  <div className="absolute inset-0 hero-pattern opacity-20"></div>
                  <span className="relative">{p.icon}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-black text-lg text-brand-900 mb-2 line-clamp-2">{lang === 'ar' ? p.title.ar : p.title.en}</h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{lang === 'ar' ? p.desc.ar : p.desc.en}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-4 border-b">
                    <span>⏱️ {p.hours} {lang === 'ar' ? 'ساعة' : 'hrs'}</span>
                    <span className="px-2 py-1 bg-brand-50 text-brand-500 rounded font-bold">{p.level}</span>
                  </div>
                  <Link to="/programs" className="block text-center py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 text-white font-black rounded-lg transition-all">
                    {lang === 'ar' ? 'سجل الآن' : 'Register'}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/programs" className="inline-flex items-center gap-2 px-8 py-3 bg-accent-500 hover:bg-accent-600 text-white font-black rounded-xl shadow-lg transition-all">
              {lang === 'ar' ? 'عرض جميع البرامج' : 'View All Programs'} ←
            </Link>
          </div>
        </div>
      </section>

      {/* ============ TRAINERS ============ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1 bg-accent-50 text-accent-600 rounded-full text-sm font-bold mb-3">{lang === 'ar' ? '👨‍🏫 المدربون' : '👨‍🏫 Trainers'}</div>
            <h2 className="text-3xl md:text-4xl font-black text-brand-900 mb-3">{lang === 'ar' ? 'نخبة من المدربين الخبراء' : 'Elite Expert Trainers'}</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-accent-500 to-brand-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {trainers.map(t => (
              <div key={t.id} className="group text-center bg-slate-50 rounded-2xl p-5 hover:shadow-2xl transition-all hover:-translate-y-2 border-b-4 border-transparent hover:border-accent-500">
                <div className="w-full aspect-square bg-gradient-to-br from-brand-100 to-brand-200 rounded-2xl flex items-center justify-center text-7xl text-brand-300 mb-4 border-b-8 border-brand-200 group-hover:border-brand-500 transition-all">
                  {t.img}
                </div>
                <h4 className="font-black text-slate-800 text-sm mb-1">{lang === 'ar' ? t.name.ar : t.name.en}</h4>
                <p className="text-xs text-accent-500 font-bold mb-3">{lang === 'ar' ? t.title.ar : t.title.en}</p>
                <div className="flex justify-around text-xs border-t pt-3">
                  <div>
                    <div className="font-black text-brand-500 text-lg">{t.exp}+</div>
                    <div className="text-slate-500">{lang === 'ar' ? 'سنة' : 'Years'}</div>
                  </div>
                  <div>
                    <div className="font-black text-brand-500 text-lg">{t.courses}</div>
                    <div className="text-slate-500">{lang === 'ar' ? 'دورة' : 'Courses'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STATS COUNTER ============ */}
      <section className="py-16 bg-gradient-to-br from-brand-700 to-brand-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8 text-center">
          {[
            { n: '120+', l: lang === 'ar' ? 'برنامج تدريبي' : 'Programs' },
            { n: '3500+', l: lang === 'ar' ? 'متدرب' : 'Trainees' },
            { n: '45+', l: lang === 'ar' ? 'مدرب' : 'Trainers' },
            { n: '15+', l: lang === 'ar' ? 'سنة خبرة' : 'Years' },
          ].map((s, i) => (
            <div key={i}>
              <div className="text-5xl md:text-6xl font-black text-accent-500 mb-2">{s.n}</div>
              <div className="text-sm font-bold text-brand-100">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ NEWS ============ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="inline-block px-4 py-1 bg-brand-50 text-brand-500 rounded-full text-sm font-bold mb-3">{lang === 'ar' ? '📰 الأخبار' : '📰 News'}</div>
              <h2 className="text-3xl md:text-4xl font-black text-brand-900 m-0">{lang === 'ar' ? 'آخر الأخبار والمستجدات' : 'Latest News & Updates'}</h2>
            </div>
            <Link to="/news" className="hidden md:block px-6 py-2.5 bg-brand-500 text-white font-black rounded-xl">{lang === 'ar' ? 'عرض الكل' : 'View All'} ←</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {news.slice(0, 3).map(n => (
              <div key={n.id} className="bg-white rounded-2xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="h-48 overflow-hidden relative">
                  <img src={n.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="news" />
                  <div className="absolute top-3 right-3 bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">{lang === 'ar' ? 'جديد' : 'NEW'}</div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-accent-500 font-bold mb-2">📅 {n.date}</div>
                  <h3 className="text-lg font-black text-slate-800 mb-2 line-clamp-2">{lang === 'ar' ? n.title.ar : n.title.en}</h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{lang === 'ar' ? n.excerpt.ar : n.excerpt.en}</p>
                  <Link to="/news" className="text-brand-500 font-black text-sm hover:text-accent-500">{lang === 'ar' ? 'اقرأ المزيد' : 'Read More'} ←</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PARTNERS ============ */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-brand-900 mb-2">{lang === 'ar' ? 'شركاء النجاح' : 'Success Partners'}</h2>
            <p className="text-slate-500">{lang === 'ar' ? 'نتعاون مع نخبة من المؤسسات' : 'We collaborate with elite institutions'}</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {partners.map((p, i) => (
              <div key={i} className="aspect-square bg-white rounded-2xl flex flex-col items-center justify-center p-3 hover:shadow-xl hover:-translate-y-1 transition-all border border-slate-100">
                <div className="text-4xl mb-1">{p.logo}</div>
                <div className="text-[10px] font-black text-slate-700 text-center">{p.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUICK CONTACT ============ */}
      <section className="py-20 bg-gradient-to-br from-brand-500 to-brand-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black mb-3">{lang === 'ar' ? 'تواصل معنا الآن' : 'Get In Touch'}</h2>
            <p className="text-brand-100">{lang === 'ar' ? 'نسعد بخدمتكم على مدار الساعة' : 'We are happy to serve you 24/7'}</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="glass p-5 rounded-2xl text-center">
              <div className="text-3xl mb-2">📍</div>
              <div className="font-black mb-1">{lang === 'ar' ? 'العنوان' : 'Address'}</div>
              <div className="text-sm text-brand-100">{lang === 'ar' ? 'عين زارة - السدرة - خلف ملكية المول' : 'Ain Zara - Sidra - Behind Mall'}</div>
            </div>
            <div className="glass p-5 rounded-2xl text-center">
              <div className="text-3xl mb-2">📞</div>
              <div className="font-black mb-1">{lang === 'ar' ? 'الهاتف' : 'Phone'}</div>
              <div className="text-sm text-brand-100" dir="ltr">+966 13 800 0000</div>
            </div>
            <div className="glass p-5 rounded-2xl text-center">
              <div className="text-3xl mb-2">✉️</div>
              <div className="font-black mb-1">{lang === 'ar' ? 'البريد' : 'Email'}</div>
              <div className="text-sm text-brand-100">training@naft.ly</div>
            </div>
          </div>
          <div className="text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-accent-500 hover:bg-accent-600 text-white font-black rounded-xl shadow-2xl shadow-accent-500/40 transition-all hover:scale-105">
              {lang === 'ar' ? 'نموذج التواصل الكامل' : 'Full Contact Form'} ←
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}