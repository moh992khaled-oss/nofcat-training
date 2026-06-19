import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const sections = [
    {
      title: { ar: 'الرئيسية', en: 'Main' },
      items: [
        { path: '/admin', icon: '📊', ar: 'لوحة التحكم', en: 'Dashboard' },
      ],
    },
    {
      title: { ar: 'إدارة المحتوى', en: 'Content' },
      items: [
        { path: '/admin/pages', icon: '📄', ar: 'الصفحات', en: 'Pages' },
        { path: '/admin/programs', icon: '📚', ar: 'البرامج التدريبية', en: 'Programs' },
        { path: '/admin/trainers', icon: '👨‍🏫', ar: 'المدربون', en: 'Trainers' },
        { path: '/admin/news', icon: '📰', ar: 'الأخبار', en: 'News' },
        { path: '/admin/gallery', icon: '🖼️', ar: 'المعرض', en: 'Gallery' },
      ],
    },
    {
      title: { ar: 'إدارة المتدربين', en: 'Trainees' },
      items: [
        { path: '/admin/trainees', icon: '👥', ar: 'المتدربون', en: 'Trainees' },
        { path: '/admin/registrations', icon: '📝', ar: 'التسجيلات', en: 'Registrations' },
        { path: '/admin/certificates', icon: '🎓', ar: 'الشهادات', en: 'Certificates' },
      ],
    },
    {
      title: { ar: 'إدارة النظام', en: 'System' },
      items: [
        { path: '/admin/partners', icon: '🤝', ar: 'شركاء النجاح', en: 'Partners' },
        { path: '/admin/stats', icon: '📈', ar: 'الإحصائيات', en: 'Statistics' },
        { path: '/admin/map', icon: '🗺️', ar: 'الخريطة', en: 'Map Settings' },
        { path: '/admin/users', icon: '🔐', ar: 'المستخدمون', en: 'Users' },
        { path: '/admin/settings', icon: '⚙️', ar: 'الإعدادات', en: 'Settings' },
      ],
    },
  ];

  return (
    <aside className={`bg-gradient-to-b from-brand-900 to-brand-700 text-white transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'} flex-shrink-0 min-h-screen sticky top-0 flex flex-col`}>
      {/* Logo */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="NAFT" className="w-10 h-10 rounded-full bg-white p-1" />
            <div>
              <div className="font-black text-sm">لوحة التحكم</div>
              <div className="text-[10px] text-accent-300">Admin Panel</div>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-lg"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {sections.map((section, idx) => (
          <div key={idx} className="mb-6">
            {!collapsed && (
              <div className="px-4 mb-2 text-xs font-bold text-accent-300 uppercase tracking-wider">
                {section.title.ar}
              </div>
            )}
            {section.items.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg text-sm transition-all ${
                    isActive
                      ? 'bg-accent-500 text-white shadow-lg font-bold'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  } ${collapsed ? 'justify-center' : ''}`
                }
              >
                <span className="text-lg">{item.icon}</span>
                {!collapsed && <span>{item.ar}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <NavLink
          to="/"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm transition-all ${collapsed ? 'justify-center' : ''}`}
        >
          <span>🏠</span>
          {!collapsed && <span>العودة للموقع</span>}
        </NavLink>
      </div>
    </aside>
  );
}