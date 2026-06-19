import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

interface NewsItem {
  id: string;
  title_ar: string;
  title_en: string;
  excerpt_ar: string;
  excerpt_en: string;
  category: string;
  status: 'draft' | 'published' | 'scheduled';
  featured_image: string;
  published_at: string | null;
}

const sampleNews: NewsItem[] = [
  {
    id: '1', title_ar: 'إطلاق خطة تدريب 2026', title_en: 'Launching 2026 Training Plan',
    excerpt_ar: 'إطلاق الخطة التدريبية الشاملة لعام 2026م', excerpt_en: 'Launching the 2026 training plan',
    category: 'إعلانات', status: 'published',
    featured_image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500',
    published_at: '2026-02-15'
  },
  {
    id: '2', title_ar: 'تخريج دفعة HACCP', title_en: 'HACCP Graduation',
    excerpt_ar: 'تخريج 50 متدرباً في سلامة الغذاء', excerpt_en: '50 trainees graduated',
    category: 'فعاليات', status: 'published',
    featured_image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500',
    published_at: '2026-01-20'
  },
];

export default function NewsManagementPage() {
  const { lang } = useLanguage();
  const [items, setItems] = useState<NewsItem[]>(sampleNews);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [form, setForm] = useState({
    title_ar: '', title_en: '', excerpt_ar: '', excerpt_en: '',
    category: 'general', status: 'draft' as 'draft' | 'published' | 'scheduled',
    featured_image: '',
  });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setItems(items.map(i => i.id === editing.id ? { ...i, ...form } : i));
    } else {
      setItems([...items, { id: Date.now().toString(), ...form, published_at: form.status === 'published' ? new Date().toISOString().split('T')[0] : null }]);
    }
    setShowModal(false);
    setEditing(null);
    setForm({ title_ar: '', title_en: '', excerpt_ar: '', excerpt_en: '', category: 'general', status: 'draft', featured_image: '' });
  };

  const remove = (id: string) => {
    if (confirm(lang === 'ar' ? 'حذف هذا المقال؟' : 'Delete this article?')) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة الأخبار' : 'News Management'} subtitle={`${items.length} ${lang === 'ar' ? 'مقال' : 'articles'}`}>
      <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100">
        <div className="flex gap-2">
          <select className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500">
            <option>{lang === 'ar' ? 'جميع الفئات' : 'All Categories'}</option>
            <option>{lang === 'ar' ? 'إعلانات' : 'Announcements'}</option>
            <option>{lang === 'ar' ? 'فعاليات' : 'Events'}</option>
            <option>{lang === 'ar' ? 'برامج' : 'Programs'}</option>
          </select>
          <input type="text" placeholder={lang === 'ar' ? '🔍 بحث...' : '🔍 Search...'} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
        </div>
        <button onClick={() => { setEditing(null); setShowModal(true); }} className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-lg shadow-md hover:shadow-lg">
          ➕ {lang === 'ar' ? 'مقال جديد' : 'New Article'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-right px-4 py-3 font-black">#</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'المقال' : 'Article'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الفئة' : 'Category'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'التاريخ' : 'Date'}</th>
                <th className="text-right px-4 py-3 font-black">{lang === 'ar' ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} className="border-b hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={item.featured_image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                      <div>
                        <div className="font-bold text-slate-800 line-clamp-1">{lang === 'ar' ? item.title_ar : item.title_en}</div>
                        <div className="text-xs text-slate-500 line-clamp-1">{lang === 'ar' ? item.excerpt_ar : item.excerpt_en}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="px-2 py-1 bg-brand-50 text-brand-500 rounded text-xs font-bold">{item.category}</span></td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      item.status === 'published' ? 'bg-emerald-100 text-emerald-700' :
                      item.status === 'scheduled' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {item.status === 'published' ? (lang === 'ar' ? 'منشور' : 'Published') :
                       item.status === 'scheduled' ? (lang === 'ar' ? 'مجدول' : 'Scheduled') :
                       (lang === 'ar' ? 'مسودة' : 'Draft')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{item.published_at || '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => { setEditing(item); setForm({ ...item }); setShowModal(true); }} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded">✏️</button>
                      <button onClick={() => remove(item.id)} className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white sticky top-0">
              <h3 className="text-xl font-black">{editing ? (lang === 'ar' ? '✏️ تعديل المقال' : '✏️ Edit Article') : (lang === 'ar' ? '➕ مقال جديد' : '➕ New Article')}</h3>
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
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'المقتطف' : 'Excerpt'}</label>
                <textarea rows={2} value={form.excerpt_ar} onChange={e => setForm({...form, excerpt_ar: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none"></textarea>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الفئة' : 'Category'}</label>
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg">
                    <option value="general">{lang === 'ar' ? 'عام' : 'General'}</option>
                    <option value="إعلانات">{lang === 'ar' ? 'إعلانات' : 'Announcements'}</option>
                    <option value="فعاليات">{lang === 'ar' ? 'فعاليات' : 'Events'}</option>
                    <option value="برامج">{lang === 'ar' ? 'برامج' : 'Programs'}</option>
                    <option value="شراكات">{lang === 'ar' ? 'شراكات' : 'Partnerships'}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'الحالة' : 'Status'}</label>
                  <select value={form.status} onChange={e => setForm({...form, status: e.target.value as any})} className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg">
                    <option value="draft">{lang === 'ar' ? 'مسودة' : 'Draft'}</option>
                    <option value="published">{lang === 'ar' ? 'منشور' : 'Published'}</option>
                    <option value="scheduled">{lang === 'ar' ? 'مجدول' : 'Scheduled'}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{lang === 'ar' ? 'رابط الصورة' : 'Image URL'}</label>
                <input type="url" value={form.featured_image} onChange={e => setForm({...form, featured_image: e.target.value})} placeholder="https://..." dir="ltr" className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none" />
              </div>
              <div className="flex gap-2 pt-4">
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