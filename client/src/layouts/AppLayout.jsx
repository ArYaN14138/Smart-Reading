import { Outlet, useLocation } from 'react-router-dom';
import { BookOpenText, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function AppLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isReaderRoute = location.pathname.startsWith('/reader/');

  if (isReaderRoute) {
    return (
      <div className="min-h-screen bg-[#ebe1d2] text-ink transition-colors dark:bg-[#111111] dark:text-stone-100">
        <main className="min-h-screen">
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(199,172,128,0.22),_transparent_35%),linear-gradient(180deg,_#f7f3ea_0%,_#efe6d7_100%)] text-ink transition-colors dark:bg-[radial-gradient(circle_at_top,_rgba(95,78,49,0.18),_transparent_30%),linear-gradient(180deg,_#121212_0%,_#191816_100%)] dark:text-stone-100">
      <header className="border-b border-stone-300/70 bg-white/60 backdrop-blur dark:border-stone-800 dark:bg-stone-950/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-stone-900 p-2 text-white shadow-paper dark:bg-stone-100 dark:text-stone-950">
              <BookOpenText className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-xl tracking-tight">Smart PDF Reader</p>
              <p className="text-sm text-stone-600 dark:text-stone-400">Reader workspace</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs text-stone-600 dark:text-stone-400">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
