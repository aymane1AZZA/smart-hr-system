import { NavLink } from 'react-router-dom';
import { navItems } from '../../lib/routes';
import { Activity, Briefcase, Building, Code2, Cpu, Home, Layers, LogIn, Monitor, Users } from 'lucide-react';

const iconMap: Record<string, typeof Home> = {
  Home,
  Users,
  Building,
  Briefcase,
  Activity,
  LogIn,
  Monitor,
  Cpu,
  Code2,
  Layers
};

const Sidebar = ({ open }: { open: boolean }) => {
  return (
    <aside className={`transition-all duration-300 ease-in-out bg-slate-900/90 border-r border-white/10 ${open ? 'w-72' : 'w-20'} overflow-hidden`}> 
      <div className="h-full flex flex-col justify-between py-6">
        <div className="px-4">
          <div className="mb-8 flex items-center gap-3 px-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 text-slate-950 shadow-glow">
              <span className="text-lg font-semibold">SH</span>
            </div>
            <div className={`transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'} overflow-hidden`}>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">SmartHR</p>
              <p className="text-xs text-slate-500">Enterprise Suite</p>
            </div>
          </div>
          {navItems.map((group) => (
            <div key={group.section} className="mb-8 px-2">
              <p className={`mb-3 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 ${open ? 'opacity-100' : 'opacity-0'}`}>
                {group.section}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = iconMap[item.icon] || Home;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-3xl px-3 py-3 text-sm font-medium transition duration-200 ${
                          isActive ? 'bg-slate-800 text-white shadow-soft' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`
                      }
                    >
                      <Icon className="h-5 w-5" />
                      <span className={`transition-all duration-300 ${open ? 'max-w-full opacity-100' : 'max-w-0 opacity-0'}`}>
                        {item.label}
                      </span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="px-4">
          <div className="rounded-3xl bg-slate-800/80 p-4 text-slate-300 shadow-soft">
            <p className={`text-xs uppercase tracking-[0.25em] text-slate-500 ${open ? 'block' : 'hidden'}`}>System Summary</p>
            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl bg-slate-900/80 p-3">
                <p className="text-sm text-slate-400">API Status</p>
                <p className="text-lg font-semibold text-emerald-300">Online</p>
              </div>
              <div className="rounded-2xl bg-slate-900/80 p-3">
                <p className="text-sm text-slate-400">Session</p>
                <p className="text-lg font-semibold text-slate-100">Secure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
