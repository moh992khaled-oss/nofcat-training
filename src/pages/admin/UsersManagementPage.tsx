import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'moderator' | 'user';
  status: 'active' | 'inactive';
  lastLogin: string;
}

const sampleUsers: User[] = [
  { id: 1, name: 'محمد أحمد', email: 'admin@naft-co.com', role: 'admin', status: 'active', lastLogin: '2026-02-15 10:30' },
  { id: 2, name: 'فاطمة علي', email: 'editor@naft-co.com', role: 'editor', status: 'active', lastLogin: '2026-02-14 14:20' },
  { id: 3, name: 'خالد العتيبي', email: 'moderator@naft-co.com', role: 'moderator', status: 'active', lastLogin: '2026-02-13 09:15' },
  { id: 4, name: 'سارة الحربي', email: 'user@naft-co.com', role: 'user', status: 'inactive', lastLogin: '2026-01-20 16:45' },
];

const roleColors = {
  admin: 'bg-red-100 text-red-700',
  editor: 'bg-blue-100 text-blue-700',
  moderator: 'bg-amber-100 text-amber-700',
  user: 'bg-slate-100 text-slate-700',
};

const roleIcons = {
  admin: '👑',
  editor: '✏️',
  moderator: '🛡️',
  user: '👤',
};

export default function UsersManagementPage() {
  const { lang } = useLanguage();
  const [users, setUsers] = useState<User[]>(sampleUsers);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'user' as User['role'], status: 'active' as User['status'] });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setUsers([...users, { id: Date.now(), ...form, lastLogin: '-' }]);
    setShowModal(false);
    setForm({ name: '', email: '', role: 'user', status: 'active' });
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة المستخدمين' : 'Users Management'} subtitle={`${users.length} ${lang === 'ar' ? 'مستخدم' : 'users'}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { role: 'admin', label: lang === 'ar' ? 'مدير النظام' : 'Admin', count: users.filter(u => u.role === 'admin').length, icon: '👑', color: 'from-red-500 to-orange-500' },
          { role: 'editor', label: lang === 'ar' ? 'محرر' : 'Editor', count: users.filter(u => u.role === 'editor').length, icon: '✏️', color: 'from-blue-500 to-cyan-500' },
          { role: 'moderator', label: lang === 'ar' ? 'مشرف' : 'Moderator', count: users.filter(u => u.role === 'moderator').length, icon: '🛡️', color: 'from-amber-500 to-yellow-500' },
          { role: 'user', label: lang === 'ar' ? 'مستخدم' : 'User', count: users.filter(u => u.role === 'user').length, icon: '👤', color: 'from-slate-500 to-slate-600' },
        ].map((r, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center text-2xl mb-3`}>{r.icon}</div>
            <div className="text-2xl font-black text-brand-900">{r.count}</div>
            <div className="text-xs text-slate-500 font-bold">{r.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <input type="text" placeholder={lang === 'ar' ? '🔍 بحث...' : '🔍 Search...'} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
        <button onClick={() => setShowModal(true)} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">
          ➕ {lang === 'ar' ? 'مستخدم جديد' : 'Add User'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-right px-4 py-3 font-black">#</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'المستخدم' : 'User'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الدور' : 'Role'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'آخر دخول' : 'Last Login'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={user.id} className="border-b hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">{user.name}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full ${roleColors[user.role]}`}>
                    <span>{roleIcons[user.role]}</span>
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${user.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {user.status === 'active' ? (lang === 'ar' ? 'نشط' : 'Active') : (lang === 'ar' ? 'غير نشط' : 'Inactive')}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500 text-xs">{user.lastLogin}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded">✏️</button>
                    <button className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded">🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white">
              <h3 className="text-xl font-black">➕ {lang === 'ar' ? 'مستخدم جديد' : 'New User'}</h3>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الاسم *' : 'Name *'}</label>
                <input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'البريد الإلكتروني *' : 'Email *'}</label>
                <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الدور' : 'Role'}</label>
                <select value={form.role} onChange={e => setForm({...form, role: e.target.value as User['role']})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none">
                  <option value="admin">👑 {lang === 'ar' ? 'مدير النظام' : 'Admin'}</option>
                  <option value="editor">✏️ {lang === 'ar' ? 'محرر' : 'Editor'}</option>
                  <option value="moderator">🛡️ {lang === 'ar' ? 'مشرف' : 'Moderator'}</option>
                  <option value="user">👤 {lang === 'ar' ? 'مستخدم' : 'User'}</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-slate-100 font-bold rounded-lg">{lang === 'ar' ? 'إلغاء' : 'Cancel'}</button>
                <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-bold rounded-lg">{lang === 'ar' ? 'إضافة' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}