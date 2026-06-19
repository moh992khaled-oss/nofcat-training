import { useLanguage } from '../context/LanguageContext';

export default function TrainingSection() {
  const { t, lang } = useLanguage();

  const services = [
    { titleKey: 'training.service1.title', descKey: 'training.service1.desc', icon: '🎓' },
    { titleKey: 'training.service2.title', descKey: 'training.service2.desc', icon: '📊' },
    { titleKey: 'training.service3.title', descKey: 'training.service3.desc', icon: '🏆' },
  ];

  const courses = [
    { key: 'course.it', icon: '💻' },
    { key: 'course.engineering', icon: '⚙️' },
    { key: 'course.hr', icon: '👥' },
    { key: 'course.accounting', icon: '📒' },
    { key: 'course.business', icon: '💼' },
    { key: 'course.leadership', icon: '🎯' },
    { key: 'course.medical', icon: '⚕️' },
    { key: 'course.law', icon: '⚖️' },
    { key: 'course.culinary', icon: '👨‍🍳' },
    { key: 'course.food', icon: '🍽️' },
  ];

  return (
    <section id="training" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Services cards */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-accent-50 text-accent-600 rounded-full text-sm font-semibold mb-4">
            {lang === 'ar' ? 'ماذا نقدم' : 'What We Offer'}
          </div>
          <h2 className="section-title section-title-center">
            {t('training.tagline')}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {services.map((service, i) => (
            <div key={i} className="service-card">
              <div className="icon-wrapper">
                <span>{service.icon}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">
                {t(service.titleKey)}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {t(service.descKey)}
              </p>
            </div>
          ))}
        </div>

        {/* Course Categories */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
            <div className="inline-block px-4 py-1.5 bg-brand-50 text-brand-500 rounded-full text-sm font-semibold mb-4">
              {t('training.tagline')}
            </div>
            <h2 className="section-title">
              {t('training.title')}
            </h2>
            <p className="text-slate-600 leading-loose mb-8">
              {t('training.description')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {courses.map((course, i) => (
                <div key={i} className="course-grid-item">
                  <div className="course-icon">
                    {course.icon}
                  </div>
                  <span className="font-bold text-slate-700">{t(course.key)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative order-first lg:order-last">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent-500/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-brand-500/20 rounded-full blur-2xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800"
                alt="Training"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
