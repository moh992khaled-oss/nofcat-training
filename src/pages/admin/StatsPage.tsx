import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

const initialStats = [
  { id: 1, icon: '📚', number: '120', label_ar: 'برنامج تدريبي', label_en: 'Training Program', order: 1, active: true },
  { id: 2, icon: '👥', number: '3500', label_ar: 'متدرب', label_en: 'Trainee', order: 2, active: true },
  { id: 3, icon: '👨‍🏫', number: '45', label_ar: 'مدرب خبير', label_en: 'Expert Trainer', order: 3, active: true },
  { id: 4, icon: '🏆', number: '15', label_ar: 'سنة خبرة', label_en: 'Years Experience', order: 4, active: true },
];

export default function StatsPage() {
  const { lang } = useLanguage();
  const [stats, setStats] = useState(initialStats);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ icon: '📊', number: '', label_ar: '', label_en: '' });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setStats([...stats, { id: Date.now(), ...form, order: stats.length + 1, active: true }]);
    setShowModal(false);
    setForm({ icon: '📊', number: '', label_ar: '', label_en: '' });
  };

  const remove = (id: number) => {
    if (confirm(lang === 'ar' ? 'حذف؟' : 'Delete?')) {
      setStats(stats.filter(s => s.id !== id));
    }
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة الإحصائيات' : 'Statistics Management'} subtitle={`${stats.length} ${lang === 'ar' ? 'إحصائية' : 'stats'}`}>
      <div className="bg-gradient-to-br from-brand-500 to-brand-700 text-white rounded-2xl p-6 mb-6">
        <h3 className="font-black text-xl mb-2">📊 {lang === 'ar' ? 'الإحصائيات المعروضة في الصفحة الرئيسية' : 'Stats displayed on Home Page'}</h3>
        <p className="text-cyan-200 text-sm">{lang === 'ar' ? 'تظهر هذه الإحصائيات في القسم الرئيسي من الصفحة الرئيسية' : 'These stats appear in the main section of the homepage'}</p>
      </div>

      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <span className="text-sm text-slate-500">{lang === 'ar' ? 'اسحب لإعادة الترتيب' : 'Drag to reorder'}</span>
        <button onClick={() => setShowModal(true)} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">
          ➕ {lang === 'ar' ? 'إحصائية جديدة' : 'Add Stat'}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.id} className="bg-white rounded-2xl border border-slate-100 p-5 text-center hover:shadow-xl transition-all">
            <div className="text-5xl mb-2">{s.icon}</div>
            <div className="text-3xl font-black text-brand-900">{s.number}</div>
            <div className="text-sm text-slate-600 font-bold">{lang === 'ar' ? s.label_ar : s.label_en}</div>
            <div className="flex gap-1 justify-center mt-3">
              <button onClick={() => remove(s.id)} className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded">🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white">
              <h3 className="text-xl font-black">➕ {lang === 'ar' ? 'إحصائية جديدة' : 'New Stat'}</h3>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الأيقونة (Emoji)' : 'Icon (Emoji)'}</label>
                <input type="text" required value={form.icon} onChange={e => setForm({...form, icon: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg text-3xl text-center" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الرقم' : 'Number'}</label>
                <input type="text" required value={form.number} onChange={e => setForm({...form, number: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'العنوان بالعربية' : 'Label (AR)'}</label>
                <input type="text" required value={form.label_ar} onChange={e => setForm({...form, label_ar: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'العنوان بالإنجليزية' : 'Label (EN)'}</label>
                <input type="text" required value={form.label_en} onChange={e => setForm({...form, label_en: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div className="flex gap-2 pt-2">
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