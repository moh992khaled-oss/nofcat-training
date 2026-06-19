import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  useLanguage();

  return (
    <footer className="bg-brand-900 text-white py-16 border-t-8 border-accent-500">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Logo Section */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-4 mb-6">
            <img
              src="/logo.svg"
              alt="شركة نفط للتموين"
              className="w-16 h-16 bg-white p-1 rounded-full shadow-md"
            />
            <div>
              <h2 className="text-2xl font-black">شركة نفط للتموين</h2>
              <p className="text-accent-500 font-bold">حقول مواني النفطية</p>
            </div>
          </div>
          <p className="text-brand-200 text-sm leading-relaxed max-w-md">
            نسعى دائماً لنكون الخيار الأول في تدريب وتأهيل الكوادر المتخصصة، نجمع بين الخبرة العملية والمعايير العالمية لنقدم تجربة تعليمية فريدة.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-lg mb-6 text-accent-500">روابط هامة</h4>
          <ul className="space-y-3 text-sm text-brand-200">
            <li><Link to="/about" className="hover:text-white">من نحن</Link></li>
            <li><Link to="/programs" className="hover:text-white">البرامج التدريبية</Link></li>
            <li><Link to="/trainers" className="hover:text-white">المدربون</Link></li>
            <li><Link to="/calendar" className="hover:text-white">التقويم</Link></li>
            <li><Link to="/news" className="hover:text-white">الأخبار</Link></li>
          </ul>
        </div>

        {/* Partners */}
        <div>
          <h4 className="font-black text-lg mb-6 text-accent-500">الشركاء</h4>
          <div className="grid grid-cols-2 gap-4 opacity-70 hover:opacity-100 transition-all">
            <div className="bg-white/10 h-14 rounded-lg flex items-center justify-center font-black text-xs">LOGO</div>
            <div className="bg-white/10 h-14 rounded-lg flex items-center justify-center font-black text-xs">LOGO</div>
            <div className="bg-white/10 h-14 rounded-lg flex items-center justify-center font-black text-xs">LOGO</div>
            <div className="bg-white/10 h-14 rounded-lg flex items-center justify-center font-black text-xs">LOGO</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/10 text-center text-xs text-brand-300">
        © 2026 شركة نفط للتموين - جميع الحقوق محفوظة | تصميم فريق تقنية المعلومات
      </div>
    </footer>
  );
}
