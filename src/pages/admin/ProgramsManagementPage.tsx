import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

interface Program {
  id: number;
  title_ar: string;
  title_en: string;
  description_ar: string;
  category: string;
  hours: number;
  level: string;
  icon: string;
  brochure_url: string;
  google_form_link: string;
  trainer: string;
  status: string;
}

const initialPrograms: Program[] = [
  { id: 1, title_ar: 'فنون الطهي الاحترافي', title_en: 'Professional Culinary Arts', description_ar: 'أساسيات الطبخ', category: 'technical', hours: 40, level: 'متقدم', icon: '👨‍🍳', brochure_url: '#', google_form_link: 'https://forms.google.com/...', trainer: 'د. خالد', status: 'active' },
  { id: 2, title_ar: 'سلامة الغذاء HACCP', title_en: 'Food Safety HACCP', description_ar: 'معايير الجودة', category: 'technical', hours: 24, level: 'متوسط', icon: '🛡️', brochure_url: '#', google_form_link: '', trainer: 'أ. سارة', status: 'active' },
  { id: 3, title_ar: 'تحليل البيانات Power BI', title_en: 'Power BI', description_ar: 'تحليل البيانات', category: 'tech', hours: 36, level: 'متقدم', icon: '📊', brochure_url: '#', google_form_link: 'https://forms.google.com/...', trainer: 'م. أحمد', status: 'active' },
];

