import { useState, ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export default function AdminLayout({ children, title, subtitle }: AdminLayoutProps) {
  const { user, signOut } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuSections = [
    {
      title: { ar: 'الرئيسي', en: 'Main' },
      items: [
        { path: '/admin', icon: '📊', label: { ar: 'لوحة التحكم', en: 'Dashboard' } },
      ]
    },
    {
      title: { ar: 'إدارة المحتوى', en: 'Content' },
      items: [
        { path: '/admin/pages', icon: '📄', label: { ar: 'الصفحات', en: 'Pages' } },
        { path: '/admin/news', icon: '📰', label: { ar: 'الأخبار', en: 'News' } },
        { path: '/admin/programs', icon: '📚', label: { ar: 'الدورات', en: 'Programs' } },
        { path: '/admin/trainers', icon: '👨‍🏫', label: { ar: 'المدربون', en: 'Trainers' } },
        { path: '/admin/partners', icon: '🤝', label: { ar: 'الشركاء', en: 'Partners' } },
        { path: '/admin/stats', icon: '📈', label: { ar: 'الإحصائيات', en: 'Statistics' } },
      ]
    },
    {
      title: { ar: 'إدارة المتدربين', en: 'Trainees' },
      items: [
        { path: '/admin/trainees', icon: '👥', label: { ar: 'المتدربون', en: 'Trainees' } },
        { path: '/admin/registrations', icon: '📝', label: { ar: 'التسجيلات', en: 'Registrations' } },
        { path: '/admin/certificates', icon: '🎓', label: { ar: 'الشهادات', en: 'Certificates' } },
      ]
    },
    {
      title: { ar: 'التواصل', en: 'Communication' },
      items: [
        { path: '/admin/messages', icon: '✉️', label: { ar: 'الرسائل', en: 'Messages' } },
        { path: '/admin/media', icon: '📁', label: { ar: 'الملفات', en: 'Media' } },
      ]
    },
    {
      title: { ar: 'النظام', en: 'System' },
      items: [
        { path: '/admin/users', icon: '🔐', label: { ar: 'المستخدمون', en: 'Users' } },
        { path: '/admin/settings', icon: '⚙️', label: { ar: 'الإعدادات', en: 'Settings' } },
      ]
    }
  ];

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="flex bg-slate-100 min-h-screen" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-brand-900 via-brand-800 to-brand-700 text-white transition-all duration-300 flex-shrink-0 sticky top-0 h-screen flex flex-col shadow-2xl`}>
        {/* Logo */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between min-h-[70px]">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="NAFT" className="w-10 h-10 rounded-full bg-white p-1" />
              <div>
                <div className="font-black text-sm">{lang === 'ar' ? 'لوحة التحكم' : 'Admin'}</div>
                <div className="text-[10px] text-accent-300">{lang === 'ar' ? 'شركة نفط' : 'NAFT'}</div>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? '←' : '→'}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          {menuSections.map((section, idx) => (
            <div key={idx} className="mb-6">
              {sidebarOpen && (
                <div className="px-3 mb-2 text-[11px] font-black text-accent-300 uppercase tracking-wider">
                  {section.title[lang]}
                </div>
              )}
              {section.items.map(item => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/admin'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 my-0.5 rounded-lg text-sm transition-all ${
                      isActive
                        ? 'bg-accent-500 text-white shadow-lg font-bold'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    } ${!sidebarOpen ? 'justify-center' : ''}`
                  }
                  title={!sidebarOpen ? item.label[lang] : ''}
                >
                  <span className="text-base">{item.icon}</span>
                  {sidebarOpen && <span>{item.label[lang]}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* User Info & Logout */}
        <div className="p-3 border-t border-white/10">
          {sidebarOpen && user && (
            <div className="bg-white/5 rounded-lg p-3 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-500 to-orange-600 flex items-center justify-center font-black text-sm">
                  {user.full_name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold truncate">{user.full_name}</div>
                  <div className="text-[10px] text-accent-300">{user.role}</div>
                </div>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-white text-sm transition-all ${!sidebarOpen ? 'justify-center' : ''}`}
          >
            <span>🚪</span>
            {sidebarOpen && <span>{lang === 'ar' ? 'تسجيل خروج' : 'Logout'}</span>}
          </button>
          <NavLink
            to="/"
            className={`mt-2 w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm transition-all ${!sidebarOpen ? 'justify-center' : ''}`}
          >
            <span>🏠</span>
            {sidebarOpen && <span>{lang === 'ar' ? 'الموقع' : 'Site'}</span>}
          </NavLink>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-brand-900">{title}</h1>
              {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
            <div className="flex items-center gap-3">
              <button className="relative w-10 h-10 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center justify-center">
                <span className="text-lg">🔔</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-flame-500 rounded-full"></span>
              </button>
              <div className="hidden md:flex items-center gap-2 ps-3 border-s border-slate-200">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-black text-sm">
                  {user?.full_name.charAt(0) || 'A'}
                </div>
                <div className="text-sm">
                  <div className="font-bold text-slate-800">{user?.full_name || 'Admin'}</div>
                  <div className="text-xs text-slate-500">{user?.role || 'admin'}</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}