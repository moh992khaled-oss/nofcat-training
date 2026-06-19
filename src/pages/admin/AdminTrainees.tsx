import { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';

interface Trainee {
  id: number;
  name: string;
  email: string;
  phone: string;
  course: string;
  status: 'active' | 'completed' | 'pending';
  date: string;
  certificateId?: string;
}

const initialTrainees: Trainee[] = [
  { id: 1, name: 'أحمد محمد العتيبي', email: 'ahmed@naft.ly', phone: '+966 50 111 1111', course: 'فنون الطهي الاحترافي', status: 'active', date: '2026-02-01', certificateId: 'NAFT-2026-0001' },
  { id: 2, name: 'فاطمة علي الحربي', email: 'fatima@naft.ly', phone: '+966 50 222 2222', course: 'سلامة الغذاء HACCP', status: 'active', date: '2026-02-02', certificateId: 'NAFT-2026-0002' },
  { id: 3, name: 'خالد سعد القحطاني', email: 'khalid@naft.ly', phone: '+966 50 333 3333', course: 'القيادة والإشراف', status: 'completed', date: '2026-01-15', certificateId: 'NAFT-2026-0003' },
  { id: 4, name: 'نورة إبراهيم الشهري', email: 'nora@naft.ly', phone: '+966 50 444 4444', course: 'إدارة الوقت', status: 'pending', date: '2026-02-05' },
  { id: 5, name: 'محمد علي الغامدي', email: 'mohammed@naft.ly', phone: '+966 50 555 5555', course: 'Power BI', status: 'active', date: '2026-02-03' },
];

export default function AdminTrainees() {
  const [trainees, setTrainees] = useState<Trainee[]>(initialTrainees);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'pending'>('all');
  const [search, setSearch] = useState('');

  const filtered = trainees.filter(t => {
    const matchFilter = filter === 'all' || t.status === filter;
    const matchSearch = !search || t.name.includes(search) || t.email.includes(search);
    return matchFilter && matchSearch;
  });

  const handleApprove = (id: number) => {
    setTrainees(trainees.map(t => t.id === id ? { ...t, status: 'active', certificateId: `NAFT-2026-00${String(id).padStart(3, '0')}` } : t));
    alert('تم اعتماد الطلب وإصدار الشهادة بنجاح!');
  };

  const handleReject = (id: number) => {
    if (confirm('هل تريد رفض هذا الطلب؟')) {
      setTrainees(trainees.filter(t => t.id !== id));
    }
  };

  const handlePrint = (t: Trainee) => {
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
          <div class="row"><strong>الدورة:</strong> ${t.course}</div>
          <div class="row"><strong>التاريخ:</strong> ${t.date}</div>
          <div class="row"><strong>الحالة:</strong> ${t.status}</div>
          ${t.certificateId ? `<div class="row"><strong>رقم الشهادة:</strong> ${t.certificateId}</div>` : ''}
        </div></body></html>
      `);
      w.document.close();
      w.print();
    }
  };

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <AdminSidebar />
      <main className="flex-1">
        <AdminHeader title="إدارة المتدربين" subtitle={`${trainees.length} متدرب مسجل`} />

        <div className="p-6">
          {/* Filters */}
          <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { id: 'all', label: 'الكل' },
                { id: 'active', label: 'نشط' },
                { id: 'pending', label: 'قيد الانتظار' },
                { id: 'completed', label: 'مكتمل' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    filter === f.id ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <input type="text" placeholder="🔍 بحث..." value={search} onChange={e => setSearch(e.target.value)} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-right px-4 py-3 font-black text-slate-700">#</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">المتدرب</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">الدورة</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">التاريخ</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">الحالة</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">الشهادة</th>
                    <th className="text-right px-4 py-3 font-black text-slate-700">إجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((t, i) => (
                    <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-slate-800">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.email}</div>
                        <div className="text-xs text-slate-500" dir="ltr">{t.phone}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{t.course}</td>
                      <td className="px-4 py-3 text-slate-500">{t.date}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          t.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                          t.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {t.status === 'active' ? 'نشط' : t.status === 'completed' ? 'مكتمل' : 'انتظار'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {t.certificateId ? (
                          <code className="bg-slate-100 px-2 py-1 rounded text-brand-500">{t.certificateId}</code>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 flex-wrap">
                          {t.status === 'pending' && (
                            <>
                              <button onClick={() => handleApprove(t.id)} className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 text-xs font-bold rounded">✓ اعتماد</button>
                              <button onClick={() => handleReject(t.id)} className="px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded">✕ رفض</button>
                            </>
                          )}
                          <button onClick={() => handlePrint(t)} className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-bold rounded">🖨️ طباعة</button>
                          {t.certificateId && (
                            <button className="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-600 text-xs font-bold rounded">🎓 شهادة</button>
                          )}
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
    </div>
  );
}