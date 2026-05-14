import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const sessionMock = [
  { user: 'admin', location: 'Paris', status: 'success', device: 'Chrome' },
  { user: 'amelie', location: 'Lyon', status: 'warning', device: 'Firefox' },
  { user: 'nicolas', location: 'Marseille', status: 'success', device: 'Edge' },
  { user: 'system', location: 'Cloud', status: 'info', device: 'API' }
];

const SessionLogsPage = () => (
  <div className="space-y-6">
    <div>
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Journal connexion</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Journal des sessions</h1>
    </div>
    <Card>
      <div className="grid gap-4">
        {sessionMock.map((session) => (
          <div key={session.user + session.device} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-soft">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-400">Utilisateur</p>
                <h2 className="mt-2 text-xl font-semibold text-white">{session.user}</h2>
              </div>
              <Badge variant={session.status === 'success' ? 'success' : session.status === 'warning' ? 'warning' : 'info'}>
                {session.status}
              </Badge>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <span>Lieu: {session.location}</span>
              <span>Appareil: {session.device}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

export default SessionLogsPage;
