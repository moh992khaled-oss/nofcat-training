import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

interface MediaFile {
  id: number;
  filename: string;
  type: 'image' | 'pdf' | 'video' | 'document';
  size: string;
  url: string;
  thumbnail?: string;
  uploaded_by: string;
  uploaded_at: string;
}

const initialMedia: MediaFile[] = [
  { id: 1, filename: 'training-hero.jpg', type: 'image', size: '2.4 MB', url: '#', thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=300', uploaded_by: 'admin', uploaded_at: '2026-02-15' },
  { id: 2, filename: 'course-brochure.pdf', type: 'pdf', size: '1.2 MB', url: '#', uploaded_by: 'admin', uploaded_at: '2026-02-14' },
  { id: 3, filename: 'intro-video.mp4', type: 'video', size: '15.6 MB', url: '#', uploaded_by: 'editor', uploaded_at: '2026-02-13' },
  { id: 4, filename: 'logo-final.png', type: 'image', size: '450 KB', url: '#', thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=300', uploaded_by: 'admin', uploaded_at: '2026-02-10' },
];

const typeIcons = {
  image: '🖼️',
  pdf: '📄',
  video: '🎥',
  document: '📋',
};

const typeColors = {
  image: 'from-blue-500 to-cyan-500',
  pdf: 'from-red-500 to-rose-500',
  video: 'from-purple-500 to-pink-500',
  document: 'from-emerald-500 to-green-500',
};

export default function MediaPage() {
  const { lang } = useLanguage();
  const [files] = useState<MediaFile[]>(initialMedia);
  const [filter, setFilter] = useState<'all' | 'image' | 'pdf' | 'video' | 'document'>('all');
  const [dragging, setDragging] = useState(false);

  const filtered = filter === 'all' ? files : files.filter(f => f.type === filter);

  

  return (
    <AdminLayout title={lang === 'ar' ? 'إدارة الملفات' : 'Media Library'} subtitle={`${files.length} ${lang === 'ar' ? 'ملف' : 'files'}`}>
      {/* Upload Area */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); }}
        className={`bg-white rounded-2xl border-2 border-dashed p-8 mb-6 text-center transition-all ${
          dragging ? 'border-brand-500 bg-brand-50' : 'border-slate-300'
        }`}
      >
        <div className="text-5xl mb-3">📁</div>
        <h3 className="text-lg font-black text-slate-800 mb-2">
          {lang === 'ar' ? 'اسحب الملفات هنا أو' : 'Drag files here or'}
        </h3>
        <button className="px-6 py-3 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-black rounded-xl shadow-md">
          ⬆️ {lang === 'ar' ? 'اختر الملفات' : 'Browse Files'}
        </button>
        <p className="text-xs text-slate-500 mt-3">{lang === 'ar' ? 'PNG, JPG, PDF, MP4 حتى 50MB' : 'PNG, JPG, PDF, MP4 up to 50MB'}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'all', ar: 'الكل', icon: '✨' },
          { id: 'image', ar: 'صور', icon: '🖼️' },
          { id: 'pdf', ar: 'PDF', icon: '📄' },
          { id: 'video', ar: 'فيديو', icon: '🎥' },
          { id: 'document', ar: 'مستندات', icon: '📋' },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
              filter === f.id ? 'bg-brand-500 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {f.icon} {f.ar}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filtered.map(file => (
          <div key={file.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all group">
            <div className={`aspect-square bg-gradient-to-br ${typeColors[file.type]} flex items-center justify-center text-5xl relative overflow-hidden`}>
              {file.thumbnail ? (
                <img src={file.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={file.filename} />
              ) : (
                <span>{typeIcons[file.type]}</span>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-slate-700 hover:scale-110 transition-transform">👁️</button>
                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-slate-700 hover:scale-110 transition-transform">📥</button>
                <button className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">🗑️</button>
              </div>
            </div>
            <div className="p-3">
              <div className="font-bold text-xs text-slate-800 truncate">{file.filename}</div>
              <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                <span>{file.size}</span>
                <span>{file.uploaded_at}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}