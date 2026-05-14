import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const MonitoringPage = () => (
  <div className="space-y-6">
    <div>
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Monitoring données</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Surveillance du système</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-400">Aperçu synthétique des ressources, des utilisateurs en ligne et de la santé du système.</p>
    </div>
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Utilisateurs en ligne</p>
            <p className="mt-3 text-3xl font-semibold text-white">12</p>
          </div>
          <Badge variant="success">Stable</Badge>
        </div>
        <div className="grid gap-3">
          <div className="h-2 rounded-full bg-slate-800">
            <div className="h-2 w-2/5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
          </div>
          <p className="text-sm text-slate-400">Taux d'utilisation en direct</p>
        </div>
      </Card>
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Tâches planifiées</p>
            <p className="mt-3 text-3xl font-semibold text-white">4</p>
          </div>
          <Badge variant="info">Prioritaire</Badge>
        </div>
        <div className="grid gap-3">
          <div className="h-2 rounded-full bg-slate-800">
            <div className="h-2 w-1/4 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500" />
          </div>
          <p className="text-sm text-slate-400">Synchronisations programmées</p>
        </div>
      </Card>
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Intégrité des données</p>
            <p className="mt-3 text-3xl font-semibold text-white">98%</p>
          </div>
          <Badge variant="success">OK</Badge>
        </div>
        <div className="grid gap-3">
          <div className="h-2 rounded-full bg-slate-800">
            <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-emerald-500 to-lime-400" />
          </div>
          <p className="text-sm text-slate-400">Statut du pipeline de données</p>
        </div>
      </Card>
    </div>
    <Card>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Moniteur de charge</p>
            <Badge variant="info">Temps réel</Badge>
          </div>
          <div className="mt-5 h-44 rounded-[28px] bg-slate-900/70"></div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Journée de l’équipe</p>
            <Badge variant="success">Activée</Badge>
          </div>
          <div className="mt-5 space-y-3 text-sm text-slate-400">
            <div className="flex items-center justify-between">
              <span>Demandes traitées</span>
              <span>28</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Tickets ouverts</span>
              <span>7</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Alertes système</span>
              <span>1</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  </div>
);

export default MonitoringPage;
