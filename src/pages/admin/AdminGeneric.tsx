import { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';

interface Item {
  id: number;
  name: string;
  date?: string;
  status?: string;
}

interface GenericProps {
  title: string;
  emoji: string;
  initialItems: Item[];
  columns: { key: keyof Item; label: string }[];
}

export default function AdminGeneric({ title, emoji, initialItems, columns }: GenericProps) {
  const [items, setItems] = useState(initialItems);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: Item = {
      id: Date.now(),
      name: form.name || '',
      date: form.date,
      status: form.status,
    };
    setItems([...items, newItem]);
    setForm({});
    setShowForm(false);
  };

  const remove = (id: number) => {
    if (confirm('حذف؟')) setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <AdminSidebar />
      <main className="flex-1">
        <AdminHeader title={title} subtitle={`${items.length} عنصر`} />
        <div className="p-6">
          <div className="bg-white rounded-2xl p-4 mb-6 flex justify-end border border-slate-100">
            <button onClick={() => setShowForm(true)} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg">➕ إضافة جديد</button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="text-right px-4 py-3 font-black text-slate-700">#</th>
                  {columns.map(c => <th key={c.key} className="text-right px-4 py-3 font-black text-slate-700">{c.label}</th>)}
                  <th className="text-right px-4 py-3 font-black text-slate-700">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => (
                  <tr key={item.id} className="border-b hover:bg-slate-50">
                    <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                    {columns.map(c => <td key={c.key} className="px-4 py-3 text-slate-700">{String(item[c.key] || '—')}</td>)}
                    <td className="px-4 py-3">
                      <button onClick={() => remove(item.id)} className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded">🗑️ حذف</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-black mb-4 text-brand-900">{emoji} إضافة جديد</h3>
            <form onSubmit={add} className="space-y-3">
              {columns.map(c => (
                <input key={c.key} type="text" required placeholder={c.label} value={form[c.key] || ''} onChange={e => setForm({...form, [c.key]: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              ))}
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