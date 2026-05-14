import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Plus, Search, Trash2, Edit, X } from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { employeeService, lookupService } from '../../lib/services';
import { DepartmentResponse, EmployeeRequest, EmployeeResponse, PositionResponse } from '../../types';

const defaultForm: EmployeeRequest = {
  employeeCode: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  gender: '',
  birthDate: '',
  address: '',
  nationalId: '',
  departmentId: undefined,
  positionId: undefined,
  hireDate: new Date().toISOString().slice(0, 10),
  baseSalary: 0,
  status: 'ACTIVE'
};

const EmployeesPage = () => {
  const [employees, setEmployees] = useState<EmployeeResponse[]>([]);
  const [departments, setDepartments] = useState<DepartmentResponse[]>([]);
  const [positions, setPositions] = useState<PositionResponse[]>([]);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<EmployeeResponse | null>(null);
  const [form, setForm] = useState<EmployeeRequest>(defaultForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [employeeRes, departmentRes] = await Promise.all([employeeService.list(), lookupService.departments()]);
        setEmployees(employeeRes.data.data);
        setDepartments(departmentRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const loadPositions = async () => {
      if (selectedDept) {
        const positionRes = await lookupService.positions(selectedDept);
        setPositions(positionRes.data.data);
      } else {
        const positionRes = await lookupService.positions();
        setPositions(positionRes.data.data);
      }
    };
    loadPositions();
  }, [selectedDept]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const term = search.toLowerCase();
      const matchSearch = [employee.firstName, employee.lastName, employee.email, employee.employeeCode, employee.positionName, employee.departmentName]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(term));
      const matchDepartment = selectedDept ? employee.departmentId === selectedDept : true;
      return matchSearch && matchDepartment;
    });
  }, [employees, search, selectedDept]);

  const openAdd = () => {
    setEditItem(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const openEdit = (employee: EmployeeResponse) => {
    setEditItem(employee);
    setForm({
      employeeCode: employee.employeeCode,
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email ?? '',
      phone: employee.phone ?? '',
      gender: employee.gender ?? '',
      birthDate: employee.birthDate ?? '',
      address: employee.address ?? '',
      nationalId: employee.nationalId ?? '',
      departmentId: employee.departmentId ?? undefined,
      positionId: employee.positionId ?? undefined,
      hireDate: employee.hireDate,
      baseSalary: Number(employee.baseSalary ?? 0),
      status: employee.status
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const payload = { ...form };
      if (editItem) {
        const response = await employeeService.update(editItem.employeeId, payload);
        setEmployees((prev) => prev.map((item) => (item.employeeId === editItem.employeeId ? response.data.data : item)));
      } else {
        const response = await employeeService.create(payload);
        setEmployees((prev) => [response.data.data, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setError('Impossible de sauvegarder. Vérifiez les informations et réessayez.');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (employeeId: number) => {
    if (!window.confirm('Supprimer cet employé ?')) return;
    try {
      await employeeService.remove(employeeId);
      setEmployees((prev) => prev.filter((employee) => employee.employeeId !== employeeId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Employés</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Gestion des talents</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">Créez, modifiez et surveillez toute l'équipe avec les données RH existantes.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={openAdd}>
            <Plus className="mr-2 h-4 w-4" /> Nouvel employé
          </Button>
        </div>
      </div>

      <Card className="grid gap-4 md:grid-cols-[1.6fr_0.9fr]">
        <div className="grid gap-4">
          <div className="relative rounded-3xl border border-white/10 bg-slate-950/80 p-4">
            <Search className="absolute left-4 top-4 h-4 w-4 text-slate-500" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un employé, poste ou département..."
              className="w-full rounded-3xl border border-white/10 bg-slate-950/90 py-3 pl-11 pr-4 text-sm text-slate-100 outline-none focus:border-blue-400"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Total</p>
              <p className="mt-3 text-3xl font-semibold text-white">{employees.length}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Actifs</p>
              <p className="mt-3 text-3xl font-semibold text-white">{employees.filter((item) => item.status === 'ACTIVE').length}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Départements</p>
              <p className="mt-3 text-3xl font-semibold text-white">{departments.length}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4">
          <label className="grid gap-2 text-sm text-slate-300">
            Filtrer par département
            <select
              value={selectedDept ?? ''}
              onChange={(event) => setSelectedDept(event.target.value ? Number(event.target.value) : undefined)}
              className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
            >
              <option value="">Tous les départements</option>
              {departments.map((department) => (
                <option key={department.departmentId} value={department.departmentId}>
                  {department.departmentName}
                </option>
              ))}
            </select>
          </label>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
            <p className="text-sm text-slate-400">Position en vedette</p>
            <p className="mt-3 text-lg font-semibold text-white">{positions[0]?.positionName ?? 'Aucun poste disponible'}</p>
            <p className="mt-3 text-sm text-slate-400">Trouvez rapidement des talents pour ce rôle clé.</p>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400">
                <th className="px-4 py-4">Employé</th>
                <th className="px-4 py-4">Poste</th>
                <th className="px-4 py-4">Département</th>
                <th className="px-4 py-4">Statut</th>
                <th className="px-4 py-4">Salaire</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {!loading && filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                    Aucun employé ne correspond aux filtres.
                  </td>
                </tr>
              ) : null}

              {((loading ? Array.from({ length: 6 }, () => null) : filteredEmployees) as Array<EmployeeResponse | null>).map((employee, index) => (
                <tr key={employee?.employeeId ?? index} className="transition hover:bg-slate-900/80">
                  <td className="px-4 py-4">
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-100">{loading ? '...' : `${employee?.firstName} ${employee?.lastName}`}</p>
                      <p className="text-xs text-slate-500">{loading ? 'Système de chargement' : employee?.email ?? '—'}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate-300">{loading ? '...' : employee?.positionName ?? 'Non défini'}</td>
                  <td className="px-4 py-4 text-slate-300">{loading ? '...' : employee?.departmentName ?? 'Non défini'}</td>
                  <td className="px-4 py-4">
                    {loading ? (
                      <span className="inline-flex h-9 w-24 animate-pulse rounded-full bg-slate-700/40" />
                    ) : (
                      <Badge variant={employee?.status === 'ACTIVE' ? 'success' : 'warning'}>{employee?.status}</Badge>
                    )}
                  </td>
                  <td className="px-4 py-4 text-slate-300">{loading ? '...' : `${employee?.baseSalary?.toLocaleString()} €`}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => !loading && employee && openEdit(employee)}
                        className="inline-flex h-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900 px-3 text-slate-200 transition hover:bg-slate-800"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => !loading && employee && handleRemove(employee.employeeId)}
                        className="inline-flex h-11 items-center justify-center rounded-2xl border border-white/10 bg-rose-500/10 px-3 text-rose-300 transition hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <AnimatePresence>
        {modalOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-3xl rounded-[32px] border border-white/10 bg-slate-900/95 p-8 shadow-soft"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-white">{editItem ? 'Modifier l’employé' : 'Nouveau collaborateur'}</h2>
                  <p className="mt-2 text-sm text-slate-400">Les mises à jour sont directement envoyées au backend.</p>
                </div>
                <button onClick={() => setModalOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-950 text-slate-300 hover:bg-slate-800">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm text-slate-300">
                  Code employé
                  <input
                    value={form.employeeCode}
                    onChange={(event) => setForm({ ...form, employeeCode: event.target.value })}
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                  />
                </label>
                <label className="grid gap-2 text-sm text-slate-300">
                  Prénom
                  <input
                    value={form.firstName}
                    onChange={(event) => setForm({ ...form, firstName: event.target.value })}
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                  />
                </label>
                <label className="grid gap-2 text-sm text-slate-300">
                  Nom
                  <input
                    value={form.lastName}
                    onChange={(event) => setForm({ ...form, lastName: event.target.value })}
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                  />
                </label>
                <label className="grid gap-2 text-sm text-slate-300">
                  Email
                  <input
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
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
                  Poste
                  <select
                    value={form.positionId ?? ''}
                    onChange={(event) => setForm({ ...form, positionId: event.target.value ? Number(event.target.value) : undefined })}
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                  >
                    <option value="">Sélectionner</option>
                    {positions.map((position) => (
                      <option key={position.positionId} value={position.positionId}>
                        {position.positionName}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-2 text-sm text-slate-300">
                  Date d'embauche
                  <input
                    type="date"
                    value={form.hireDate}
                    onChange={(event) => setForm({ ...form, hireDate: event.target.value })}
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-blue-400"
                  />
                </label>
                <label className="grid gap-2 text-sm text-slate-300">
                  Salaire de base
                  <input
                    type="number"
                    value={form.baseSalary}
                    onChange={(event) => setForm({ ...form, baseSalary: Number(event.target.value) })}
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
                    <option value="ON_LEAVE">EN CONGÉ</option>
                  </select>
                </label>
              </div>
              {error ? <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-100">{error}</div> : null}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>
                  Annuler
                </Button>
                <Button type="button" disabled={saving} onClick={handleSave}>
                  {saving ? 'Sauvegarde…' : 'Enregistrer'}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default EmployeesPage;
