import { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';
import { partners as initial } from '../../data/siteData';

export default function AdminPartners() {
  const [list, setList] = useState(initial);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [logo, setLogo] = useState('🏢');

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) setList([...list, { name, logo }]);
    setName('');
    setLogo('🏢');
    setShowForm(false);
  };

  const remove = (idx: number) => {
    if (confirm('حذف هذا الشريك؟')) setList(list.filter((_, i) => i !== idx));
  };

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <AdminSidebar />
      <main className="flex-1">
        <AdminHeader title="إدارة شركاء النجاح" subtitle={`${list.length} شريك`} />
        <div className="p-6">
          <div className="bg-white rounded-2xl p-4 mb-6 flex justify-end border border-slate-100">
            <button onClick={() => setShowForm(true)} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">➕ إضافة شريك</button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {list.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 text-center hover:shadow-lg transition-all">
                <div className="text-5xl mb-3">{p.logo}</div>
                <div className="font-bold text-slate-800 mb-3">{p.name}</div>
                <div className="flex gap-2 justify-center">
                  <button className="px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-bold rounded">✏️ تعديل</button>
                  <button onClick={() => remove(i)} className="px-3 py-1.5 bg-red-50 text-red-600 text-xs font-bold rounded">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-black mb-4 text-brand-900">➕ إضافة شريك جديد</h3>
            <form onSubmit={add} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">اسم الشريك</label>
                <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">الشعار (Emoji)</label>
                <input type="text" value={logo} onChange={e => setLogo(e.target.value)} placeholder="🏢" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none text-2xl text-center" />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 px-4 py-2 bg-slate-100 rounded-lg font-bold">إلغاء</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-brand-500 text-white rounded-lg font-bold">إضافة</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}