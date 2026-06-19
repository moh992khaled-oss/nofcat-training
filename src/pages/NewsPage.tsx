import { useLanguage } from '../context/LanguageContext';
import PageHeader from '../components/PageHeader';

const newsItems = [
  {
    id: 1,
    title: { ar: 'إطلاق خطة تدريب شاملة لعام 2026', en: 'Launching Comprehensive 2026 Training Plan' },
    excerpt: {
      ar: 'إطلاق الخطة التدريبية الشاملة لعام 2026م، والتي تضم أكثر من 120 برنامجاً تدريبياً متخصصاً',
      en: 'Launching the comprehensive 2026 training plan with over 120 specialized programs'
    },
    date: '2026-02-15',
    category: { ar: 'إعلان رسمي', en: 'Official Announcement' },
    img: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600',
    featured: true
  },
  {
    id: 2,
    title: { ar: 'تخريج دفعة جديدة من برنامج سلامة الغذاء HACCP', en: 'New HACCP Food Safety Batch Graduation' },
    excerpt: {
      ar: 'احتفلت الشركة بتخريج 50 متدرباً من برنامج سلامة الغذاء HACCP المعتمد دولياً، ضمن جهودها لضمان أعلى معايير الجودة',
      en: 'The company celebrated the graduation of 50 trainees from the internationally certified HACCP program'
    },
    date: '2026-02-10',
    category: { ar: 'فعاليات', en: 'Events' },
    img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600'
  },
  {
    id: 3,
    title: { ar: 'شراكة استراتيجية مع SolidWorks في التدريب الهندسي', en: 'Strategic Partnership with SolidWorks' },
    excerpt: {
      ar: 'وقّعت الشركة شراكة استراتيجية مع شركة SolidWorks العالمية لتقديم برامج تدريبية متقدمة في التصميم الهندسي',
      en: 'The company signed a strategic partnership with SolidWorks for advanced engineering design training'
    },
    date: '2026-02-05',
    category: { ar: 'شراكات', en: 'Partnerships' },
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600'
  },
  {
    id: 4,
    title: { ar: 'انطلاق برنامج الموظف الرقمي - الدفعة العاشرة', en: 'Digital Employee Program - 10th Batch Launch' },
    excerpt: {
      ar: 'انطلقت فعاليات برنامج الموظف الرقمي المعتمد لدفعته العاشرة، بمشاركة موظفين من مختلف الإدارات لتطوير مهاراتهم التقنية',
      en: 'The certified Digital Employee program launched its 10th batch with employees from various departments'
    },
    date: '2026-01-28',
    category: { ar: 'برامج', en: 'Programs' },
    img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600'
  },
  {
    id: 5,
    title: { ar: 'حفل تخريج الدفعة الثانية عشرة من المتدربين', en: '12th Batch Graduation Ceremony' },
    excerpt: {
      ar: 'أقامت الشركة حفل تخريج الدفعة الثانية عشرة بمشاركة 120 متدرباً في مختلف التخصصات الفنية والإدارية',
      en: 'The company held its 12th batch graduation ceremony with 120 trainees in various specializations'
    },
    date: '2026-01-20',
    category: { ar: 'فعاليات', en: 'Events' },
    img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600'
  },
  {
    id: 6,
    title: { ar: 'إطلاق دورة متقدمة في الذكاء الاصطناعي', en: 'Advanced AI Course Launch' },
    excerpt: {
      ar: 'أطلقت الشركة دورة متقدمة في الذكاء الاصطناعي وتطبيقاته، موجهة للمهندسين والمحللين في القطاع النفطي',
      en: 'The company launched an advanced AI course targeting engineers and analysts in the oil sector'
    },
    date: '2026-01-15',
    category: { ar: 'برامج', en: 'Programs' },
    img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600'
  },
  {
    id: 7,
    title: { ar: 'ورشة عمل حول القيادة والإشراف الفعال', en: 'Leadership & Supervision Workshop' },
    excerpt: {
      ar: 'نظّمت الشركة ورشة عمل متخصصة حول مهارات القيادة والإشراف الفعال بمشاركة نخبة من المدربين المعتمدين',
      en: 'The company organized a specialized workshop on leadership and supervision with certified trainers'
    },
    date: '2026-01-10',
    category: { ar: 'ورش عمل', en: 'Workshops' },
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600'
  },
  {
    id: 8,
    title: { ar: 'تجديد اعتماد ISO 9001:2015 للجودة', en: 'ISO 9001:2015 Quality Re-accreditation' },
    excerpt: {
      ar: 'حصلت الشركة على تجديد اعتماد ISO 9001:2015 لنظام إدارة الجودة، تأكيداً لالتزامها بأعلى المعايير الدولية',
      en: 'The company renewed its ISO 9001:2015 certification, confirming its commitment to international standards'
    },
    date: '2025-12-28',
    category: { ar: 'شهادات', en: 'Certifications' },
    img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600'
  },
  {
    id: 9,
    title: { ar: 'مؤتمر تقنيات إدارة المطبخ الحديث', en: 'Modern Kitchen Management Conference' },
    excerpt: {
      ar: 'استضافت الشركة المؤتمر السنوي لتقنيات إدارة المطبخ الحديث بمشاركة خبراء عالميين في فنون الطهي',
      en: 'The company hosted the annual Modern Kitchen Management Conference with global culinary experts'
    },
    date: '2025-12-20',
    category: { ar: 'مؤتمرات', en: 'Conferences' },
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600'
  }
];

