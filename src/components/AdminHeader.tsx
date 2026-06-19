import { useState } from 'react';

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
}

export default function AdminHeader({ title, subtitle }: AdminHeaderProps) {
  const [search, setSearch] = useState('');

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-brand-900">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:block relative">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="بحث..."
              className="w-64 px-4 py-2 pr-10 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
            />
            <svg className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
          </div>
          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center justify-center">
            <span className="text-lg">🔔</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-flame-500 rounded-full"></span>
          </button>
          {/* User */}
          <div className="flex items-center gap-2 ps-3 border-s border-slate-200">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-black text-sm">
              أ
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-bold text-slate-800">المسؤول</div>
              <div className="text-xs text-slate-500">admin@naft.ly</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}