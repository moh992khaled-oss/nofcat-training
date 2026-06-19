import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

const initialTrainers = [
  { id: 1, name_ar: 'د. خالد العتيبي', name_en: 'Dr. Khalid', title_ar: 'خبير قيادة', title_en: 'Leadership Expert', email: 'khalid@naft.ly', phone: '+966501111111', bio_ar: 'خبير في القيادة مع 15 سنة خبرة', experience: 15, rating: 4.9, active: true },
  { id: 2, name_ar: 'أ. سارة الحربي', name_en: 'Sarah Al-Harbi', title_ar: 'مدربة طهي', title_en: 'Culinary Trainer', email: 'sarah@naft.ly', phone: '+966502222222', bio_ar: 'مدربة محترفة في فنون الطهي', experience: 12, rating: 4.8, active: true },
  { id: 3, name_ar: 'م. أحمد السعيدي', name_en: 'Eng. Ahmed', title_ar: 'محلل بيانات', title_en: 'Data Analyst', email: 'ahmed@naft.ly', phone: '+966503333333', bio_ar: 'متخصص في تحليل البيانات والذكاء الاصطناعي', experience: 14, rating: 4.9, active: true },
];

export default function TrainersPage() {
  const { lang } = useLanguage();
  const [trainers, setTrainers] = useState(initialTrainers);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name_ar: '', name_en: '', title_ar: '', title_en: '',
    email: '', phone: '', bio_ar: '', experience: 5, rating: 5.0, active: true,
  });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setTrainers([...trainers, { id: Date.now(), ...form, experience: Number(form.experience), rating: Number(form.rating) }]);
    setShowModal(false);
  };

  const remove = (id: number) => {
    if (confirm(lang === 'ar' ? 'حذف؟' : 'Delete?')) {
      setTrainers(trainers.filter(t => t.id !== id));
    }
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة المدربين' : 'Trainers Management'} subtitle={`${trainers.length} ${lang === 'ar' ? 'مدرب' : 'trainers'}`}>
      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <input type="text" placeholder={lang === 'ar' ? '🔍 بحث...' : '🔍 Search...'} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
        <button onClick={() => setShowModal(true)} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">
          ➕ {lang === 'ar' ? 'مدرب جديد' : 'Add Trainer'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainers.map(t => (
          <div key={t.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className="bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-white text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-4xl mb-3">👨‍🏫</div>
              <h3 className="font-black text-lg">{lang === 'ar' ? t.name_ar : t.name_en}</h3>
              <p className="text-sm text-cyan-200">{lang === 'ar' ? t.title_ar : t.title_en}</p>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                <span>📧 {t.email}</span>
                <span>⭐ {t.rating}</span>
              </div>
              <p className="text-sm text-slate-600 mb-4 line-clamp-2">{t.bio_ar}</p>
              <div className="flex gap-2">
                <button onClick={() => { setForm(t as any); setShowModal(true); }} className="flex-1 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg">✏️ {lang === 'ar' ? 'تعديل' : 'Edit'}</button>
                <button onClick={() => remove(t.id)} className="px-3 py-2 bg-red-50 text-red-600 text-xs font-bold rounded-lg">🗑️</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white sticky top-0">
              <h3 className="text-xl font-black">👨‍🏫 {lang === 'ar' ? 'مدرب جديد' : 'New Trainer'}</h3>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" required placeholder={lang === 'ar' ? 'الاسم بالعربية *' : 'Name (AR) *'} value={form.name_ar} onChange={e => setForm({...form, name_ar: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                <input type="text" required placeholder={lang === 'ar' ? 'الاسم بالإنجليزية *' : 'Name (EN) *'} value={form.name_en} onChange={e => setForm({...form, name_en: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                <input type="text" required placeholder={lang === 'ar' ? 'المسمى بالعربية' : 'Title (AR)'} value={form.title_ar} onChange={e => setForm({...form, title_ar: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                <input type="text" required placeholder={lang === 'ar' ? 'المسمى بالإنجليزية' : 'Title (EN)'} value={form.title_en} onChange={e => setForm({...form, title_en: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                <input type="tel" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                <input type="number" placeholder={lang === 'ar' ? 'سنوات الخبرة' : 'Years'} value={form.experience} onChange={e => setForm({...form, experience: Number(e.target.value)})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                <input type="number" step="0.1" max="5" placeholder="Rating" value={form.rating} onChange={e => setForm({...form, rating: Number(e.target.value)})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <textarea rows={3} placeholder={lang === 'ar' ? 'السيرة الذاتية' : 'Bio'} value={form.bio_ar} onChange={e => setForm({...form, bio_ar: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none"></textarea>
              <div className="flex gap-2 pt-4 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-slate-100 font-bold rounded-lg">{lang === 'ar' ? 'إلغاء' : 'Cancel'}</button>
                <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-bold rounded-lg">{lang === 'ar' ? 'حفظ' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}