export default function ProgramsManagementPage() {
  const { lang } = useLanguage();
  const [programs, setPrograms] = useState<Program[]>(initialPrograms);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);
  const [form, setForm] = useState({
    title_ar: '', title_en: '', description_ar: '', category: 'technical', hours: 24, level: 'متوسط', icon: '📚', brochure_url: '', google_form_link: '', trainer: '', status: 'active',
  });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setPrograms(programs.map(p => p.id === editing.id ? { ...p, ...form, hours: Number(form.hours) } as Program : p));
    } else {
      setPrograms([...programs, { id: Date.now(), ...form, hours: Number(form.hours) } as Program]);
    }
    setShowModal(false);
    setEditing(null);
  };

  const remove = (id: number) => {
    if (confirm(lang === 'ar' ? 'حذف هذه الدورة؟' : 'Delete this program?')) {
      setPrograms(programs.filter(p => p.id !== id));
    }
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة الدورات التدريبية' : 'Programs Management'} subtitle={`${programs.length} ${lang === 'ar' ? 'دورة' : 'programs'}`}>
      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <select className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">
          <option>{lang === 'ar' ? 'جميع الفئات' : 'All Categories'}</option>
          <option>{lang === 'ar' ? 'فني' : 'Technical'}</option>
          <option>{lang === 'ar' ? 'إداري' : 'Administrative'}</option>
          <option>{lang === 'ar' ? 'تقني' : 'Technology'}</option>
        </select>
        <button onClick={() => { setEditing(null); setShowModal(true); }} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">
          ➕ {lang === 'ar' ? 'دورة جديدة' : 'New Program'}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {programs.map(p => (
          <div key={p.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
            <div className={`bg-gradient-to-br ${p.category === 'technical' ? 'from-orange-500 to-red-500' : p.category === 'admin' ? 'from-blue-500 to-indigo-600' : 'from-violet-500 to-purple-600'} h-32 flex items-center justify-center text-6xl`}>
              {p.icon}
            </div>
            <div className="p-5">
              <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                p.category === 'technical' ? 'bg-orange-100 text-orange-700' :
                p.category === 'admin' ? 'bg-blue-100 text-blue-700' :
                'bg-violet-100 text-violet-700'
              }`}>
                {p.category === 'technical' ? (lang === 'ar' ? 'فني' : 'Technical') :
                 p.category === 'admin' ? (lang === 'ar' ? 'إداري' : 'Admin') :
                 (lang === 'ar' ? 'تقني' : 'Tech')}
              </span>
              <h3 className="font-black text-lg text-slate-800 mt-2 mb-1 line-clamp-1">{lang === 'ar' ? p.title_ar : p.title_en}</h3>
              <p className="text-xs text-slate-500 mb-3 line-clamp-2">{p.description_ar}</p>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-3 pb-3 border-b">
                <span>⏱️ {p.hours} {lang === 'ar' ? 'ساعة' : 'hrs'}</span>
                <span>👨‍🏫 {p.trainer}</span>
              </div>
              <div className="flex gap-2">
                {p.brochure_url && (
                  <a href={p.brochure_url} target="_blank" className="flex-1 text-center py-2 bg-orange-50 hover:bg-orange-100 text-orange-600 text-xs font-bold rounded-lg">📄 {lang === 'ar' ? 'بروشور' : 'PDF'}</a>
                )}
                {p.google_form_link && (
                  <a href={p.google_form_link} target="_blank" className="flex-1 text-center py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 text-xs font-bold rounded-lg">📝 {lang === 'ar' ? 'تسجيل' : 'Register'}</a>
                )}
                <button onClick={() => { setEditing(p); setForm({ ...p, hours: p.hours }); setShowModal(true); }} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg">✏️</button>
                <button onClick={() => remove(p.id)} className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-lg">🗑️</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white sticky top-0 z-10">
              <h3 className="text-xl font-black">{editing ? (lang === 'ar' ? '✏️ تعديل الدورة' : '✏️ Edit Program') : (lang === 'ar' ? '➕ دورة جديدة' : '➕ New Program')}</h3>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'العنوان بالعربية *' : 'Title (AR) *'}</label>
                  <input type="text" required value={form.title_ar} onChange={e => setForm({...form, title_ar: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'العنوان بالإنجليزية *' : 'Title (EN) *'}</label>
                  <input type="text" required value={form.title_en} onChange={e => setForm({...form, title_en: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الوصف *' : 'Description *'}</label>
                <textarea rows={2} required value={form.description_ar} onChange={e => setForm({...form, description_ar: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none"></textarea>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الفئة *' : 'Category *'}</label>
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg">
                    <option value="technical">{lang === 'ar' ? 'فني' : 'Technical'}</option>
                    <option value="admin">{lang === 'ar' ? 'إداري' : 'Administrative'}</option>
                    <option value="tech">{lang === 'ar' ? 'تقني' : 'Technology'}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'المدة (ساعات) *' : 'Hours *'}</label>
                  <input type="number" required value={form.hours} onChange={e => setForm({...form, hours: Number(e.target.value)})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'المستوى' : 'Level'}</label>
                  <select value={form.level} onChange={e => setForm({...form, level: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg">
                    <option>{lang === 'ar' ? 'مبتدئ' : 'Beginner'}</option>
                    <option>{lang === 'ar' ? 'متوسط' : 'Intermediate'}</option>
                    <option>{lang === 'ar' ? 'متقدم' : 'Advanced'}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'المدرب' : 'Trainer'}</label>
                <input type="text" value={form.trainer} onChange={e => setForm({...form, trainer: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">📄 {lang === 'ar' ? 'رابط بروشور الدورة' : 'Brochure URL'}</label>
                <input type="url" value={form.brochure_url} onChange={e => setForm({...form, brochure_url: e.target.value})} placeholder="https://..." dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">🔗 {lang === 'ar' ? 'رابط Google Form للتسجيل' : 'Google Form Registration Link'}</label>
                <input type="url" value={form.google_form_link} onChange={e => setForm({...form, google_form_link: e.target.value})} placeholder="https://forms.google.com/..." dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                <p className="text-xs text-slate-500 mt-1">{lang === 'ar' ? 'يمكنك إضافة رابط Google Form المخصص لهذه الدورة' : 'You can add a dedicated Google Form link for this course'}</p>
              </div>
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