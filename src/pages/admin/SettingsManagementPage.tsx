import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

export default function SettingsManagementPage() {
  const { lang } = useLanguage();
  const [tab, setTab] = useState<'general' | 'contact' | 'social' | 'map' | 'seo' | 'theme'>('general');
  const [settings, setSettings] = useState({
    siteName: 'شركة نفط للتموين',
    siteNameEn: 'NAFT Catering',
    siteDescription: 'حقول مواني النفطية - مركز تدريب معتمد',
    siteDescriptionEn: 'Oil Ports Fields - Certified Training Center',
    logo: '/logo.svg',
    primaryColor: '#0B4D9B',
    secondaryColor: '#F28C38',
    phone: '+966138000000',
    whatsapp: '+966500000000',
    email: 'training@naft-co.com',
    address: 'عين زارة - السدرة - خلف ملكية المول',
    facebook: 'https://facebook.com/naft',
    twitter: 'https://twitter.com/naft',
    linkedin: 'https://linkedin.com/company/naft',
    youtube: 'https://youtube.com/@naft',
    instagram: 'https://instagram.com/naft',
    mapEmbed: '<iframe src="https://www.google.com/maps/embed?pb=..." width="100%" height="400"></iframe>',
    seoTitle: 'شركة نفط للتموين - مركز تدريب معتمد',
    seoDescription: 'برامج تدريبية احترافية في المجالات الفنية والإدارية والتقنية',
    seoKeywords: 'تدريب, شركة نفط, حقول مواني النفطية, دورات تدريبية',
  });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    alert(lang === 'ar' ? '✅ تم حفظ الإعدادات بنجاح!' : '✅ Settings saved successfully!');
  };

  const tabs = [
    { id: 'general', icon: '⚙️', ar: 'إعدادات عامة', en: 'General' },
    { id: 'contact', icon: '📞', ar: 'التواصل', en: 'Contact' },
    { id: 'social', icon: '🌐', ar: 'وسائل التواصل', en: 'Social Media' },
    { id: 'map', icon: '🗺️', ar: 'الخريطة', en: 'Map' },
    { id: 'seo', icon: '🔍', ar: 'SEO', en: 'SEO' },
    { id: 'theme', icon: '🎨', ar: 'الألوان', en: 'Theme' },
  ];

  return (
    <AdminLayout title={lang === 'ar' ? 'إعدادات الموقع' : 'Site Settings'} subtitle={lang === 'ar' ? 'تخصيص كامل للموقع' : 'Full site customization'}>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="flex border-b overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`px-5 py-3 text-sm font-bold whitespace-nowrap transition-all ${
                tab === t.id ? 'bg-brand-500 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {t.icon} {lang === 'ar' ? t.ar : t.en}
            </button>
          ))}
        </div>
        <form onSubmit={save} className="p-6 space-y-4">
          {tab === 'general' && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'اسم الموقع بالعربية *' : 'Site Name (AR) *'}</label>
                  <input type="text" required value={settings.siteName} onChange={e => setSettings({...settings, siteName: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'اسم الموقع بالإنجليزية *' : 'Site Name (EN) *'}</label>
                  <input type="text" required value={settings.siteNameEn} onChange={e => setSettings({...settings, siteNameEn: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الوصف بالعربية' : 'Description (AR)'}</label>
                <textarea rows={2} value={settings.siteDescription} onChange={e => setSettings({...settings, siteDescription: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none"></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'رابط الشعار' : 'Logo URL'}</label>
                <input type="url" value={settings.logo} onChange={e => setSettings({...settings, logo: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
            </>
          )}
          {tab === 'contact' && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">📞 {lang === 'ar' ? 'رقم الهاتف' : 'Phone'}</label>
                  <input type="tel" value={settings.phone} onChange={e => setSettings({...settings, phone: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">💬 {lang === 'ar' ? 'رقم WhatsApp' : 'WhatsApp'}</label>
                  <input type="tel" value={settings.whatsapp} onChange={e => setSettings({...settings, whatsapp: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">📧 {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</label>
                <input type="email" value={settings.email} onChange={e => setSettings({...settings, email: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">📍 {lang === 'ar' ? 'العنوان' : 'Address'}</label>
                <input type="text" value={settings.address} onChange={e => setSettings({...settings, address: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
            </>
          )}
          {tab === 'social' && (
            <div className="grid sm:grid-cols-2 gap-4">
              {['facebook', 'twitter', 'linkedin', 'youtube', 'instagram'].map(s => (
                <div key={s}>
                  <label className="block text-sm font-bold mb-1 capitalize">{s}</label>
                  <input type="url" value={(settings as any)[s]} onChange={e => setSettings({...settings, [s]: e.target.value})} dir="ltr" placeholder={`https://${s}.com/...`} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
              ))}
            </div>
          )}
          {tab === 'map' && (
            <>
              <div>
                <label className="block text-sm font-bold mb-1">🗺️ {lang === 'ar' ? 'كود Google Maps (iframe)' : 'Google Maps iframe Code'}</label>
                <textarea rows={6} value={settings.mapEmbed} onChange={e => setSettings({...settings, mapEmbed: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none font-mono text-xs"></textarea>
                <p className="text-xs text-slate-500 mt-1">{lang === 'ar' ? 'احصل على الكود من Google Maps → مشاركة → تضمين الخريطة' : 'Get code from Google Maps → Share → Embed'}</p>
              </div>
              <div className="border-2 border-dashed border-slate-200 rounded-xl overflow-hidden h-64 flex items-center justify-center text-slate-400">
                [{lang === 'ar' ? 'معاينة الخريطة' : 'Map Preview'}]
              </div>
            </>
          )}
          {tab === 'seo' && (
            <>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'عنوان SEO' : 'SEO Title'}</label>
                <input type="text" value={settings.seoTitle} onChange={e => setSettings({...settings, seoTitle: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'وصف SEO' : 'SEO Description'}</label>
                <textarea rows={3} value={settings.seoDescription} onChange={e => setSettings({...settings, seoDescription: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none"></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'كلمات مفتاحية' : 'Keywords'}</label>
                <input type="text" value={settings.seoKeywords} onChange={e => setSettings({...settings, seoKeywords: e.target.value})} placeholder="كلمة1, كلمة2, كلمة3" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
            </>
          )}
          {tab === 'theme' && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2">{lang === 'ar' ? 'اللون الأساسي' : 'Primary Color'}</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={settings.primaryColor} onChange={e => setSettings({...settings, primaryColor: e.target.value})} className="w-16 h-12 rounded cursor-pointer" />
                  <input type="text" value={settings.primaryColor} onChange={e => setSettings({...settings, primaryColor: e.target.value})} className="flex-1 px-3 py-2 border-2 border-slate-200 rounded-lg" dir="ltr" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">{lang === 'ar' ? 'اللون الثانوي' : 'Secondary Color'}</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={settings.secondaryColor} onChange={e => setSettings({...settings, secondaryColor: e.target.value})} className="w-16 h-12 rounded cursor-pointer" />
                  <input type="text" value={settings.secondaryColor} onChange={e => setSettings({...settings, secondaryColor: e.target.value})} className="flex-1 px-3 py-2 border-2 border-slate-200 rounded-lg" dir="ltr" />
                </div>
              </div>
              <div className="sm:col-span-2 p-6 border-2 border-dashed border-slate-200 rounded-xl">
                <div className="text-sm font-bold mb-3">{lang === 'ar' ? 'معاينة:' : 'Preview:'}</div>
                <div className="flex gap-2">
                  <button type="button" className="px-6 py-3 rounded-lg text-white font-bold" style={{ background: settings.primaryColor }}>{lang === 'ar' ? 'زر أساسي' : 'Primary Button'}</button>
                  <button type="button" className="px-6 py-3 rounded-lg text-white font-bold" style={{ background: settings.secondaryColor }}>{lang === 'ar' ? 'زر ثانوي' : 'Secondary Button'}</button>
                </div>
              </div>
            </div>
          )}
          <div className="pt-4 border-t flex gap-3">
            <button type="submit" className="px-8 py-3 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-lg hover:shadow-xl transition-all">
              💾 {lang === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
            </button>
            <button type="button" className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg">
              ↺ {lang === 'ar' ? 'استعادة الافتراضي' : 'Reset'}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}