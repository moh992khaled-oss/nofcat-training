import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

const activities = [
  { id: 1, user: 'admin', action: 'تسجيل دخول جديد', entity: 'auth', time: '2026-02-15 14:30', icon: '🔐' },
  { id: 2, user: 'admin', action: 'إضافة مقال: إطلاق خطة 2026', entity: 'news', time: '2026-02-15 12:15', icon: '➕' },
  { id: 3, user: 'editor', action: 'تعديل دورة Power BI', entity: 'programs', time: '2026-02-15 10:45', icon: '✏️' },
  { id: 4, user: 'admin', action: 'حذف شريك', entity: 'partners', time: '2026-02-15 09:20', icon: '🗑️' },
  { id: 5, user: 'admin', action: 'إعدادات الموقع المحدثة', entity: 'settings', time: '2026-02-14 16:30', icon: '⚙️' },
  { id: 6, user: 'editor', action: 'نشر مدرب جديد', entity: 'trainers', time: '2026-02-14 14:20', icon: '👨‍🏫' },
  { id: 7, user: 'admin', action: 'إصدار 5 شهادات', entity: 'certificates', time: '2026-02-14 11:00', icon: '🎓' },
  { id: 8, user: 'admin', action: 'الرد على رسالة', entity: 'messages', time: '2026-02-13 15:45', icon: '✉️' },
];

const entityColors: Record<string, string> = {
  auth: 'bg-blue-100 text-blue-700',
  news: 'bg-purple-100 text-purple-700',
  programs: 'bg-emerald-100 text-emerald-700',
  partners: 'bg-orange-100 text-orange-700',
  settings: 'bg-slate-100 text-slate-700',
  trainers: 'bg-cyan-100 text-cyan-700',
  certificates: 'bg-amber-100 text-amber-700',
  messages: 'bg-rose-100 text-rose-700',
};

export default function ActivityLogPage() {
  const { lang } = useLanguage();

  return (
    <AdminLayout title={lang === 'ar' ? 'سجل الأنشطة' : 'Activity Log'} subtitle={`${activities.length} ${lang === 'ar' ? 'نشاط' : 'activities'}`}>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-right px-4 py-3 font-black">#</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'المستخدم' : 'User'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الإجراء' : 'Action'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الكيان' : 'Entity'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الوقت' : 'Time'}</th>
            </tr>
          </thead>
          <tbody>
            {activities.map(a => (
              <tr key={a.id} className="border-b hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-500">{a.id}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-xs">{a.user.charAt(0)}</div>
                    <span className="font-bold text-slate-800">{a.user}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{a.icon}</span>
                    <span>{a.action}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${entityColors[a.entity] || 'bg-slate-100'}`}>{a.entity}</span>
                </td>
                <td className="px-4 py-3 text-slate-500 text-xs">{a.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}