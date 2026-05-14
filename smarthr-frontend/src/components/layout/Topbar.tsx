import { LogOut, Moon, SunMedium } from 'lucide-react';
import { getProfile, removeToken } from '../../lib/auth';

const Topbar = ({ onToggleSidebar }: { onToggleSidebar: () => void }) => {
  const profile = getProfile();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          onClick={onToggleSidebar}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900 text-slate-200 transition hover:bg-slate-800"
          aria-label="Toggle sidebar"
        >
          <span className="text-lg">☰</span>
        </button>
        <div className="flex-1 px-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-3 shadow-soft">
            <div className="flex items-center gap-3 text-slate-400">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span>Connected to SmartHR backend</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900 text-slate-200 transition hover:bg-slate-800">
            <Moon className="h-5 w-5" />
          </button>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900 text-slate-200 transition hover:bg-slate-800">
            <SunMedium className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 shadow-soft">
            <div className="h-10 w-10 rounded-2xl bg-violet-500/20 text-violet-200 grid place-items-center">S</div>
            <div className="hidden min-w-[160px] flex-col gap-0.5 sm:flex">
              <p className="text-sm font-semibold text-slate-100">{profile?.fullName ?? 'Utilisateur'}</p>
              <p className="text-xs text-slate-500">{profile?.username ?? 'admin'}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                removeToken();
                window.location.href = '/login';
              }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-800 text-slate-200 transition hover:bg-slate-700"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
