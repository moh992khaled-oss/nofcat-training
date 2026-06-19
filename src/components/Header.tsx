import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const navItems = [
  { path: '/', ar: 'الرئيسية', en: 'Home' },
  { path: '/about', ar: 'من نحن', en: 'About Us' },
  { path: '/programs', ar: 'البرامج التدريبية', en: 'Programs' },
  { path: '/trainers', ar: 'المدربون', en: 'Trainers' },
  { path: '/calendar', ar: 'التقويم', en: 'Calendar' },
  { path: '/resources', ar: 'المكتبة', en: 'Library' },
  { path: '/news', ar: 'الأخبار', en: 'News' },
  { path: '/contact', ar: 'اتصل بنا', en: 'Contact' },
];

export default function Header() {
  const { lang, toggleLang } = useLanguage();
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b-4 border-brand-500">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.svg"
            alt="شركة نفط للتموين"
            className="w-14 h-14 rounded-full bg-white border-2 border-brand-100 shadow-md"
          />
          <div className="hidden sm:block text-right">
            <h1 className="font-black text-base leading-tight text-brand-500">شركة نفط للتموين</h1>
            <p className="text-[11px] font-bold text-accent-500">حقول مواني النفطية</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'text-slate-700 hover:text-brand-500 hover:bg-brand-50'
                }`
              }
            >
              {lang === 'ar' ? item.ar : item.en}
            </NavLink>
          ))}
          <button
            onClick={toggleLang}
            className="ms-3 px-3 py-1.5 rounded-lg border-2 border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-white font-black text-xs transition-all"
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="lg:hidden text-2xl text-brand-500 p-2"
        >
          {mobileMenu ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="lg:hidden bg-white border-t shadow-xl">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setMobileMenu(false)}
              className={({ isActive }) =>
                `block px-6 py-3 text-sm font-bold border-b last:border-0 transition-colors ${
                  isActive
                    ? 'bg-brand-500 text-white'
                    : 'text-slate-700 hover:bg-brand-50'
                }`
              }
            >
              {lang === 'ar' ? item.ar : item.en}
            </NavLink>
          ))}
          <button
            onClick={toggleLang}
            className="w-full text-left px-6 py-3 text-sm font-bold text-brand-500 hover:bg-brand-50 border-t"
          >
            🌐 {lang === 'ar' ? 'English' : 'العربية'}
          </button>
        </div>
      )}
    </header>
  );
}
