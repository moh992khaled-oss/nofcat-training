import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

const initialPartners = [
  { id: 1, name: 'أرامكو', name_en: 'Saudi Aramco', logo: '🛢️', website: 'https://aramco.com', active: true },
  { id: 2, name: 'جامعة الملك فهد', name_en: 'KFUPM', logo: '🎓', website: 'https://kfupm.edu.sa', active: true },
  { id: 3, name: 'معهد الإدارة', name_en: 'IPA', logo: '🏛️', website: 'https://ipa.edu.sa', active: true },
  { id: 4, name: 'منشآت', name_en: 'Monshaat', logo: '🏢', website: 'https://monshaat.gov.sa', active: true },
  { id: 5, name: 'هدف', name_en: 'HRDF', logo: '💼', website: 'https://hrdf.org.sa', active: false },
];

export default function PartnersPage() {
  const lang = useLanguage().lang;
  const [partners, setPartners] = useState(initialPartners);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', name_en: '', logo: '🤝', website: '', active: true });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setPartners([...partners, { id: Date.now(), ...form }]);
    setShowModal(false);
    setForm({ name: '', name_en: '', logo: '🤝', website: '', active: true });
  };

  const remove = (id: number) => {
    if (confirm(lang === 'ar' ? 'حذف؟' : 'Delete?')) {
      setPartners(partners.filter(p => p.id !== id));
    }
  };

  return (
    <AdminLayout
      title={lang === 'ar' ? 'إدارة الشركاء' : 'Partners Management'}
      subtitle={partners.length + ' ' + (lang === 'ar' ? 'شريك' : 'partners')}
    >
      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <span className="text-sm text-slate-500">
          {lang === 'ar' ? 'الإجمالي:' : 'Total:'} <strong className="text-brand-500">{partners.length}</strong>
        </span>
        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md"
        >
          + {lang === 'ar' ? 'شريك جديد' : 'Add Partner'}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {partners.map(p => (
          <div key={p.id} className="bg-white rounded-2xl border-2 border-slate-100 p-4 text-center hover:shadow-xl transition-all">
            <div className="text-5xl mb-3">{p.logo}</div>
            <div className="font-bold text-slate-800 text-sm">{lang === 'ar' ? p.name : p.name_en}</div>
            <div className="text-xs text-slate-500 mb-3 truncate">{p.website}</div>
            <div className="flex gap-1 justify-center">
              <button onClick={() => { setForm(p); setShowModal(true); }} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded">✏️</button>
              <button onClick={() => remove(p.id)} className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded">🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white">
              <h3 className="text-xl font-black">🤝 {lang === 'ar' ? 'شريك جديد' : 'New Partner'}</h3>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <input type="text" required placeholder={lang === 'ar' ? 'الاسم بالعربية' : 'Name (AR)'} value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              <input type="text" required placeholder={lang === 'ar' ? 'الاسم بالإنجليزية' : 'Name (EN)'} value={form.name_en} onChange={e => setForm({...form, name_en: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              <input type="text" placeholder="🤝" value={form.logo} onChange={e => setForm({...form, logo: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none text-3xl text-center" />
              <input type="url" placeholder="https://..." value={form.website} onChange={e => setForm({...form, website: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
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