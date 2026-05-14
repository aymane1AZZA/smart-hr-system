import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const ServerPage = () => (
  <div className="space-y-6">
    <div>
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Serveur</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Statut du serveur</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-400">Surveillance des ressources, des processus et de la stabilité système.</p>
    </div>
    <div className="grid gap-4 xl:grid-cols-3">
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">CPU</p>
            <p className="mt-2 text-3xl font-semibold text-white">62%</p>
          </div>
          <Badge variant="info">Normale</Badge>
        </div>
        <div className="h-2 rounded-full bg-slate-800">
          <div className="h-2 w-3/5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
        </div>
      </Card>
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">RAM</p>
            <p className="mt-2 text-3xl font-semibold text-white">74%</p>
          </div>
          <Badge variant="warning">Chargée</Badge>
        </div>
        <div className="h-2 rounded-full bg-slate-800">
          <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
        </div>
      </Card>
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Uptime</p>
            <p className="mt-2 text-3xl font-semibold text-white">12 j 4 h</p>
          </div>
          <Badge variant="success">Stable</Badge>
        </div>
        <div className="h-2 rounded-full bg-slate-800">
          <div className="h-2 w-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400" />
        </div>
      </Card>
    </div>
    <Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Balanceur de charge</p>
          <div className="mt-6 grid gap-3 text-slate-300">
            <div className="flex items-center justify-between">
              <span>Requêtes/s</span>
              <span>184</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Réponses 2xx</span>
              <span>98.7%</span>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Processus clés</p>
          <div className="mt-5 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between">
              <span>DB Pool</span>
              <span>Optimisé</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Jobs</span>
              <span>3 actifs</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Cache</span>
              <span>Validé</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  </div>
);

export default ServerPage;