export default function NewsPage() {
  const { lang } = useLanguage();
  const featured = newsItems[0];
  const restNews = newsItems.slice(1);

  return (
    <div>
      <PageHeader
        title={lang === 'ar' ? 'الأخبار والفعاليات' : 'News & Events'}
        subtitle={lang === 'ar' ? 'آخر أخبار وفعاليات المركز التدريبي' : 'Latest news from our Training Center'}
        breadcrumb={[{ ar: 'الأخبار', en: 'News' }]}
      />

      {/* Featured News */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl grid md:grid-cols-2">
            <div className="h-64 md:h-auto overflow-hidden relative">
              <img src={featured.img} className="w-full h-full object-cover" alt={featured.title.ar} />
              <div className="absolute top-4 right-4 bg-accent-500 text-white text-xs font-black px-4 py-2 rounded-full">
                ⭐ {lang === 'ar' ? 'خبر مميز' : 'Featured'}
              </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-brand-50 text-brand-500 text-xs font-bold px-3 py-1 rounded-full">
                  {lang === 'ar' ? featured.category.ar : featured.category.en}
                </span>
                <span className="text-slate-500 text-xs">📅 {featured.date}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-brand-900 mb-4 leading-tight">
                {lang === 'ar' ? featured.title.ar : featured.title.en}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                {lang === 'ar' ? featured.excerpt.ar : featured.excerpt.en}
              </p>
              <button className="self-start px-6 py-3 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-xl hover:scale-105 transition-all">
                {lang === 'ar' ? 'اقرأ المزيد ←' : 'Read More →'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-brand-900 mb-2">
              {lang === 'ar' ? '📰 أحدث الأخبار' : '📰 Latest News'}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {restNews.map(item => (
              <article key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 border border-slate-100">
                <div className="h-48 overflow-hidden relative">
                  <img src={item.img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt={item.title.ar} />
                  <div className="absolute top-3 right-3 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {lang === 'ar' ? item.category.ar : item.category.en}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-accent-500 font-bold mb-3">
                    <span>📅</span>
                    {item.date}
                  </div>
                  <h3 className="text-lg font-black text-slate-800 mb-3 leading-snug line-clamp-2 hover:text-brand-500 transition-colors">
                    {lang === 'ar' ? item.title.ar : item.title.en}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                    {lang === 'ar' ? item.excerpt.ar : item.excerpt.en}
                  </p>
                  <button className="text-brand-500 font-black text-sm hover:text-accent-500 transition-colors">
                    {lang === 'ar' ? 'اقرأ المزيد ←' : 'Read More →'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-brand-900 mb-2">
              {lang === 'ar' ? '📂 تصفية حسب الفئة' : '📂 Filter by Category'}
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { ar: 'الكل', en: 'All', count: newsItems.length },
              { ar: 'إعلانات', en: 'Announcements', count: 1 },
              { ar: 'فعاليات', en: 'Events', count: 2 },
              { ar: 'برامج', en: 'Programs', count: 2 },
              { ar: 'شراكات', en: 'Partnerships', count: 1 },
              { ar: 'ورش عمل', en: 'Workshops', count: 1 },
              { ar: 'شهادات', en: 'Certifications', count: 1 },
              { ar: 'مؤتمرات', en: 'Conferences', count: 1 },
            ].map((cat, i) => (
              <button key={i} className="px-5 py-2.5 bg-white border border-slate-200 rounded-full font-bold text-sm hover:bg-brand-500 hover:text-white hover:border-brand-500 transition-all">
                {lang === 'ar' ? cat.ar : cat.en} <span className="opacity-60">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}