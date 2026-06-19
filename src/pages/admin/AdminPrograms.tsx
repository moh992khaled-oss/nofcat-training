import { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';
import { programs as initialPrograms } from '../../data/siteData';
import type { Course } from '../../data/siteData';

export default function AdminPrograms() {
  const [list, setList] = useState<Course[]>(initialPrograms as Course[]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [form, setForm] = useState({
    titleAr: '', titleEn: '', descAr: '', descEn: '', cat: 'technical', hours: 24, level: 'متوسط', icon: '📚', googleFormLink: '',
  });

  const handleAdd = () => {
    setEditing(null);
    setForm({ titleAr: '', titleEn: '', descAr: '', descEn: '', cat: 'technical', hours: 24, level: 'متوسط', icon: '📚', googleFormLink: '' });
    setShowModal(true);
  };

  const handleEdit = (c: Course) => {
    setEditing(c);
    setForm({
      titleAr: c.title.ar, titleEn: c.title.en, descAr: c.desc.ar, descEn: c.desc.en,
      cat: c.cat, hours: c.hours, level: c.level, icon: c.icon, googleFormLink: c.registrationLink || '',
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setList(list.map(c => c.id === editing.id ? {
        ...c,
        title: { ar: form.titleAr, en: form.titleEn },
        desc: { ar: form.descAr, en: form.descEn },
        registrationLink: form.googleFormLink,
      } as Course : c));
    } else {
      const newCourse: Course = {
        id: list.length + 1,
        cat: form.cat as any,
        title: { ar: form.titleAr, en: form.titleEn },
        desc: { ar: form.descAr, en: form.descEn },
        icon: form.icon,
        hours: form.hours,
        level: form.level,
        registrationLink: form.googleFormLink,
      };
      setList([...list, newCourse]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذه الدورة؟')) {
      setList(list.filter(c => c.id !== id));
    }
  };

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <AdminSidebar />
      <main className="flex-1">
        <AdminHeader title="إدارة البرامج التدريبية" subtitle={`${list.length} دورة تدريبية`} />

        <div className="p-6">
          {/* Actions Bar */}
          <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
            <div className="flex items-center gap-2">
              <select className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500">
                <option>جميع الفئات</option>
                <option>التدريب الفني</option>
                <option>التدريب الإداري</option>
                <option>التدريب التقني</option>
              </select>
              <input type="text" placeholder="🔍 بحث..." className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <button onClick={handleAdd} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2">
              <span>➕</span> إضافة دورة
            </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-right px-4 py-3 font-black text-slate-700">#</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">الدورة</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">الفئة</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">الساعات</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">المستوى</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">رابط Google Form</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">إجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((c, i) => (
                    <tr key={c.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{c.icon}</span>
                          <span className="font-bold text-slate-800">{c.title.ar}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          c.cat === 'technical' ? 'bg-orange-100 text-orange-700' :
                          c.cat === 'admin' ? 'bg-blue-100 text-blue-700' :
                          'bg-violet-100 text-violet-700'
                        }`}>
                          {c.cat === 'technical' ? 'فني' : c.cat === 'admin' ? 'إداري' : 'تقني'}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-bold text-slate-700">{c.hours} ساعة</td>
                      <td className="px-4 py-3 text-slate-600">{c.level}</td>
                      <td className="px-4 py-3">
                        {c.registrationLink ? (
                          <a href={c.registrationLink} target="_blank" rel="noopener noreferrer" className="text-brand-500 hover:underline text-xs">🔗 فتح النموذج</a>
                        ) : (
                          <span className="text-xs text-slate-400">غير محدد</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button onClick={() => handleEdit(c)} className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-bold rounded-lg">✏️ تعديل</button>
                          <button onClick={() => handleDelete(c.id)} className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg">🗑️ حذف</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white sticky top-0">
              <h3 className="text-xl font-black">{editing ? '✏️ تعديل الدورة' : '➕ دورة جديدة'}</h3>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">العنوان بالعربية *</label>
                  <input type="text" required value={form.titleAr} onChange={e => setForm({...form, titleAr: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">العنوان بالإنجليزية *</label>
                  <input type="text" required value={form.titleEn} onChange={e => setForm({...form, titleEn: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">الوصف بالعربية *</label>
                <textarea required rows={2} value={form.descAr} onChange={e => setForm({...form, descAr: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none"></textarea>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">الفئة *</label>
                  <select value={form.cat} onChange={e => setForm({...form, cat: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none">
                    <option value="technical">فني</option>
                    <option value="admin">إداري</option>
                    <option value="tech">تقني</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">الساعات *</label>
                  <input type="number" required value={form.hours} onChange={e => setForm({...form, hours: Number(e.target.value)})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">المستوى *</label>
                  <select value={form.level} onChange={e => setForm({...form, level: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none">
                    <option>أساسي</option>
                    <option>متوسط</option>
                    <option>متقدم</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">🔗 رابط Google Form للتسجيل</label>
                <input type="url" value={form.googleFormLink} onChange={e => setForm({...form, googleFormLink: e.target.value})} placeholder="https://forms.google.com/..." className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" dir="ltr" />
                <p className="text-xs text-slate-500 mt-1">يمكنك إضافة رابط Google Form المخصص لهذه الدورة</p>
              </div>
              <div className="flex gap-2 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg">إلغاء</button>
                <button type="submit" className="flex-1 px-4 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-bold rounded-lg">{editing ? 'حفظ التعديلات' : 'إضافة الدورة'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}