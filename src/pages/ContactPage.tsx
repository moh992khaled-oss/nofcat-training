import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import PageHeader from '../components/PageHeader';

export default function ContactPage() {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div>
      <PageHeader
        title={lang === 'ar' ? 'اتصل بنا' : 'Contact Us'}
        subtitle={lang === 'ar' ? 'نحن هنا لخدمتك على مدار الساعة' : 'We are here to serve you 24/7'}
        breadcrumb={[{ ar: 'اتصل بنا', en: 'Contact' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="azaad-title text-4xl">{lang === 'ar' ? 'معلومات التواصل' : 'Contact Info'}</h2>
            <div className="space-y-6 mb-8">
              {[
                { icon: '📞', t: lang === 'ar' ? 'الهاتف' : 'Phone', v: '+966 13 800 0000', d: 'ltr' as const },
                { icon: '💬', t: lang === 'ar' ? 'واتساب' : 'WhatsApp', v: '+966 50 000 0000', d: 'ltr' as const },
                { icon: '✉️', t: lang === 'ar' ? 'البريد' : 'Email', v: 'training@naft.ly' },
                { icon: '📍', t: lang === 'ar' ? 'العنوان' : 'Address', v: lang === 'ar' ? 'منطقة الحقول، الموانئ النفطية' : 'Oil Ports Fields Area' },
              ].map((info, i) => (
                <div key={i} className="flex items-start gap-4 bg-slate-50 p-4 rounded-2xl border-r-4 border-brand-500">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-2xl flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold">{info.t}</div>
                    <div className="font-black text-slate-800" dir={info.d}>{info.v}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="aspect-video bg-slate-200 rounded-2xl overflow-hidden shadow-md flex items-center justify-center text-slate-400 font-black">
              [ {lang === 'ar' ? 'خريطة الموقع التفاعلية' : 'Interactive Map'} ]
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-xl">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4 text-3xl">✓</div>
                <h3 className="text-2xl font-black text-brand-500 mb-2">
                  {lang === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent Successfully!'}
                </h3>
                <p className="text-slate-500">{lang === 'ar' ? 'سنتواصل معك قريباً' : 'We will contact you soon'}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-black text-brand-500 mb-4">
                  {lang === 'ar' ? 'أرسل لنا رسالة' : 'Send a Message'}
                </h3>
                <input required type="text" placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Full Name'} value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-100 px-4 py-3 rounded-xl outline-none focus:border-brand-500" />
                <input required type="email" placeholder={lang === 'ar' ? 'البريد الإلكتروني' : 'Email'} value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-100 px-4 py-3 rounded-xl outline-none focus:border-brand-500" />
                <input required type="tel" placeholder={lang === 'ar' ? 'رقم الهاتف' : 'Phone'} value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-100 px-4 py-3 rounded-xl outline-none focus:border-brand-500" />
                <textarea required rows={5} placeholder={lang === 'ar' ? 'رسالتك' : 'Your Message'} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-100 px-4 py-3 rounded-xl outline-none focus:border-brand-500 resize-none" />
                <button type="submit" className="w-full bg-gradient-to-r from-brand-500 to-brand-700 text-white py-3.5 rounded-xl font-black shadow-lg hover:shadow-xl transition-all">
                  {lang === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
