import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import Button from '../components/ui/Button';

const NotFoundPage = () => (
  <div className="grid min-h-screen place-items-center bg-slate-950 px-4 py-10 text-center text-slate-100">
    <div className="max-w-xl rounded-[32px] border border-white/10 bg-slate-900/90 p-14 shadow-soft">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-glow">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h1 className="mt-8 text-4xl font-semibold">Page introuvable</h1>
      <p className="mt-4 text-sm text-slate-400">La destination demandée n'existe pas ou a été déplacée.</p>
      <Link to="/dashboard">
        <Button className="mt-8">Retour au tableau de bord</Button>
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
