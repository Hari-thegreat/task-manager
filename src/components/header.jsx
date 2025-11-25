import React from 'react';

export default function Header({ userEmail }) {
  const initials = (userEmail || '?')[0]?.toUpperCase() || '?';
  return (
    <header className="flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Workspace</p>
        <h1 className="text-3xl md:text-4xl font-poppins font-bold text-slate-900 mt-1">Task Manager</h1>
        <p className="text-slate-500 mt-1">A calm, elegant surface for your most important work.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 justify-end">
        <button
          type="button"
          className="btn-soft"
          onClick={() => console.log('Sending mock summary email...')}
        >
          Send daily digest
        </button>
        <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/80 shadow-soft-lg border border-white/60">
          <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 font-semibold flex items-center justify-center">
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">{userEmail}</p>
            <p className="text-xs text-slate-500">Premium workspace</p>
          </div>
        </div>
        <button
          onClick={() => { sessionStorage.removeItem('user'); window.location.reload(); }}
          className="btn-ghost"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
