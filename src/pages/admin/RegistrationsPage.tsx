import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

const initialRegs = [
  { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', phone: '+966501111111', program: 'Power BI', date: '2026-02-15', status: 'pending' },
  { id: 2, name: 'فاطمة علي', email: 'fatima@example.com', phone: '+966502222222', program: 'HACCP', date: '2026-02-14', status: 'approved' },
  { id: 3, name: 'خالد السعيد', email: 'khalid@example.com', phone: '+966503333333', program: 'القيادة', date: '2026-02-13', status: 'pending' },
  { id: 4, name: 'نورة الحربي', email: 'nora@example.com', phone: '+966504444444', program: 'إدارة الوقت', date: '2026-02-12', status: 'rejected' },
];

export default function RegistrationsPage() {
  const { lang } = useLanguage();
  const [regs, setRegs] = useState(initialRegs);

  const approve = (id: number) => {
    setRegs(regs.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    alert(lang === 'ar' ? '✅ تم اعتماد الطلب وإصدار الشهادة' : '✅ Approved & certificate issued');
  };

  const reject = (id: number) => {
    if (confirm(lang === 'ar' ? 'رفض الطلب؟' : 'Reject?')) {
      setRegs(regs.filter(r => r.id !== id));
    }
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'طلبات التسجيل' : 'Registration Requests'} subtitle={`${regs.filter(r => r.status === 'pending').length} ${lang === 'ar' ? 'في الانتظار' : 'pending'}`}>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-right px-4 py-3 font-black">#</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'المتقدم' : 'Applicant'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الدورة' : 'Program'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'التاريخ' : 'Date'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
              <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody>
            {regs.map(r => (
              <tr key={r.id} className="border-b hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-500">{r.id}</td>
                <td className="px-4 py-3">
                  <div className="font-bold text-slate-800">{r.name}</div>
                  <div className="text-xs text-slate-500">{r.email}</div>
                  <div className="text-xs text-slate-500" dir="ltr">{r.phone}</div>
                </td>
                <td className="px-4 py-3 text-slate-700">{r.program}</td>
                <td className="px-4 py-3 text-slate-500 text-xs">{r.date}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                    r.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                    r.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {r.status === 'approved' ? (lang === 'ar' ? 'معتمد' : 'Approved') :
                     r.status === 'rejected' ? (lang === 'ar' ? 'مرفوض' : 'Rejected') :
                     (lang === 'ar' ? 'في الانتظار' : 'Pending')}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {r.status === 'pending' && (
                      <>
                        <button onClick={() => approve(r.id)} className="px-2 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded">✓</button>
                        <button onClick={() => reject(r.id)} className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded">✕</button>
                      </>
                    )}
                    <button className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded">👁️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}