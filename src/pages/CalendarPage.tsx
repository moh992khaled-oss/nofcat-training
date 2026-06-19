import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { calendarEvents } from '../data/siteData';

export default function CalendarPage() {
  const { lang } = useLanguage();
  const [selectedEvent, setSelectedEvent] = useState<typeof calendarEvents[0] | null>(null);

  const monthNames = {
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  };

  const upcomingEvents = [...calendarEvents]
    .filter(e => new Date(e.date) >= new Date('2026-01-01'))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 8);

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-l from-brand-500 to-brand-700 py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-black mb-4">{lang === 'ar' ? 'التقويم التدريبي' : 'Training Calendar'}</h1>
          <p className="text-accent-400 text-lg font-bold">
            {lang === 'ar' ? 'جدول الدورات السنوي ومواعيد الحجز' : 'Annual schedule and booking dates'}
          </p>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="azaad-title text-4xl mb-12">{lang === 'ar' ? 'الدورات القادمة' : 'Upcoming Events'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingEvents.map(event => {
              const d = new Date(event.date);
              const statusColor = event.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700';
              const statusText = event.status === 'open' ? (lang === 'ar' ? 'متاح' : 'Open') : (lang === 'ar' ? 'قريباً' : 'Soon');
              return (
                <button
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                  className="text-right flex items-center gap-4 bg-white p-5 rounded-2xl border-r-4 border-brand-500 hover:shadow-2xl transition-all"
                >
                  <div className="bg-gradient-to-br from-brand-500 to-brand-700 w-20 h-20 rounded-2xl flex flex-col items-center justify-center text-white shadow-lg flex-shrink-0">
                    <div className="text-2xl font-black">{d.getDate()}</div>
                    <div className="text-[10px] font-bold uppercase">{monthNames[lang][d.getMonth()].slice(0, 3)}</div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-slate-800 mb-1">{lang === 'ar' ? event.titleAr : event.titleEn}</h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span>⏰ {event.time}</span>
                      <span>📍 {event.location}</span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${statusColor}`}>{statusText}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Event Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm" onClick={() => setSelectedEvent(null)}>
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white relative">
              <button onClick={() => setSelectedEvent(null)} className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center">✕</button>
              <h3 className="text-2xl font-black">{lang === 'ar' ? selectedEvent.titleAr : selectedEvent.titleEn}</h3>
            </div>
            <div className="p-6 space-y-3">
              <p className="text-slate-600">📅 {new Date(selectedEvent.date).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', { dateStyle: 'full' })}</p>
              <p className="text-slate-600">⏰ {selectedEvent.time}</p>
              <p className="text-slate-600">📍 {selectedEvent.location}</p>
              <button className="w-full bg-brand-500 text-white py-3 rounded-xl font-black mt-4">
                {lang === 'ar' ? 'احجز مقعدي' : 'Book My Seat'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
