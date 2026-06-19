import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function ContactSection() {
  const { t, lang } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-brand-500 to-brand-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern opacity-10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3">
            {t('contact.title')}
          </h2>
          <p className="text-cyan-100 text-lg max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="text-7xl font-black text-accent-400 mb-4">{t('contact.hours')}</div>
              <p className="text-cyan-100 leading-loose">
                {t('contact.description')}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              {[
                { icon: '📞', label: lang === 'ar' ? 'الهاتف' : 'Phone', value: '+966 13 800 0000', dir: 'ltr' as const },
                { icon: '📧', label: lang === 'ar' ? 'البريد' : 'Email', value: 'info@naft-co.com' },
                { icon: '📍', label: lang === 'ar' ? 'العنوان' : 'Address', value: lang === 'ar' ? 'الشرقية، السعودية' : 'Eastern, Saudi Arabia' },
              ].map((info, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-xs text-cyan-300">{info.label}</div>
                    <div className="font-bold" dir={info.dir}>{info.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-6 md:p-8 shadow-2xl">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  {lang === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent Successfully!'}
                </h3>
                <p className="text-slate-600">
                  {lang === 'ar' ? 'سنتواصل معك قريباً' : 'We will contact you soon'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-slate-900">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">{t('contact.form.name')} *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="contact-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">{t('contact.form.email')} *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="contact-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">{t('contact.form.phone')} *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="contact-input"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">{t('contact.form.message')} *</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="contact-input resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-brand-500 to-brand-700 hover:from-accent-500 hover:to-accent-600 text-white font-bold rounded-lg shadow-lg transition-all"
                >
                  {t('contact.form.send')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
