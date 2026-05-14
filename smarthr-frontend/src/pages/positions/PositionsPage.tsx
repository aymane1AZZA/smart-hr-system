import { useEffect, useState } from 'react';
import { Search, Plus, Edit, Trash2, X } from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { lookupService, positionService } from '../../lib/services';
import { DepartmentResponse, PositionRequest, PositionResponse } from '../../types';

const defaultForm: PositionRequest = {
  positionCode: '',
  positionName: '',
  departmentId: undefined,
  grade: '',
  minSalary: 0,
  maxSalary: 0,
  status: 'ACTIVE'
};

const PositionsPage = () => {
  const [positions, setPositions] = useState<PositionResponse[]>([]);
  const [departments, setDepartments] = useState<DepartmentResponse[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<PositionResponse | null>(null);
  const [form, setForm] = useState<PositionRequest>(defaultForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadPositions = async () => {
    setLoading(true);
    try {
      const [positionRes, departmentRes] = await Promise.all([positionService.list(), lookupService.departments()]);
      setPositions(positionRes.data.data);
      setDepartments(departmentRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPositions();
  }, []);

  const filteredPositions = positions.filter((position) =>
    position.positionName.toLowerCase().includes(query.toLowerCase()) || position.positionCode.toLowerCase().includes(query.toLowerCase())
  );

  const openAdd = () => {
    setEditItem(null);
    setForm(defaultForm);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (position: PositionResponse) => {
    setEditItem(position);
    setForm({
      positionCode: position.positionCode,
      positionName: position.positionName,
      departmentId: position.departmentId,
      grade: position.grade,
      minSalary: position.minSalary ?? 0,
      maxSalary: position.maxSalary ?? 0,
      status: position.status
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      if (!form.departmentId) {
        throw new Error('Veuillez sélectionner un département.');
      }
      if (editItem) {
        const response = await positionService.update(editItem.positionId, form);
        setPositions((prev) => prev.map((item) => (item.positionId === editItem.positionId ? response.data.data : item)));
      } else {
        const response = await positionService.create(form);
        setPositions((prev) => [response.data.data, ...prev]);
      }
      setModalOpen(false);
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || 'Impossible de sauvegarder le poste.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (positionId: number) => {
    if (!window.confirm('Supprimer ce poste ?')) return;
    try {
      await positionService.remove(positionId);
      setPositions((prev) => prev.filter((position) => position.positionId !== positionId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Postes</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Catalogue des postes</h1>
          <p className="mt-2 text-sm text-slate-400">Créez et mettez à jour les postes structurants de votre organisation.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={openAdd}>
            <Plus className="mr-2 h-4 w-4" /> Nouveau poste
          </Button>
        </div>
      </div>

      <Card className="grid gap-4 md:grid-cols-[1.6fr_0.9fr]">
        <div className="grid gap-4">
          <div className="relative rounded-3xl border border-white/10 bg-slate-950/80 p-4">
            <Search className="absolute left-4 top-4 h-4 w-4 text-slate-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full rounded-3xl border border-white/10 bg-slate-950/90 py-3 pl-11 pr-4 text-sm text-slate-100 outline-none focus:border-blue-400"
              placeholder="Rechercher un poste"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Total des postes</p>
              <p className="mt-3 text-3xl font-semibold text-white">{positions.length}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Postes actifs</p>
              <p className="mt-3 text-3xl font-semibold text-white">{positions.filter((item) => item.status === 'ACTIVE').length}</p>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Référentiel RH</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Lecture des compétences</h2>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-400">Associez chaque poste à un département et définissez des fourchettes salariales claires.</p>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400">
                <th className="px-4 py-4">Code</th>
                <th className="px-4 py-4">Nom</th>
                <th className="px-4 py-4">Département</th>
                <th className="px-4 py-4">Salaire</th>
                <th className="px-4 py-4">Statut</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPositions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                    {loading ? 'Chargement des postes...' : 'Aucun poste ne correspond à la recherche.'}
                  </td>
                </tr>
              ) : (
                filteredPositions.map((position) => (
                  <tr key={position.positionId} className="transition hover:bg-slate-900/80">
                    <td className="px-4 py-4 text-slate-100">{position.positionCode}</td>
                    <td className="px-4 py-4 text-slate-300">{position.positionName}</td>
                    <td className="px-4 py-4 text-slate-300">{position.departmentName ?? '—'}</td>
                    <td className="px-4 py-4 text-slate-300">{position.minSalary?.toLocaleString() ?? '—'} € - {position.maxSalary?.toLocaleString() ?? '—'} €</td>
                    <td className="px-4 py-4">
                      <Badge variant={position.status === 'ACTIVE' ? 'success' : 'warning'}>{position.status}</Badge>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(position)}
                          className="inline-flex h-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900 px-3 text-slate-200 transition hover:bg-slate-800"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(position.positionId)}
                          className="inline-flex h-11 items-center justify-center rounded-2xl border border-white/10 bg-rose-500/10 px-3 text-rose-300 transition hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="w-full max-w-3xl rounded-[32px] border border-white/10 bg-slate-900/95 p-8 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">{editItem ? 'Modifier le poste' : 'Nouveau poste'}</h2>
                <p className="mt-2 text-sm text-slate-400">Sauvegardez les postes directement dans le backend.</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-950 text-slate-300 hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm text-slate-300">
                Code du poste
                <input
                  value={form.positionCode}
                  onChange={(event) => setForm({ ...form, positionCode: event.target.value })}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Nom du poste
                <input
                  value={form.positionName}
                  onChange={(event) => setForm({ ...form, positionName: event.target.value })}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Département
                <select
                  value={form.departmentId ?? ''}
                  onChange={(event) => setForm({ ...form, departmentId: event.target.value ? Number(event.target.value) : undefined })}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                >
                  <option value="">Sélectionner</option>
                  {departments.map((department) => (
                    <option key={department.departmentId} value={department.departmentId}>
                      {department.departmentName}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Grade
                <input
                  value={form.grade ?? ''}
                  onChange={(event) => setForm({ ...form, grade: event.target.value })}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Salaire min
                <input
                  type="number"
                  value={form.minSalary ?? 0}
                  onChange={(event) => setForm({ ...form, minSalary: Number(event.target.value) })}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Salaire max
                <input
                  type="number"
                  value={form.maxSalary ?? 0}
                  onChange={(event) => setForm({ ...form, maxSalary: Number(event.target.value) })}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Statut
                <select
                  value={form.status}
                  onChange={(event) => setForm({ ...form, status: event.target.value })}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </label>
            </div>

            {error ? <div className="mt-6 rounded-3xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-100">{error}</div> : null}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>
                Annuler
              </Button>
              <Button type="button" disabled={saving} onClick={handleSave}>
                {saving ? 'Sauvegarde…' : 'Enregistrer'}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default PositionsPage;
