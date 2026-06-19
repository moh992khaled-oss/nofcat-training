import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import PageHeader from '../components/PageHeader';
import { gallery } from '../data/siteData';

export default function GalleryPage() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const [lightbox, setLightbox] = useState<typeof gallery[0] | null>(null);

  const filtered = filter === 'all' ? gallery : gallery.filter(g => g.type === filter);

  return (
    <div>
      <PageHeader
        title={lang === 'ar' ? 'معرض الصور والفيديو' : 'Gallery'}
        subtitle={lang === 'ar' ? 'لحظات من فعالياتنا ودوراتنا التدريبية' : 'Moments from our events and training courses'}
        breadcrumb={[{ ar: 'المعرض', en: 'Gallery' }]}
      />

      {/* Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-2">
          {[
            { id: 'all', ar: 'الكل' },
            { id: 'image', ar: 'صور' },
            { id: 'video', ar: 'فيديو' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className={`px-5 py-2 rounded-full font-black text-sm transition-all ${
                filter === f.id ? 'bg-brand-500 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.ar}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map(item => (
              <div
                key={item.id}
                onClick={() => setLightbox(item)}
                className="group relative aspect-video rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:shadow-2xl transition-all"
              >
                <img src={item.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.title.ar} />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 to-transparent"></div>
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center text-2xl shadow-xl">▶</div>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-black text-lg">{lang === 'ar' ? item.title.ar : item.title.en}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white text-3xl">✕</button>
          <div className="max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <img src={lightbox.url} className="w-full rounded-2xl" alt={lightbox.title.ar} />
            <h3 className="text-white text-xl font-black mt-4 text-center">{lang === 'ar' ? lightbox.title.ar : lightbox.title.en}</h3>
          </div>
        </div>
      )}
    </div>
  );
}