import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { Layers } from 'lucide-react';
import '@/styles/index.css';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <span className="font-semibold tracking-tight">Vaadin Hilla Template</span>
          </div>
          <span className="rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300">
            Hilla 25.4 · React 19
          </span>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-10">
        <Suspense
          fallback={<div className="py-12 text-center text-sm text-slate-500">Loading…</div>}
        >
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
