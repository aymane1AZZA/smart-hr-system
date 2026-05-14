import { Link, useLocation } from 'react-router-dom';

const labelMap: Record<string, string> = {
  dashboard: 'Dashboard',
  employees: 'Employés',
  departments: 'Départements',
  positions: 'Postes',
  'logs/activities': 'Journal opération',
  'logs/sessions': 'Journal connexion',
  monitoring: 'Monitoring',
  'monitoring/server': 'Serveur',
  'tools/api-studio': 'API Studio',
  'tools/form-builder': 'Form Builder'
};

const Breadcrumbs = () => {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);
  const paths = segments.map((segment, index) => ({
    name: segment,
    path: '/' + segments.slice(0, index + 1).join('/')
  }));

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-sm text-slate-400 shadow-soft">
      <div className="flex flex-wrap items-center gap-2">
        <Link to="/dashboard" className="text-slate-300 hover:text-white">
          Accueil
        </Link>
        {paths.map((item, index) => (
          <span key={item.path} className="inline-flex items-center gap-2">
            <span className="text-slate-600">/</span>
            {index < paths.length - 1 ? (
              <Link to={item.path} className="text-slate-300 hover:text-white">
                {labelMap[item.path.slice(1)] ?? item.name}
              </Link>
            ) : (
              <span className="font-semibold text-white">{labelMap[item.path.slice(1)] ?? item.name}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Breadcrumbs;
