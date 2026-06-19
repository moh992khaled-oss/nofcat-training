import { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import PageHeader from '../components/PageHeader';
import { programs as courses, Course } from '../data/siteData';

export default function ProgramsPage() {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | 'technical' | 'admin' | 'tech'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const filteredCourses = useMemo(() => {
    return courses.filter(c => {
      const matchCategory = activeCategory === 'all' || c.cat === activeCategory;
      const matchSearch = !searchQuery || c.title.ar.includes(searchQuery) || c.desc.ar.includes(searchQuery);
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const categories = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'technical', ar: 'الفني', en: 'Technical' },
    { id: 'admin', ar: 'الإداري', en: 'Administrative' },
    { id: 'tech', ar: 'التقني', en: 'Technology' },
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setSelectedCourse(null);
      setFormData({ name: '', email: '', phone: '' });
    }, 2500);
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title={lang === 'ar' ? 'البرامج التدريبية' : 'Training Programs'}
        subtitle={lang === 'ar' ? 'اختر من بين مجموعة واسعة من الدورات المتخصصة' : 'Choose from a wide range of specialized courses'}
        breadcrumb={[{ ar: 'البرامج التدريبية', en: 'Programs' }]}
      />

      {/* Search & Filter */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mx-auto mb-8">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={lang === 'ar' ? '🔍 ابحث عن دورة...' : '🔍 Search for a course...'}
              className="w-full px-6 py-3.5 rounded-2xl border-2 border-slate-200 focus:border-brand-500 outline-none transition-all"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id as any)}
                className={`px-6 py-2.5 rounded-full font-black text-sm transition-all ${
                  activeCategory === c.id
                    ? 'bg-brand-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {lang === 'ar' ? c.ar : c.en}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-slate-500 text-lg">{lang === 'ar' ? 'لا توجد نتائج' : 'No results found'}</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map(c => (
                <div key={c.id} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transition-all hover:-translate-y-1 border-b-4 border-transparent hover:border-accent-500">
                  <div className="text-5xl mb-4">{c.icon}</div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-brand-50 text-brand-500 mb-3">
                    {c.cat === 'technical' ? (lang === 'ar' ? 'فني' : 'Technical') : c.cat === 'admin' ? (lang === 'ar' ? 'إداري' : 'Admin') : (lang === 'ar' ? 'تقني' : 'Tech')}
                  </span>
<h3 className="text-xl font-black text-brand-500 mb-2">{lang === 'ar' ? c.title.ar : c.title.en}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{lang === 'ar' ? c.desc.ar : c.desc.en}</p>
                <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
                  <span>⏱️ {c.hours} {lang === 'ar' ? 'ساعة' : 'hrs'}</span>
                  <span>📊 {c.level}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCourse(c as Course)}
                    className="flex-1 bg-brand-500 text-white py-2.5 rounded-lg text-sm font-black hover:bg-brand-600 transition-all"
                  >
                    {lang === 'ar' ? 'سجل الآن' : 'Register'}
                  </button>
                  <a
                    href="#"
                    className="px-4 bg-accent-50 text-accent-500 py-2.5 rounded-lg text-sm font-black hover:bg-accent-500 hover:text-white transition-all"
                    title={lang === 'ar' ? 'تحميل البروشور' : 'Download Brochure'}
                  >
                    ↓ PDF
                  </a>
                </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Registration Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setSelectedCourse(null)}>
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white relative">
              <button onClick={() => setSelectedCourse(null)} className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center">✕</button>
              <div className="text-4xl mb-2">{selectedCourse.icon}</div>
              <h3 className="text-xl font-black">{lang === 'ar' ? selectedCourse.title.ar : selectedCourse.title.en}</h3>
            </div>
            {formSubmitted ? (
              <div className="p-10 text-center">
                <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4 text-3xl">✓</div>
                <h4 className="text-xl font-black text-slate-900 mb-2">{lang === 'ar' ? 'تم التسجيل بنجاح!' : 'Success!'}</h4>
                <p className="text-slate-600">{lang === 'ar' ? 'سنتواصل معك قريباً' : 'We will contact you soon'}</p>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="p-6 space-y-4">
                <input required type="text" placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Full Name'} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border-2 border-slate-200 focus:border-brand-500 outline-none" />
                <input required type="email" placeholder={lang === 'ar' ? 'البريد الإلكتروني' : 'Email'} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border-2 border-slate-200 focus:border-brand-500 outline-none" />
                <input required type="tel" placeholder={lang === 'ar' ? 'رقم الهاتف' : 'Phone'} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border-2 border-slate-200 focus:border-brand-500 outline-none" />
                <button type="submit" className="w-full bg-gradient-to-r from-brand-500 to-brand-700 text-white py-3 rounded-lg font-black">
                  {lang === 'ar' ? 'تأكيد التسجيل' : 'Confirm'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
