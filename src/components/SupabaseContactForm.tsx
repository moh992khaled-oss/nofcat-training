import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { messagesApi } from '../services/api';
import { isSupabaseConfigured } from '../lib/supabase';

export default function SupabaseContactForm() {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await messagesApi.send(form);
      setSuccess(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      setError(err.message || (lang === 'ar' ? 'حدث خطأ في الإرسال' : 'Error sending message'));
    } finally {
      setLoading(false);
    }
  };

  const configured = isSupabaseConfigured();

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!configured && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700">
          <strong>⚠️ {lang === 'ar' ? 'وضع التجربة:' : 'Demo Mode:'}</strong>{' '}
          {lang === 'ar'
            ? 'Supabase غير مهيأ. سيتم حفظ الرسائل في وحدة التحكم.'
            : 'Supabase not configured. Messages will be logged to console.'}
        </div>
      )}

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-700 flex items-center gap-2">
          <span className="text-2xl">✅</span>
          <div>
            <div className="font-bold">{lang === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent Successfully!'}</div>
            <div className="text-sm">{lang === 'ar' ? 'سنتواصل معك في أقرب وقت' : 'We will contact you soon'}</div>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1.5">
            {lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg focus:border-brand-500 focus:ring-4 focus:ring-brand-100 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1.5">
            {lang === 'ar' ? 'البريد الإلكتروني *' : 'Email *'}
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            dir="ltr"
            className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg focus:border-brand-500 focus:ring-4 focus:ring-brand-100 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1.5">
            {lang === 'ar' ? 'رقم الهاتف' : 'Phone'}
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            dir="ltr"
            className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg focus:border-brand-500 focus:ring-4 focus:ring-brand-100 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1.5">
            {lang === 'ar' ? 'الموضوع *' : 'Subject *'}
          </label>
          <input
            type="text"
            required
            value={form.subject}
            onChange={e => setForm({ ...form, subject: e.target.value })}
            className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg focus:border-brand-500 focus:ring-4 focus:ring-brand-100 outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1.5">
          {lang === 'ar' ? 'الرسالة *' : 'Message *'}
        </label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg focus:border-brand-500 focus:ring-4 focus:ring-brand-100 outline-none transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 text-white font-black rounded-xl shadow-lg shadow-brand-200 hover:shadow-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            {lang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
          </>
        ) : (
          <>
            <span>✉️</span>
            {lang === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
          </>
        )}
      </button>
    </form>
  );
}