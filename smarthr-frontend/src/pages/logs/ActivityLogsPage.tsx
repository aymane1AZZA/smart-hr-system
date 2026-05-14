import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const activityMock = [
  { time: '08:12', actor: 'Amélie Dubois', action: 'Création de compte employé', detail: 'Employé #E-242 ajouté à Finance', status: 'success' },
  { time: '09:37', actor: 'Nicolas Petit', action: 'Mise à jour RH', detail: 'Changement de poste pour L. Martin', status: 'info' },
  { time: '11:08', actor: 'Admin', action: 'Connexion système', detail: 'Session sécurisée depuis Paris', status: 'success' },
  { time: '13:52', actor: 'Claire Moreau', action: 'Suppression', detail: 'Archivage compte employé #E-083', status: 'warning' }
];

const ActivityLogsPage = () => (
  <div className="space-y-6">
    <div>
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Journal opération</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Timeline d'activité</h1>
    </div>
    <Card className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        {activityMock.map((item) => (
          <div key={item.time} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-400">{item.actor}</p>
                <h2 className="mt-2 text-lg font-semibold text-white">{item.action}</h2>
              </div>
              <Badge variant={item.status === 'success' ? 'success' : item.status === 'warning' ? 'warning' : 'info'}>{item.status}</Badge>
            </div>
            <p className="mt-3 text-sm text-slate-400">{item.detail}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-500">{item.time}</p>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

export default ActivityLogsPage;
