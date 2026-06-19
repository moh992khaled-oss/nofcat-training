import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: { ar: string; en: string; path?: string }[];
}

export default function PageHeader({ title, subtitle, breadcrumb = [] }: PageHeaderProps) {
  const { lang } = useLanguage();

  return (
    <section className="page-hero py-20 text-white text-center relative">
      {/* Decorative shapes */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Breadcrumbs */}
        {breadcrumb.length > 0 && (
          <nav className="flex justify-center items-center text-sm mb-6 text-brand-100">
            <Link to="/" className="hover:text-accent-400 transition-colors">
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </Link>
            {breadcrumb.map((item, idx) => (
              <span key={idx} className="breadcrumb-item text-brand-200">
                {item.path ? (
                  <Link to={item.path} className="hover:text-accent-400 transition-colors">
                    {lang === 'ar' ? item.ar : item.en}
                  </Link>
                ) : (
                  <span className="text-accent-400">{lang === 'ar' ? item.ar : item.en}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 leading-tight">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-lg sm:text-xl text-accent-400 font-bold max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}