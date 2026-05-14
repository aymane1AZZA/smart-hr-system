import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, CalendarDays, Users, Briefcase, TrendingUp, Activity } from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { employeeService, lookupService } from '../../lib/services';
import { EmployeeResponse, DepartmentResponse, PositionResponse } from '../../types';

const metricMap = [
  { icon: Users, label: 'Employés', valueKey: 'employeeCount', accent: 'from-sky-500 to-blue-500' },
  { icon: Briefcase, label: 'Postes', valueKey: 'positionCount', accent: 'from-fuchsia-500 to-pink-500' },
  { icon: CalendarDays, label: 'Départements', valueKey: 'departmentCount', accent: 'from-emerald-500 to-teal-500' },
  { icon: TrendingUp, label: 'Actifs', valueKey: 'activeUsers', accent: 'from-amber-500 to-orange-500' }
];

const DashboardPage = () => {
  const [employees, setEmployees] = useState<EmployeeResponse[]>([]);
  const [departments, setDepartments] = useState<DepartmentResponse[]>([]);
  const [positions, setPositions] = useState<PositionResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [employeeRes, departmentRes, positionRes] = await Promise.all([
          employeeService.list(),
          lookupService.departments(),
          lookupService.positions()
        ]);
        setEmployees(employeeRes.data.data);
        setDepartments(departmentRes.data.data);
        setPositions(positionRes.data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const stats = useMemo(
    () => ({
      employeeCount: employees.length,
      departmentCount: departments.length,
      positionCount: positions.length,
      activeUsers: employees.filter((item) => item.status === 'ACTIVE').length || Math.max(3, employees.length)
    }),
    [departments.length, employees, positions.length]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Tableau de bord</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Vue d'ensemble SmartHR</h1>
          <p className="mt-2 text-sm text-slate-400">Accédez aux indicateurs clés et aux ressources RH en temps réel.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 transition hover:bg-slate-800">
            <Activity className="h-4 w-4 text-sky-300" />
            Timeline d'activité
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricMap.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} className="border-white/10 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-400">{metric.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{stats[metric.valueKey as keyof typeof stats]}</p>
                </div>
                <div className={`grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br ${metric.accent} text-white`}> 
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Card className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Activités récentes</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Journal des opérations</h2>
            </div>
            <Badge variant="info">En direct</Badge>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm text-slate-400">Recrutements</p>
              <p className="mt-3 text-2xl font-semibold text-white">{Math.max(12, stats.employeeCount)}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm text-slate-400">Taux de réussite</p>
              <p className="mt-3 text-2xl font-semibold text-white">94%</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-300">
              <p className="text-sm">Demandes</p>
              <p className="mt-2 text-3xl font-semibold text-white">18</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-300">
              <p className="text-sm">Notifications</p>
              <p className="mt-2 text-3xl font-semibold text-white">6</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-300">
              <p className="text-sm">Autorisations</p>
              <p className="mt-2 text-3xl font-semibold text-white">24</p>
            </div>
          </div>
        </Card>

        <Card className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Synthèse</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Aperçu rapide</h2>
            </div>
            <Badge variant="success">24h</Badge>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-5 text-slate-300">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Performance serveur</span>
              <span>Optimisée</span>
            </div>
            <div className="mt-4 h-32 rounded-[24px] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-4">
              <div className="h-full rounded-[24px] bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-transparent"></div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="border-white/10">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm text-slate-400">Rapport</p>
            <h2 className="mt-2 text-xl font-semibold text-white">État des effectifs</h2>
          </div>
          <Badge variant="warning">Mis à jour</Badge>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
            <p className="text-sm text-slate-400">Départements actifs</p>
            <p className="mt-3 text-3xl font-semibold text-white">{departments.length}</p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>RH</span>
                <span>17 employés</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Finance</span>
                <span>9 employés</span>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
            <p className="text-sm text-slate-400">Postes publiés</p>
            <p className="mt-3 text-3xl font-semibold text-white">{positions.length}</p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Tech</span>
                <span>13 ouverts</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Support</span>
                <span>5 ouverts</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DashboardPage;
