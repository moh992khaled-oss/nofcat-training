import { useState } from 'react';
import AdminLayout from '../../admin/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

interface Message {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  created_at: string;
}

const initialMessages: Message[] = [
  { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', phone: '+966501111111', subject: 'استفسار عن دورة', message: 'أرغب بمعرفة مواعيد دورة Power BI', status: 'new', created_at: '2026-02-15 10:30' },
  { id: 2, name: 'فاطمة علي', email: 'fatima@example.com', phone: '+966502222222', subject: 'شهادة', message: 'كيف أحصل على شهادة إتمام؟', status: 'read', created_at: '2026-02-14 14:20' },
  { id: 3, name: 'خالد العتيبي', email: 'khalid@example.com', phone: '+966503333333', subject: 'تسجيل', message: 'هل التسجيل متاح الآن؟', status: 'replied', created_at: '2026-02-13 09:15' },
];

export default function MessagesPage() {
  const { lang } = useLanguage();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [selected, setSelected] = useState<Message | null>(null);
  const [reply, setReply] = useState('');

  const replyTo = () => {
    if (selected && reply) {
      setMessages(messages.map(m => m.id === selected.id ? { ...m, status: 'replied' } : m));
      alert(lang === 'ar' ? 'تم إرسال الرد بنجاح!' : 'Reply sent successfully!');
      setSelected(null);
      setReply('');
    }
  };

  const markRead = (id: number) => {
    setMessages(messages.map(m => m.id === id ? { ...m, status: 'read' } : m));
  };

  return (
    <AdminLayout title={lang === 'ar' ? 'الرسائل' : 'Messages'} subtitle={`${messages.filter(m => m.status === 'new').length} ${lang === 'ar' ? 'رسالة جديدة' : 'new'}`}>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="grid md:grid-cols-3 divide-x divide-slate-100">
          {/* Messages List */}
          <div className="md:col-span-1 border-r border-slate-100 max-h-[600px] overflow-y-auto">
            {messages.map(m => (
              <button
                key={m.id}
                onClick={() => { setSelected(m); if (m.status === 'new') markRead(m.id); }}
                className={`w-full text-right p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors ${selected?.id === m.id ? 'bg-brand-50' : ''} ${m.status === 'new' ? 'bg-amber-50/50' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-white flex-shrink-0 ${m.status === 'new' ? 'bg-amber-500' : 'bg-brand-500'}`}>
                    {m.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-bold text-slate-800 text-sm truncate">{m.name}</div>
                      {m.status === 'new' && <span className="w-2 h-2 bg-amber-500 rounded-full"></span>}
                    </div>
                    <div className="text-xs text-slate-500 truncate">{m.subject}</div>
                    <div className="text-xs text-slate-400 mt-1">{m.created_at}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Message Detail */}
          <div className="md:col-span-2 p-6">
            {selected ? (
              <div>
                <div className="flex items-start justify-between mb-6 pb-4 border-b">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-black text-xl">
                      {selected.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-black text-lg text-slate-800">{selected.name}</div>
                      <div className="text-sm text-slate-500">{selected.email}</div>
                      <div className="text-xs text-slate-400">{selected.phone}</div>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    selected.status === 'new' ? 'bg-amber-100 text-amber-700' :
                    selected.status === 'replied' ? 'bg-emerald-100 text-emerald-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {selected.status === 'new' ? (lang === 'ar' ? 'جديد' : 'New') :
                     selected.status === 'replied' ? (lang === 'ar' ? 'تم الرد' : 'Replied') :
                     (lang === 'ar' ? 'مقروء' : 'Read')}
                  </span>
                </div>
                <div className="mb-4">
                  <div className="text-xs font-bold text-slate-500 mb-1">{lang === 'ar' ? 'الموضوع:' : 'Subject:'}</div>
                  <div className="font-bold text-slate-800">{selected.subject}</div>
                </div>
                <div className="mb-6">
                  <div className="text-xs font-bold text-slate-500 mb-1">{lang === 'ar' ? 'الرسالة:' : 'Message:'}</div>
                  <div className="p-4 bg-slate-50 rounded-xl text-slate-700">{selected.message}</div>
                </div>
                {selected.status !== 'replied' && (
                  <div className="border-t pt-4">
                    <div className="text-xs font-bold text-slate-500 mb-2">{lang === 'ar' ? 'الرد:' : 'Reply:'}</div>
                    <textarea
                      rows={4}
                      value={reply}
                      onChange={e => setReply(e.target.value)}
                      placeholder={lang === 'ar' ? 'اكتب ردك هنا...' : 'Write your reply...'}
                      className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-brand-500 outline-none resize-none mb-3"
                    ></textarea>
                    <button
                      onClick={replyTo}
                      className="px-6 py-2.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-bold rounded-lg"
                    >
                      ✉️ {lang === 'ar' ? 'إرسال الرد' : 'Send Reply'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 py-20">
                <div className="text-center">
                  <div className="text-6xl mb-3">✉️</div>
                  <p>{lang === 'ar' ? 'اختر رسالة لعرضها' : 'Select a message to view'}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}