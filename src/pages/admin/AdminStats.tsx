import { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';

export default function AdminStats() {
  const [list, setList] = useState([
    { id: 1, icon: '📚', number: '120', label: 'برنامج تدريبي' },
    { id: 2, icon: '👥', number: '3500', label: 'متدرب' },
    { id: 3, icon: '👨‍🏫', number: '45', label: 'مدرب خبير' },
    { id: 4, icon: '🏆', number: '15', label: 'سنة خبرة' },
    { id: 5, icon: '🎓', number: '2800', label: 'شهادة معتمدة' },
    { id: 6, icon: '🤝', number: '32', label: 'شراكة استراتيجية' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ icon: '📚', number: '', label: '' });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setList([...list, { id: Date.now(), ...form }]);
    setForm({ icon: '📚', number: '', label: '' });
    setShowForm(false);
  };

  const remove = (id: number) => {
    if (confirm('حذف؟')) setList(list.filter(i => i.id !== id));
  };

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <AdminSidebar />
      <main className="flex-1">
        <AdminHeader title="إدارة الإحصائيات" subtitle={`${list.length} إحصائية`} />
        <div className="p-6">
          <div className="bg-white rounded-2xl p-4 mb-6 flex justify-end border border-slate-100">
            <button onClick={() => setShowForm(true)} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg">➕ إضافة إحصائية</button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {list.map(s => (
              <div key={s.id} className="bg-white rounded-2xl p-5 border border-slate-100 text-center">
                <div className="text-5xl mb-2">{s.icon}</div>
                <div className="text-3xl font-black text-brand-900">{s.number}</div>
                <div className="text-sm text-slate-500 mb-3">{s.label}</div>
                <button onClick={() => remove(s.id)} className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded">🗑️ حذف</button>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-black mb-4 text-brand-900">➕ إحصائية جديدة</h3>
            <form onSubmit={save} className="space-y-3">
              <input type="text" required placeholder="الأيقونة (Emoji)" value={form.icon} onChange={e => setForm({...form, icon: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg" />
              <input type="text" required placeholder="الرقم" value={form.number} onChange={e => setForm({...form, number: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg" />
              <input type="text" required placeholder="العنوان" value={form.label} onChange={e => setForm({...form, label: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg" />
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2 bg-slate-100 rounded-lg font-bold">إلغاء</button>
                <button type="submit" className="flex-1 py-2 bg-brand-500 text-white rounded-lg font-bold">إضافة</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}