import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

interface GenericAdminPageProps {
  title: string;
  emoji: string;
  items: any[];
  columns: { key: string; label: string }[];
  formFields: { name: string; label: string; type: string; required?: boolean; options?: string[] }[];
}

export default function GenericAdminPage({ title, emoji, items: initialItems, columns, formFields }: GenericAdminPageProps) {
  const { lang } = useLanguage();
  const [items, setItems] = useState(initialItems);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setItems(items.map(i => i.id === editing.id ? { ...i, ...form } : i));
    } else {
      setItems([...items, { id: Date.now(), ...form }]);
    }
    setShowModal(false);
    setEditing(null);
    setForm({});
  };

  const remove = (id: number) => {
    if (confirm(lang === 'ar' ? 'حذف؟' : 'Delete?')) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  return (
    <AdminLayout title={title} subtitle={`${items.length} ${lang === 'ar' ? 'عنصر' : 'items'}`}>
      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <input type="text" placeholder={lang === 'ar' ? '🔍 بحث...' : '🔍 Search...'} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
        <button onClick={() => { setEditing(null); setShowModal(true); }} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">
          ➕ {lang === 'ar' ? 'إضافة' : 'Add New'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-right px-4 py-3 font-black">#</th>
                {columns.map(c => <th key={c.key} className="text-right px-4 py-3 font-black">{c.label}</th>)}
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} className="border-b hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                  {columns.map(c => <td key={c.key} className="px-4 py-3 text-slate-700">{String(item[c.key] || '—')}</td>)}
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => { setEditing(item); setForm(item); setShowModal(true); }} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded">✏️</button>
                      <button onClick={() => remove(item.id)} className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white">
              <h3 className="text-xl font-black">{emoji} {editing ? (lang === 'ar' ? 'تعديل' : 'Edit') : (lang === 'ar' ? 'إضافة' : 'Add')}</h3>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              {formFields.map(field => (
                <div key={field.name}>
                  <label className="block text-sm font-bold mb-1">{field.label} {field.required && '*'}</label>
                  {field.type === 'select' ? (
                    <select value={form[field.name] || ''} onChange={e => setForm({...form, [field.name]: e.target.value})} required={field.required} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none">
                      <option value="">--</option>
                      {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  ) : field.type === 'textarea' ? (
                    <textarea rows={3} required={field.required} value={form[field.name] || ''} onChange={e => setForm({...form, [field.name]: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none"></textarea>
                  ) : (
                    <input type={field.type} required={field.required} value={form[field.name] || ''} onChange={e => setForm({...form, [field.name]: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  )}
                </div>
              ))}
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