import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

interface Trainee {
  id: number;
  name: string;
  email: string;
  phone: string;
  program: string;
  status: 'active' | 'completed' | 'pending' | 'suspended';
  enrollment_date: string;
  certificate_id?: string;
  attendance: number;
}

const initialTrainees: Trainee[] = [
  { id: 1, name: 'أحمد محمد العتيبي', email: 'ahmed@naft.ly', phone: '+966 50 111 1111', program: 'فنون الطهي الاحترافي', status: 'active', enrollment_date: '2026-02-01', certificate_id: 'NAFT-2026-0001', attendance: 95 },
  { id: 2, name: 'فاطمة علي الحربي', email: 'fatima@naft.ly', phone: '+966 50 222 2222', program: 'سلامة الغذاء HACCP', status: 'active', enrollment_date: '2026-02-02', certificate_id: 'NAFT-2026-0002', attendance: 88 },
  { id: 3, name: 'خالد سعد القحطاني', email: 'khalid@naft.ly', phone: '+966 50 333 3333', program: 'القيادة والإشراف', status: 'completed', enrollment_date: '2026-01-15', certificate_id: 'NAFT-2026-0003', attendance: 100 },
  { id: 4, name: 'نورة إبراهيم الشهري', email: 'nora@naft.ly', phone: '+966 50 444 4444', program: 'إدارة الوقت', status: 'pending', enrollment_date: '2026-02-05', attendance: 0 },
];

const statusColors = {
  active: 'bg-emerald-100 text-emerald-700',
  completed: 'bg-blue-100 text-blue-700',
  pending: 'bg-amber-100 text-amber-700',
  suspended: 'bg-red-100 text-red-700',
};

export default function TraineesManagementPage() {
  const { lang } = useLanguage();
  const [trainees] = useState<Trainee[]>(initialTrainees);

  const printForm = (t: Trainee) => {
    const w = window.open('', '_blank');
    if (w) {
      w.document.write(`
        <html dir="rtl"><head><title>استمارة تسجيل - ${t.name}</title>
        <style>body{font-family:Cairo,Arial;padding:40px;}
        .header{background:#0B4D9B;color:white;padding:20px;text-align:center;border-radius:10px;}
        .info{margin:20px 0;line-height:2;}
        .row{display:flex;justify-content:space-between;border-bottom:1px solid #ddd;padding:10px;}</style></head>
        <body><div class="header"><h1>مركز التدريب والتأهيل المهني</h1><h2>قسم التدريب والتطوير</h2></div>
        <h2 style="text-align:center;color:#0B4D9B;">استمارة تسجيل متدرب</h2>
        <div class="info">
          <div class="row"><strong>الاسم:</strong> ${t.name}</div>
          <div class="row"><strong>البريد:</strong> ${t.email}</div>
          <div class="row"><strong>الهاتف:</strong> ${t.phone}</div>
          <div class="row"><strong>الدورة:</strong> ${t.program}</div>
          <div class="row"><strong>التاريخ:</strong> ${t.enrollment_date}</div>
          <div class="row"><strong>الحالة:</strong> ${t.status}</div>
          <div class="row"><strong>الحضور:</strong> ${t.attendance}%</div>
          ${t.certificate_id ? `<div class="row"><strong>رقم الشهادة:</strong> ${t.certificate_id}</div>` : ''}
        </div></body></html>
      `);
      w.document.close();
      w.print();
    }
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة المتدربين' : 'Trainees Management'} subtitle={`${trainees.length} ${lang === 'ar' ? 'متدرب' : 'trainees'}`}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: lang === 'ar' ? 'إجمالي المتدربين' : 'Total Trainees', value: trainees.length, icon: '👥', color: 'from-brand-500 to-cyan-500' },
          { label: lang === 'ar' ? 'نشط' : 'Active', value: trainees.filter(t => t.status === 'active').length, icon: '✨', color: 'from-emerald-500 to-green-500' },
          { label: lang === 'ar' ? 'مكتمل' : 'Completed', value: trainees.filter(t => t.status === 'completed').length, icon: '🎓', color: 'from-blue-500 to-indigo-500' },
          { label: lang === 'ar' ? 'في الانتظار' : 'Pending', value: trainees.filter(t => t.status === 'pending').length, icon: '⏳', color: 'from-amber-500 to-orange-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-xl mb-2`}>{s.icon}</div>
            <div className="text-2xl font-black text-brand-900">{s.value}</div>
            <div className="text-xs text-slate-500 font-bold">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <input type="text" placeholder={lang === 'ar' ? '🔍 بحث...' : '🔍 Search...'} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
        <button className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">
          📥 {lang === 'ar' ? 'تصدير' : 'Export'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-right px-4 py-3 font-black">#</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'المتدرب' : 'Trainee'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الدورة' : 'Program'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الحضور' : 'Attendance'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الشهادة' : 'Certificate'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              {trainees.map((t, i) => (
                <tr key={t.id} className="border-b hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-800">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.email}</div>
                    <div className="text-xs text-slate-500" dir="ltr">{t.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-700 text-xs">{t.program}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusColors[t.status]}`}>
                      {t.status === 'active' ? (lang === 'ar' ? 'نشط' : 'Active') :
                       t.status === 'completed' ? (lang === 'ar' ? 'مكتمل' : 'Completed') :
                       t.status === 'pending' ? (lang === 'ar' ? 'انتظار' : 'Pending') :
                       (lang === 'ar' ? 'موقوف' : 'Suspended')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-brand-500 to-cyan-500" style={{ width: `${t.attendance}%` }}></div>
                      </div>
                      <span className="text-xs font-bold">{t.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {t.certificate_id ? (
                      <code className="bg-slate-100 px-2 py-1 rounded text-brand-500">{t.certificate_id}</code>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      <button onClick={() => printForm(t)} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded">🖨️</button>
                      {t.certificate_id && <button className="px-2 py-1 bg-purple-50 text-purple-600 text-xs font-bold rounded">🎓</button>}
                      <button className="px-2 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded">✉️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}