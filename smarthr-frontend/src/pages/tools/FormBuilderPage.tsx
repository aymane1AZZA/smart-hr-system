import { useMemo, useState } from 'react';
import { Layers, Plus } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const availableFields = ['Texte', 'Email', 'Date', 'Nombre'];

const FormBuilderPage = () => {
  const [fields, setFields] = useState<string[]>(['Texte', 'Email']);
  const [selected, setSelected] = useState('Texte');

  const preview = useMemo(
    () => fields.map((field, index) => ({ id: `${field}-${index}`, label: field })),
    [fields]
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Createur formulaire</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Constructeur de formulaire</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">Assemblez un formulaire de collecte de données rapide pour vos processus RH.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-fuchsia-500 to-pink-500 text-white shadow-glow">
              <Layers className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Champs disponibles</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Ajouter un composant</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <select
              value={selected}
              onChange={(event) => setSelected(event.target.value)}
              className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
            >
              {availableFields.map((field) => (
                <option key={field} value={field}>
                  {field}
                </option>
              ))}
            </select>
            <Button onClick={() => setFields((prev) => [...prev, selected])}>
              <Plus className="mr-2 h-4 w-4" /> Ajouter
            </Button>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
            <p className="text-sm text-slate-400">Aperçu du formulaire</p>
            <div className="mt-4 space-y-4">
              {preview.map((field) => (
                <div key={field.id} className="rounded-3xl border border-white/10 bg-slate-900/90 p-4 text-slate-100">
                  {field.label}
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card className="space-y-4">
          <p className="text-sm text-slate-400">Recommandation</p>
          <p className="text-sm text-slate-200">Utilisez ce constructeur pour prototyper des écrans de collecte de données dans votre système RH.</p>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-sm text-slate-300">
            <p className="font-semibold text-white">Conseil Premium</p>
            <p className="mt-3">Rassemblez les champs les plus importants et évitez la surcharge pour une expérience RH rapide et fluide.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FormBuilderPage;
