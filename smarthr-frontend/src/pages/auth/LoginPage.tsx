import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { authService } from '../../lib/services';
import { storeAuth } from '../../lib/auth';
import Button from '../../components/ui/Button';

const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(username, password);
      storeAuth(response.data.data);
      navigate('/dashboard');
    } catch (err: any) {
      setError(
        err?.response?.data?.message || 'Identifiant ou mot de passe incorrect.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="grid min-h-screen place-items-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-3xl rounded-[32px] border border-white/10 bg-slate-900/90 p-10 shadow-soft"
        >
          <div className="mb-10 flex flex-col gap-3 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-violet-500 text-slate-950 text-2xl font-bold shadow-glow">
              SH
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-white">Accès SmartHR</h1>
              <p className="mt-2 text-sm text-slate-400">Connexion sécurisée au portail administratif.</p>
            </div>
          </div>

          <div className="grid gap-4">
            {error ? <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-100">{error}</div> : null}
            <form onSubmit={handleSubmit} className="grid gap-4">
              <label className="grid gap-2 text-sm text-slate-300">
                Nom d'utilisateur
                <input
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-400"
                  placeholder="admin"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Mot de passe
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-400"
                  placeholder="••••••••"
                />
              </label>
              <div className="flex items-center justify-between text-sm text-slate-400">
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-blue-400 focus:ring-blue-500" />
                  Se souvenir de moi
                </label>
                <span>Authentification JWT</span>
              </div>
              <Button type="submit" disabled={loading} className="mt-2 w-full" variant="primary">
                {loading ? 'Connexion en cours…' : 'Se connecter'}
              </Button>
            </form>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-sm text-slate-400">
              <p className="font-medium text-slate-100">Backend connecté</p>
              <p>Utilise le service REST existant de Spring Boot pour authentifier et charger les employés.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
