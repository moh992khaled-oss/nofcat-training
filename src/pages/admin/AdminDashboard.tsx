import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';

export default function AdminDashboard() {
  const stats = [
    { label: 'إجمالي المتدربين', value: '3,547', icon: '👥', trend: '+12%', color: 'from-blue-500 to-cyan-500' },
    { label: 'البرامج التدريبية', value: '120', icon: '📚', trend: '+5%', color: 'from-orange-500 to-red-500' },
    { label: 'طلبات التسجيل', value: '248', icon: '📝', trend: '+18%', color: 'from-emerald-500 to-green-500' },
    { label: 'الشهادات الصادرة', value: '2,810', icon: '🎓', trend: '+8%', color: 'from-violet-500 to-purple-500' },
  ];

  const recentActivities = [
    { type: 'registration', user: 'أحمد محمد', action: 'تسجيل جديد في دورة Power BI', time: 'منذ 5 دقائق', icon: '📝' },
    { type: 'certificate', user: 'فاطمة الحربي', action: 'إصدار شهادة إتمام', time: 'منذ 15 دقيقة', icon: '🎓' },
    { type: 'program', user: 'منسق التدريب', action: 'إضافة دورة جديدة - إدارة الوقت', time: 'منذ ساعة', icon: '➕' },
    { type: 'user', user: 'مدير النظام', action: 'تسجيل دخول جديد', time: 'منذ ساعتين', icon: '🔐' },
  ];

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <AdminSidebar />
      <main className="flex-1">
        <AdminHeader title="لوحة التحكم" subtitle="نظرة عامة على نشاط المركز التدريبي" />

        <div className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl shadow-md`}>
                    {stat.icon}
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{stat.trend}</span>
                </div>
                <div className="text-3xl font-black text-brand-900">{stat.value}</div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black text-brand-900">النشاط الأخير</h3>
                <button className="text-sm text-accent-500 font-bold hover:underline">عرض الكل</button>
              </div>
              <div className="space-y-3">
                {recentActivities.map((activity, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg shadow-sm">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-slate-800">{activity.user}</div>
                      <div className="text-xs text-slate-500">{activity.action}</div>
                    </div>
                    <div className="text-xs text-slate-400">{activity.time}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-black mb-4">إجراءات سريعة</h3>
              <div className="space-y-2">
                <Link to="/admin/programs" className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                  <span>➕</span>
                  <span className="text-sm font-bold">إضافة برنامج تدريبي</span>
                </Link>
                <Link to="/admin/news" className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                  <span>📰</span>
                  <span className="text-sm font-bold">نشر خبر جديد</span>
                </Link>
                <Link to="/admin/certificates" className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                  <span>🎓</span>
                  <span className="text-sm font-bold">إصدار شهادة</span>
                </Link>
                <Link to="/admin/partners" className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                  <span>🤝</span>
                  <span className="text-sm font-bold">إضافة شريك</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}