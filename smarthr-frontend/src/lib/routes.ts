export const navItems = [
  {
    section: 'ACCUEIL',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: 'Home' }
    ]
  },
  {
    section: 'GESTION SYSTEME',
    items: [
      { label: 'Employés', path: '/employees', icon: 'Users' },
      { label: 'Départements', path: '/departments', icon: 'Building' },
      { label: 'Postes', path: '/positions', icon: 'Briefcase' }
    ]
  },
  {
    section: 'JOURNAUX',
    items: [
      { label: 'Activités', path: '/logs/activities', icon: 'Activity' },
      { label: 'Connexion', path: '/logs/sessions', icon: 'LogIn' }
    ]
  },
  {
    section: 'SURVEILLANCE',
    items: [
      { label: 'Monitoring', path: '/monitoring', icon: 'Monitor' },
      { label: 'Serveur', path: '/monitoring/server', icon: 'Cpu' }
    ]
  },
  {
    section: 'OUTILS SYSTEME',
    items: [
      { label: 'API Studio', path: '/tools/api-studio', icon: 'Code2' },
      { label: 'Form Builder', path: '/tools/form-builder', icon: 'Layers' }
    ]
  }
];
