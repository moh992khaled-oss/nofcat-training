import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

interface Stats {
  visitors: number;
  pages: number;
  news: number;
  programs: number;
  trainees: number;
  certificates: number;
  messages: number;
}

const monthlyData = [
  { month: 'يناير', visitors: 2400, trainees: 120 },
  { month: 'فبراير', visitors: 2800, trainees: 145 },
  { month: 'مارس', visitors: 3200, trainees: 180 },
  { month: 'أبريل', visitors: 3800, trainees: 210 },
  { month: 'مايو', visitors: 4200, trainees: 250 },
  { month: 'يونيو', visitors: 4500, trainees: 280 },
];

const programsData = [
  { name: 'فني', value: 45, color: '#F28C38' },
  { name: 'إداري', value: 35, color: '#0B4D9B' },
  { name: 'تقني', value: 40, color: '#E30613' },
];

export default function DashboardPage() {
  const { lang } = useLanguage();
  const [stats, setStats] = useState<Stats>({
    visitors: 0, pages: 0, news: 0, programs: 0, trainees: 0, certificates: 0, messages: 0,
  });
  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  useEffect(() => {
    loadStats();
    loadActivities();
  }, []);

  const loadStats = async () => {
    // Demo data for now
    setStats({
      visitors: 12458,
      pages: 12,
      news: 24,
      programs: 120,
      trainees: 3547,
      certificates: 2810,
      messages: 18,
    });

    // Try to load from Supabase if configured
    if (isSupabaseConfigured()) {
      try {
        const [pages, news, programs, trainees, certificates, messages] = await Promise.all([
          supabase.from('pages').select('id', { count: 'exact', head: true }),
          supabase.from('news').select('id', { count: 'exact', head: true }),
          supabase.from('programs').select('id', { count: 'exact', head: true }),
          supabase.from('trainees').select('id', { count: 'exact', head: true }),
          supabase.from('certificates').select('id', { count: 'exact', head: true }),
          supabase.from('messages').select('id', { count: 'exact', head: true }),
        ]);

        setStats(prev => ({
          ...prev,
          pages: pages.count || prev.pages,
          news: news.count || prev.news,
          programs: programs.count || prev.programs,
          trainees: trainees.count || prev.trainees,
          certificates: certificates.count || prev.certificates,
          messages: messages.count || prev.messages,
        }));
      } catch (error) {
        console.error('Stats load error:', error);
      }
    }
  };

  const loadActivities = async () => {
    setRecentActivities([
      { id: 1, user: 'المسؤول', action: 'تسجيل دخول جديد', time: 'منذ 5 دقائق', icon: '🔐', color: 'bg-blue-100 text-blue-700' },
      { id: 2, user: 'أحمد محمد', action: 'تسجيل في دورة Power BI', time: 'منذ 15 دقيقة', icon: '📝', color: 'bg-emerald-100 text-emerald-700' },
      { id: 3, user: 'المسؤول', action: 'نشر مقال: إطلاق خطة 2026', time: 'منذ ساعة', icon: '📰', color: 'bg-purple-100 text-purple-700' },
      { id: 4, user: 'فاطمة الحربي', action: 'إصدار شهادة إتمام', time: 'منذ ساعتين', icon: '🎓', color: 'bg-amber-100 text-amber-700' },
      { id: 5, user: 'المسؤول', action: 'إضافة شريك جديد', time: 'منذ 3 ساعات', icon: '🤝', color: 'bg-rose-100 text-rose-700' },
    ]);
  };

  const statCards = [
    { label: lang === 'ar' ? 'إجمالي الزوار' : 'Total Visitors', value: stats.visitors.toLocaleString(), icon: '👁️', trend: '+12.5%', color: 'from-blue-500 to-cyan-500' },
    { label: lang === 'ar' ? 'الصفحات' : 'Pages', value: stats.pages, icon: '📄', trend: '+2', color: 'from-purple-500 to-pink-500' },
    { label: lang === 'ar' ? 'الأخبار' : 'News', value: stats.news, icon: '📰', trend: '+5', color: 'from-orange-500 to-red-500' },
    { label: lang === 'ar' ? 'الدورات' : 'Programs', value: stats.programs, icon: '📚', trend: '+8', color: 'from-emerald-500 to-green-500' },
    { label: lang === 'ar' ? 'المتدربون' : 'Trainees', value: stats.trainees.toLocaleString(), icon: '👥', trend: '+18.3%', color: 'from-amber-500 to-orange-500' },
    { label: lang === 'ar' ? 'الشهادات' : 'Certificates', value: stats.certificates.toLocaleString(), icon: '🎓', trend: '+24', color: 'from-violet-500 to-purple-500' },
    { label: lang === 'ar' ? 'الرسائل الجديدة' : 'New Messages', value: stats.messages, icon: '✉️', trend: '+3', color: 'from-rose-500 to-pink-500' },
    { label: lang === 'ar' ? 'الشركاء' : 'Partners', value: 32, icon: '🤝', trend: '0', color: 'from-cyan-500 to-blue-500' },
  ];

  return (
    <AdminLayout title={lang === 'ar' ? 'لوحة التحكم' : 'Dashboard'} subtitle={lang === 'ar' ? 'نظرة شاملة على نشاط الموقع' : 'Complete site activity overview'}>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl shadow-md`}>
                {stat.icon}
              </div>
              <span className={`text-xs font-black px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                {stat.trend}
              </span>
            </div>
            <div className="text-3xl font-black text-brand-900 mb-1">{stat.value}</div>
            <div className="text-xs text-slate-500 font-bold">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Visitors Chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-black text-lg text-brand-900">
                {lang === 'ar' ? '📈 الزوار الشهريون' : '📈 Monthly Visitors'}
              </h3>
              <p className="text-xs text-slate-500">
                {lang === 'ar' ? 'آخر 6 أشهر' : 'Last 6 months'}
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0B4D9B" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0B4D9B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#94a3b8" style={{ fontSize: '11px' }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: '11px' }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }} />
              <Area type="monotone" dataKey="visitors" stroke="#0B4D9B" fillOpacity={1} fill="url(#colorVisitors)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Trainees Chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-black text-lg text-brand-900">
                {lang === 'ar' ? '📊 المتدربون الجدد' : '📊 New Trainees'}
              </h3>
              <p className="text-xs text-slate-500">
                {lang === 'ar' ? 'تسجيلات جديدة شهرياً' : 'New monthly enrollments'}
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#94a3b8" style={{ fontSize: '11px' }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: '11px' }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }} />
              <Bar dataKey="trainees" fill="#F28C38" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Programs Distribution + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Programs Pie Chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100">
          <h3 className="font-black text-lg text-brand-900 mb-4">
            {lang === 'ar' ? '🎯 توزيع البرامج' : '🎯 Programs Distribution'}
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={programsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {programsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-lg text-brand-900">
              {lang === 'ar' ? '🔔 آخر الأنشطة' : '🔔 Recent Activities'}
            </h3>
            <Link to="/admin/activity" className="text-xs text-brand-500 font-bold hover:underline">
              {lang === 'ar' ? 'عرض الكل ←' : 'View All →'}
            </Link>
          </div>
          <div className="space-y-2">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors">
                <div className={`w-10 h-10 rounded-full ${activity.color} flex items-center justify-center text-lg flex-shrink-0`}>
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-800">{activity.user}</div>
                  <div className="text-xs text-slate-500">{activity.action}</div>
                </div>
                <div className="text-xs text-slate-400 whitespace-nowrap">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative">
          <h3 className="text-xl font-black mb-1">
            {lang === 'ar' ? '⚡ إجراءات سريعة' : '⚡ Quick Actions'}
          </h3>
          <p className="text-cyan-200 text-sm mb-5">
            {lang === 'ar' ? 'الوصول السريع للأدوات الأكثر استخداماً' : 'Quick access to most-used tools'}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { path: '/admin/programs', icon: '➕', ar: 'دورة جديدة', en: 'New Program' },
              { path: '/admin/news', icon: '📰', ar: 'خبر جديد', en: 'New Article' },
              { path: '/admin/trainees', icon: '👥', ar: 'المتدربون', en: 'Trainees' },
              { path: '/admin/certificates', icon: '🎓', ar: 'إصدار شهادة', en: 'Issue Cert' },
            ].map((action, i) => (
              <Link
                key={i}
                to={action.path}
                className="flex flex-col items-center gap-2 p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
              >
                <span className="text-3xl">{action.icon}</span>
                <span className="text-sm font-bold">{lang === 'ar' ? action.ar : action.en}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}