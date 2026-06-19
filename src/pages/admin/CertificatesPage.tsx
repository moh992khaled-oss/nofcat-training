import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

const certificates = [
  { id: 'NAFT-2026-0001', trainee: 'أحمد محمد العتيبي', program: 'فنون الطهي الاحترافي', issue_date: '2026-02-15', status: 'active', verifications: 12 },
  { id: 'NAFT-2026-0002', trainee: 'فاطمة علي الحربي', program: 'سلامة الغذاء HACCP', issue_date: '2026-02-14', status: 'active', verifications: 8 },
  { id: 'NAFT-2026-0003', trainee: 'خالد سعد القحطاني', program: 'القيادة والإشراف', issue_date: '2026-02-13', status: 'active', verifications: 25 },
  { id: 'NAFT-2026-0004', trainee: 'نورة إبراهيم الشهري', program: 'إدارة الوقت', issue_date: '2026-02-10', status: 'active', verifications: 5 },
];

export default function CertificatesPage() {
  const { lang } = useLanguage();

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة الشهادات' : 'Certificates Management'} subtitle={`${certificates.length} ${lang === 'ar' ? 'شهادة' : 'certificates'}`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: lang === 'ar' ? 'إجمالي الشهادات' : 'Total Certificates', value: certificates.length, icon: '🎓', color: 'from-brand-500 to-brand-700' },
          { label: lang === 'ar' ? 'شهادات نشطة' : 'Active', value: certificates.filter(c => c.status === 'active').length, icon: '✅', color: 'from-emerald-500 to-green-500' },
          { label: lang === 'ar' ? 'عمليات التحقق' : 'Verifications', value: certificates.reduce((s, c) => s + c.verifications, 0), icon: '🔍', color: 'from-purple-500 to-pink-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl mb-3`}>{s.icon}</div>
            <div className="text-3xl font-black text-brand-900">{s.value}</div>
            <div className="text-xs text-slate-500 font-bold">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 border border-slate-100 mb-6 bg-gradient-to-br from-brand-500 to-brand-700 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl"></div>
        <div className="relative">
          <h3 className="text-xl font-black mb-2">🏅 {lang === 'ar' ? 'إصدار شهادة جديدة' : 'Issue New Certificate'}</h3>
          <p className="text-cyan-200 text-sm mb-4">{lang === 'ar' ? 'قم بإصدار شهادة جديدة مع رمز QR للتحقق' : 'Issue a new certificate with QR verification code'}</p>
          <button className="px-6 py-3 bg-accent-500 hover:bg-accent-600 text-white font-black rounded-xl shadow-lg">
            ➕ {lang === 'ar' ? 'إصدار شهادة' : 'Issue Certificate'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'رقم الشهادة' : 'Certificate #ID'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'المتدرب' : 'Trainee'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الدورة' : 'Program'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'تاريخ الإصدار' : 'Issue Date'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'التحققات' : 'Verifications'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              {certificates.map(c => (
                <tr key={c.id} className="border-b hover:bg-slate-50">
                  <td className="px-4 py-3"><code className="bg-slate-100 px-2 py-1 rounded text-brand-500 font-mono text-xs">{c.id}</code></td>
                  <td className="px-4 py-3 font-bold text-slate-800">{c.trainee}</td>
                  <td className="px-4 py-3 text-slate-700 text-xs">{c.program}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{c.issue_date}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
                      {c.verifications}x
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded">👁️</button>
                      <button className="px-2 py-1 bg-purple-50 text-purple-600 text-xs font-bold rounded">📱</button>
                      <button className="px-2 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded">📥</button>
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