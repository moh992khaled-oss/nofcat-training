import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

interface Page {
  id: number;
  title_ar: string;
  title_en: string;
  slug: string;
  status: 'draft' | 'published' | 'scheduled';
  content_ar: string;
  meta_description: string;
}

const samplePages: Page[] = [
  { id: 1, title_ar: 'الرئيسية', title_en: 'Home', slug: 'home', status: 'published', content_ar: '...', meta_description: 'الصفحة الرئيسية' },
  { id: 2, title_ar: 'من نحن', title_en: 'About Us', slug: 'about', status: 'published', content_ar: '...', meta_description: 'نبذة عن الشركة' },
  { id: 3, title_ar: 'اتصل بنا', title_en: 'Contact', slug: 'contact', status: 'published', content_ar: '...', meta_description: 'تواصل معنا' },
  { id: 4, title_ar: 'الخصوصية', title_en: 'Privacy', slug: 'privacy', status: 'draft', content_ar: '...', meta_description: 'سياسة الخصوصية' },
];

export default function PagesManagementPage() {
  const { lang } = useLanguage();
  const [pages, setPages] = useState<Page[]>(samplePages);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Page | null>(null);
  const [form, setForm] = useState({
    title_ar: '', title_en: '', slug: '', status: 'draft' as Page['status'],
    content_ar: '', meta_description: '',
  });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setPages(pages.map(p => p.id === editing.id ? { ...p, ...form } : p));
    } else {
      setPages([...pages, { id: Date.now(), ...form }]);
    }
    setShowModal(false);
    setEditing(null);
    setForm({ title_ar: '', title_en: '', slug: '', status: 'draft', content_ar: '', meta_description: '' });
  };

  const remove = (id: number) => {
    if (confirm(lang === 'ar' ? 'حذف هذه الصفحة؟' : 'Delete this page?')) {
      setPages(pages.filter(p => p.id !== id));
    }
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة الصفحات' : 'Pages Management'} subtitle={`${pages.length} ${lang === 'ar' ? 'صفحة' : 'pages'}`}>
      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <input type="text" placeholder={lang === 'ar' ? '🔍 بحث في الصفحات...' : '🔍 Search pages...'} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
        <button onClick={() => { setEditing(null); setShowModal(true); }} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md">
          ➕ {lang === 'ar' ? 'صفحة جديدة' : 'New Page'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pages.map(page => (
          <div key={page.id} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="text-3xl">📄</div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                page.status === 'published' ? 'bg-emerald-100 text-emerald-700' :
                page.status === 'scheduled' ? 'bg-amber-100 text-amber-700' :
                'bg-slate-100 text-slate-600'
              }`}>
                {page.status === 'published' ? (lang === 'ar' ? 'منشور' : 'Published') :
                 page.status === 'scheduled' ? (lang === 'ar' ? 'مجدول' : 'Scheduled') :
                 (lang === 'ar' ? 'مسودة' : 'Draft')}
              </span>
            </div>
            <h3 className="font-black text-lg text-slate-800 mb-1">{lang === 'ar' ? page.title_ar : page.title_en}</h3>
            <code className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded mb-3 inline-block">/{page.slug}</code>
            <p className="text-xs text-slate-500 mb-4 line-clamp-2">{page.meta_description}</p>
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-brand-50 hover:bg-brand-100 text-brand-500 text-xs font-bold rounded-lg">
                👁️ {lang === 'ar' ? 'معاينة' : 'Preview'}
              </button>
              <button onClick={() => { setEditing(page); setForm(page); setShowModal(true); }} className="px-3 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg">✏️</button>
              <button onClick={() => remove(page.id)} className="px-3 py-2 bg-red-50 text-red-600 text-xs font-bold rounded-lg">🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white sticky top-0 z-10">
              <h3 className="text-xl font-black">{editing ? (lang === 'ar' ? '✏️ تعديل الصفحة' : '✏️ Edit Page') : (lang === 'ar' ? '➕ صفحة جديدة' : '➕ New Page')}</h3>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'العنوان بالعربية *' : 'Title (AR) *'}</label>
                  <input type="text" required value={form.title_ar} onChange={e => setForm({...form, title_ar: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'العنوان بالإنجليزية *' : 'Title (EN) *'}</label>
                  <input type="text" required value={form.title_en} onChange={e => setForm({...form, title_en: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الرابط (Slug) *' : 'URL Slug *'}</label>
                  <input type="text" required value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} placeholder="page-url" dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الحالة' : 'Status'}</label>
                  <select value={form.status} onChange={e => setForm({...form, status: e.target.value as any})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none">
                    <option value="draft">{lang === 'ar' ? 'مسودة' : 'Draft'}</option>
                    <option value="published">{lang === 'ar' ? 'منشور' : 'Published'}</option>
                    <option value="scheduled">{lang === 'ar' ? 'مجدول' : 'Scheduled'}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الوصف التعريفي (SEO)' : 'Meta Description (SEO)'}</label>
                <textarea rows={2} value={form.meta_description} onChange={e => setForm({...form, meta_description: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none"></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'المحتوى (محرر متقدم)' : 'Content (Advanced Editor)'}</label>
                <div className="border-2 border-slate-200 rounded-lg overflow-hidden">
                  <div className="bg-slate-50 border-b px-3 py-2 flex gap-1 text-sm">
                    {['B', 'I', 'U', 'H1', 'H2', '•', '🔗', '🖼️', '📋'].map((tool, i) => (
                      <button key={i} type="button" className="w-8 h-8 hover:bg-slate-200 rounded font-bold">{tool}</button>
                    ))}
                  </div>
                  <textarea rows={10} value={form.content_ar} onChange={e => setForm({...form, content_ar: e.target.value})} className="w-full px-3 py-2 outline-none resize-none" placeholder={lang === 'ar' ? 'اكتب المحتوى هنا...' : 'Write content here...'}></textarea>
                </div>
              </div>
              <div className="flex gap-2 pt-4 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-slate-100 font-bold rounded-lg">{lang === 'ar' ? 'إلغاء' : 'Cancel'}</button>
                <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-bold rounded-lg">{lang === 'ar' ? 'حفظ' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}