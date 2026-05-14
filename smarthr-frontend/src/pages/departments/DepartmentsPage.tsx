import { useEffect, useState } from 'react';
import { Archive, Search, Plus, Edit, Trash2, X } from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { departmentService, lookupService } from '../../lib/services';
import { DepartmentRequest, DepartmentResponse } from '../../types';

const defaultForm: DepartmentRequest = {
  departmentCode: '',
  departmentName: '',
  status: 'ACTIVE'
};

const DepartmentsPage = () => {
  const [departments, setDepartments] = useState<DepartmentResponse[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<DepartmentResponse | null>(null);
  const [form, setForm] = useState<DepartmentRequest>(defaultForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadDepartments = async () => {
    setLoading(true);
    try {
      const response = await departmentService.list();
      setDepartments(response.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const filteredDepartments = departments.filter((department) =>
    department.departmentName.toLowerCase().includes(query.toLowerCase()) || department.departmentCode.toLowerCase().includes(query.toLowerCase())
  );

  const openAdd = () => {
    setEditItem(null);
    setForm(defaultForm);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (department: DepartmentResponse) => {
    setEditItem(department);
    setForm({
      departmentCode: department.departmentCode,
      departmentName: department.departmentName,
      status: department.status
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      if (editItem) {
        const response = await departmentService.update(editItem.departmentId, form);
        setDepartments((prev) => prev.map((item) => (item.departmentId === editItem.departmentId ? response.data.data : item)));
      } else {
        const response = await departmentService.create(form);
        setDepartments((prev) => [response.data.data, ...prev]);
      }
      setModalOpen(false);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Impossible de sauvegarder le département.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (departmentId: number) => {
    if (!window.confirm('Supprimer ce département ?')) return;
    try {
      await departmentService.remove(departmentId);
      setDepartments((prev) => prev.filter((department) => department.departmentId !== departmentId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Départements</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Gestion des départements</h1>
          <p className="mt-2 text-sm text-slate-400">Créez, éditez et archivez les départements utilisés par le service RH.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={openAdd}>
            <Plus className="mr-2 h-4 w-4" /> Nouveau département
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
              placeholder="Rechercher un département"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Total des départements</p>
              <p className="mt-3 text-3xl font-semibold text-white">{departments.length}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Départements actifs</p>
              <p className="mt-3 text-3xl font-semibold text-white">{departments.filter((item) => item.status === 'ACTIVE').length}</p>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Contrôles RH</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Structure du département</h2>
            </div>
            <Archive className="h-5 w-5 text-slate-400" />
          </div>
          <p className="mt-4 text-sm text-slate-400">Utilisez cette page pour maintenir les référentiels de départements et accélérer l’intégration des employés.</p>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400">
                <th className="px-4 py-4">Code</th>
                <th className="px-4 py-4">Nom</th>
                <th className="px-4 py-4">Statut</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredDepartments.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-slate-400">
                    {loading ? 'Chargement des départements...' : 'Aucun département ne correspond à la recherche.'}
                  </td>
                </tr>
              ) : (
                filteredDepartments.map((department) => (
                  <tr key={department.departmentId} className="transition hover:bg-slate-900/80">
                    <td className="px-4 py-4 text-slate-100">{department.departmentCode}</td>
                    <td className="px-4 py-4 text-slate-300">{department.departmentName}</td>
                    <td className="px-4 py-4">
                      <Badge variant={department.status === 'ACTIVE' ? 'success' : 'warning'}>{department.status}</Badge>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(department)}
                          className="inline-flex h-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900 px-3 text-slate-200 transition hover:bg-slate-800"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(department.departmentId)}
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
                <h2 className="text-xl font-semibold text-white">{editItem ? 'Modifier le département' : 'Nouveau département'}</h2>
                <p className="mt-2 text-sm text-slate-400">Sauvegardez directement dans le backend RH.</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-950 text-slate-300 hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm text-slate-300">
                Code département
                <input
                  value={form.departmentCode}
                  onChange={(event) => setForm({ ...form, departmentCode: event.target.value })}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Nom du département
                <input
                  value={form.departmentName}
                  onChange={(event) => setForm({ ...form, departmentName: event.target.value })}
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

export default DepartmentsPage;
