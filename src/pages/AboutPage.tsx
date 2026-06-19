import { useLanguage } from '../context/LanguageContext';
import PageHeader from '../components/PageHeader';

export default function AboutPage() {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title={lang === 'ar' ? 'من نحن' : 'About Us'}
        subtitle={lang === 'ar' ? 'تعرف على مركز التدريب والتأهيل المهني' : 'Learn about our Professional Training Center'}
        breadcrumb={[{ ar: 'من نحن', en: 'About Us' }]}
      />

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="azaad-title text-4xl">{lang === 'ar' ? 'نبذة عن الشركة' : 'About Company'}</h2>
            <p className="text-slate-600 leading-loose text-lg mb-6">
              {lang === 'ar'
                ? 'مركز تدريب رائد ومعتمد دولياً. نحن نؤمن بأن الاستثمار في الإنسان هو أعظم استثمار، ولذلك نحرص على تطوير الكفاءات من خلال برامج تدريبية احترافية بمعايير عالمية.'
                : 'A leading internationally certified training center. We believe that investing in people is the greatest investment, which is why we are committed to developing capabilities through professional training programs with international standards.'}
            </p>
            <p className="text-slate-600 leading-loose">
              {lang === 'ar'
                ? 'نسعى لتقديم برامج عالمية تحاكي احتياجات سوق العمل النفطي والخدمي، ونعمل مع نخبة من الخبراء محلياً ودولياً.'
                : 'We provide world-class programs mirroring the needs of the oil and service industry, working with elite experts locally and internationally.'}
            </p>
          </div>
          <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800" className="w-full h-full object-cover" alt="About" />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-brand-500 to-brand-700 p-10 rounded-3xl text-white shadow-xl">
            <div className="text-5xl mb-4">👁️</div>
            <h3 className="text-2xl font-black mb-4">{lang === 'ar' ? 'رؤيتنا' : 'Our Vision'}</h3>
            <p className="text-brand-100 leading-loose">
              {lang === 'ar'
                ? 'أن نكون المركز الرائد في تأهيل الكوادر البشرية على مستوى قطاع النفط في المنطقة.'
                : 'To be the leading center for human capital qualification in the oil sector regionally.'}
            </p>
          </div>
          <div className="bg-gradient-to-br from-accent-500 to-accent-600 p-10 rounded-3xl text-white shadow-xl">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-black mb-4">{lang === 'ar' ? 'رسالتنا' : 'Our Mission'}</h3>
            <p className="text-accent-100 leading-loose">
              {lang === 'ar'
                ? 'تقديم برامج تدريبية احترافية ترفع من كفاءة الموظفين وتدعم أهداف الشركة الاستراتيجية.'
                : 'Delivering professional training programs that enhance staff efficiency and support the company strategic goals.'}
            </p>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="azaad-title text-4xl">{lang === 'ar' ? 'أهدافنا' : 'Our Goals'}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { i: '🎓', t: lang === 'ar' ? 'تطوير المهارات' : 'Develop Skills', d: lang === 'ar' ? 'رفع مستوى المهارات الفنية والإدارية' : 'Enhance technical & admin skills' },
              { i: '🏆', t: lang === 'ar' ? 'الاعتماد الدولي' : 'International Accreditation', d: lang === 'ar' ? 'الحصول على شهادات معتمدة دولياً' : 'Obtain international accreditations' },
              { i: '🚀', t: lang === 'ar' ? 'الابتكار' : 'Innovation', d: lang === 'ar' ? 'تبني أحدث أساليب التدريب' : 'Adopt latest training methods' },
              { i: '👥', t: lang === 'ar' ? 'بناء الفرق' : 'Team Building', d: lang === 'ar' ? 'تعزيز روح الفريق والتعاون' : 'Enhance team spirit and collaboration' },
              { i: '📈', t: lang === 'ar' ? 'تحسين الأداء' : 'Performance Boost', d: lang === 'ar' ? 'رفع كفاءة الأداء المؤسسي' : 'Improve institutional performance' },
              { i: '🌟', t: lang === 'ar' ? 'التميز' : 'Excellence', d: lang === 'ar' ? 'التحول لمركز تميز تدريبي' : 'Become a center of training excellence' },
            ].map((g, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-2xl border-r-4 border-brand-500 hover:shadow-xl transition-all">
                <div className="text-4xl mb-3">{g.i}</div>
                <h3 className="font-black text-lg text-brand-500 mb-2">{g.t}</h3>
                <p className="text-sm text-slate-500">{g.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Org Structure */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="azaad-title-center azaad-title text-4xl mb-12">{lang === 'ar' ? 'الهيكل التنظيمي' : 'Org Structure'}</h2>
          <div className="flex flex-col items-center max-w-2xl mx-auto">
            <div className="bg-brand-500 text-white p-6 rounded-2xl text-center font-black shadow-xl w-72">
              <div className="text-3xl mb-2">👤</div>
              {lang === 'ar' ? 'منسق التدريب العام' : 'Training Coordinator'}
            </div>
            <div className="w-1 h-8 bg-slate-300"></div>
            <div className="w-full flex justify-center gap-2">
              <div className="flex-1 h-1 bg-slate-300"></div>
            </div>
            <div className="w-full grid grid-cols-3 gap-2">
              <div className="h-8 w-1 bg-slate-300 mx-auto"></div>
              <div className="h-8 w-1 bg-slate-300 mx-auto"></div>
              <div className="h-8 w-1 bg-slate-300 mx-auto"></div>
            </div>
            <div className="w-full grid grid-cols-3 gap-4">
              {[
                { ar: 'قسم التدريب الفني', en: 'Technical Training' },
                { ar: 'قسم التدريب الإداري', en: 'Admin Training' },
                { ar: 'قسم التدريب التقني', en: 'Tech Training' },
              ].map((d, i) => (
                <div key={i} className="bg-white border-2 border-accent-500 p-4 rounded-2xl text-center font-bold text-sm shadow-md">
                  {lang === 'ar' ? d.ar : d.en}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
