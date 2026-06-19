import { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';

export default function AdminSettings() {
  const [tab, setTab] = useState<'general' | 'contact' | 'map' | 'social'>('general');
  const [settings, setSettings] = useState({
    siteName: 'مركز التدريب والتأهيل المهني',
    siteDesc: 'شركة رائدة في خدمات التموين النفطي',
    phone: '+966 13 800 0000',
    whatsapp: '+966500000000',
    email: 'training@naft.ly',
    address: 'عين زارة - السدرة - خلف ملكية المول',
    mapEmbed: '<iframe src="https://www.google.com/maps/embed?pb=..." width="100%" height="400"></iframe>',
    facebook: 'https://facebook.com/naft',
    twitter: 'https://twitter.com/naft',
    linkedin: 'https://linkedin.com/company/naft',
    youtube: 'https://youtube.com/@naft',
    instagram: 'https://instagram.com/naft',
  });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    alert('تم حفظ الإعدادات بنجاح!');
  };

  const tabs = [
    { id: 'general', icon: '⚙️', label: 'إعدادات عامة' },
    { id: 'contact', icon: '📞', label: 'معلومات التواصل' },
    { id: 'map', icon: '🗺️', label: 'الخريطة' },
    { id: 'social', icon: '🌐', label: 'التواصل الاجتماعي' },
  ];

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <AdminSidebar />
      <main className="flex-1">
        <AdminHeader title="إعدادات الموقع" subtitle="تخصيص الموقع بالكامل" />
        <div className="p-6">
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="flex border-b overflow-x-auto">
              {tabs.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as any)}
                  className={`px-6 py-4 text-sm font-bold whitespace-nowrap transition-all ${
                    tab === t.id ? 'bg-brand-500 text-white' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              {tab === 'general' && (
                <>
                  <div>
                    <label className="block text-sm font-bold mb-1">اسم الموقع</label>
                    <input type="text" value={settings.siteName} onChange={e => setSettings({...settings, siteName: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">وصف الموقع</label>
                    <textarea value={settings.siteDesc} onChange={e => setSettings({...settings, siteDesc: e.target.value})} rows={3} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none"></textarea>
                  </div>
                </>
              )}
              {tab === 'contact' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-1">📞 رقم الهاتف</label>
                      <input type="text" value={settings.phone} onChange={e => setSettings({...settings, phone: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-1">💬 رقم WhatsApp</label>
                      <input type="text" value={settings.whatsapp} onChange={e => setSettings({...settings, whatsapp: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">📧 البريد الإلكتروني</label>
                    <input type="email" value={settings.email} onChange={e => setSettings({...settings, email: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">📍 العنوان</label>
                    <input type="text" value={settings.address} onChange={e => setSettings({...settings, address: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  </div>
                </>
              )}
              {tab === 'map' && (
                <>
                  <div>
                    <label className="block text-sm font-bold mb-1">🗺️ كود خريطة Google Maps (iframe)</label>
                    <textarea value={settings.mapEmbed} onChange={e => setSettings({...settings, mapEmbed: e.target.value})} rows={6} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none font-mono text-xs"></textarea>
                    <p className="text-xs text-slate-500 mt-1">يمكنك الحصول على الكود من Google Maps → مشاركة → تضمين الخريطة</p>
                  </div>
                  <div className="border-2 border-dashed border-slate-200 rounded-xl overflow-hidden h-64 flex items-center justify-center text-slate-400">
                    [معاينة الخريطة]
                  </div>
                </>
              )}
              {tab === 'social' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-1">Facebook</label>
                    <input type="url" value={settings.facebook} onChange={e => setSettings({...settings, facebook: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">Twitter / X</label>
                    <input type="url" value={settings.twitter} onChange={e => setSettings({...settings, twitter: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">LinkedIn</label>
                    <input type="url" value={settings.linkedin} onChange={e => setSettings({...settings, linkedin: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">YouTube</label>
                    <input type="url" value={settings.youtube} onChange={e => setSettings({...settings, youtube: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-bold mb-1">Instagram</label>
                    <input type="url" value={settings.instagram} onChange={e => setSettings({...settings, instagram: e.target.value})} dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                  </div>
                </div>
              )}
              <div className="pt-4 border-t">
                <button type="submit" className="px-6 py-3 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">💾 حفظ الإعدادات</button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}