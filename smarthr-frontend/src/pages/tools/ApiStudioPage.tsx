import { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const ApiStudioPage = () => {
  const [endpoint, setEndpoint] = useState('/api/employees');
  const [method, setMethod] = useState('GET');
  const [payload, setPayload] = useState('');
  const [response, setResponse] = useState('Résultat API simulé ici.');

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">API SYSTEM</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Studio API</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">Construisez des requêtes et explorez les endpoints REST disponibles.</p>
      </div>
      <Card className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-3">
          <input
            value={endpoint}
            onChange={(event) => setEndpoint(event.target.value)}
            className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
            placeholder="Endpoint"
          />
          <select
            value={method}
            onChange={(event) => setMethod(event.target.value)}
            className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
          <Button onClick={() => setResponse(`Exécution simulée ${method} ${endpoint}`)}>Exécuter</Button>
        </div>
        <textarea
          value={payload}
          onChange={(event) => setPayload(event.target.value)}
          placeholder="Corps de la requête JSON"
          className="min-h-[180px] rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-100 outline-none focus:border-blue-400"
        />
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Réponse</p>
          <pre className="mt-3 text-sm text-slate-100">{response}</pre>
        </div>
      </Card>
    </div>
  );
};

export default ApiStudioPage;
