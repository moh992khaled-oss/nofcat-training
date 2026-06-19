import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { isSupabaseConfigured } from '../../lib/supabase';

export default function LoginPage() {
  const { signIn } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@naft-co.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await signIn(email, password);
    if (result.error) {
      setError(result.error);
    } else {
      navigate('/admin');
    }
    setLoading(false);
  };

  const demoMode = !isSupabaseConfigured();

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-900 via-brand-700 to-brand-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img src="/logo.svg" alt="NAFT" className="w-20 h-20 rounded-full bg-white p-2 shadow-2xl" />
          </div>
          <h1 className="text-3xl font-black text-white mb-2">
            {lang === 'ar' ? 'لوحة التحكم' : 'Admin Panel'}
          </h1>
          <p className="text-cyan-200">
            {lang === 'ar' ? 'مركز التدريب والتأهيل المهني' : 'Professional Training Center'}
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {demoMode && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm">
              <div className="font-bold text-amber-800 mb-1">🎯 {lang === 'ar' ? 'وضع التجربة' : 'Demo Mode'}</div>
              <div className="text-amber-700">
                {lang === 'ar'
                  ? 'لم يتم تكوين Supabase. يتم استخدام بيانات تجريبية. ستدخل تلقائياً كمدير.'
                  : 'Supabase not configured. Using demo data. You will auto-login as admin.'}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 outline-none transition-all"
                placeholder="admin@naft-co.com"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {lang === 'ar' ? 'كلمة المرور' : 'Password'}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 outline-none transition-all"
                placeholder="••••••••"
                dir="ltr"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-xl shadow-lg shadow-brand-200 hover:shadow-xl hover:shadow-brand-300 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  {lang === 'ar' ? 'جاري الدخول...' : 'Signing in...'}
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  🔐 {lang === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
                </span>
              )}
            </button>

            <div className="flex items-center justify-between text-sm">
              <a href="#" className="text-brand-500 hover:text-brand-700 font-bold">
                {lang === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
              </a>
              <a href="/" className="text-slate-500 hover:text-slate-700 font-bold">
                {lang === 'ar' ? '← العودة للموقع' : '← Back to Site'}
              </a>
            </div>
          </form>
        </div>

        {/* Demo Credentials */}
        {demoMode && (
          <div className="mt-6 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white text-sm">
            <div className="font-bold mb-2">🔑 {lang === 'ar' ? 'بيانات الدخول التجريبية:' : 'Demo Credentials:'}</div>
            <div className="text-cyan-200" dir="ltr">
              <div>📧 admin@naft-co.com</div>
              <div>🔒 admin123</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}