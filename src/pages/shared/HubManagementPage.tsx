import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Plus, Users, Phone, X, ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { StatusBadge } from '../../components/StatusBadge';
import { Breadcrumb } from '../../components/Breadcrumb';

interface HubManagementPageProps {
  role: UserRole;
}

export const HubManagementPage: React.FC<HubManagementPageProps> = ({ role }) => {
  const { hubs, drivers, addHub } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newName, setNewName] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newCoordinator, setNewCoordinator] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCapacity, setNewCapacity] = useState('30');

  const filteredHubs = useMemo(() => {
    return hubs.filter((hub) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        hub.id.toLowerCase().includes(q) ||
        hub.name.toLowerCase().includes(q) ||
        hub.location.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'ALL' || hub.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [hubs, search, statusFilter]);

  const handleCreateHub = (e: React.FormEvent) => {
    e.preventDefault();
    addHub({
      name: newName,
      location: newLocation,
      city: 'Bengaluru',
      capacity: Number(newCapacity) || 30,
      coordinatorName: newCoordinator || 'Hub Coordinator',
      contactPhone: newPhone || '+91 98450 00000',
      status: 'Active',
    });
    setShowAddModal(false);
    setNewName('');
    setNewLocation('');
    setNewCoordinator('');
    setNewPhone('');
  };

  const basePath = role === 'super-admin' ? '/super-admin' : '/admin';

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Dashboard', to: `${basePath}/dashboard` },
          { label: 'Hub Management' },
        ]}
      />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <button
            onClick={() => navigate(-1)}
            className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            aria-label="Go back"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 font-heading">
              Hub Management
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Monitor Shishu Mandir auto pickup hubs, driver allocations, and operational status.
            </p>
          </div>
        </div>

        {role === 'super-admin' && (
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-purple-800 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Hub</span>
          </button>
        )}
      </div>

      {/* Search & Filter */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Hub ID, name, or location..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none"
        >
          <option value="ALL">All Hub Statuses</option>
          <option value="Active">Active</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Hubs Table (Desktop) & Cards (Mobile) */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Mobile Card List */}
        <div className="divide-y divide-slate-100 md:hidden">
          {filteredHubs.map((hub) => {
            const hubDrivers = drivers.filter((d) => d.assignedHubId === hub.id);
            const assignedCount = hubDrivers.length;
            const activeCount = hubDrivers.filter((d) => d.status === 'Active').length;
            return (
              <div key={hub.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#168D45] shrink-0" />
                      <span className="truncate">{hub.name}</span>
                    </p>
                    <p className="font-mono text-xs text-slate-500 mt-0.5">{hub.id}</p>
                  </div>
                  <StatusBadge status={hub.status} />
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 space-y-1.5">
                  <p>
                    <span className="text-slate-500">Location:</span> {hub.location}, {hub.city}
                  </p>
                  <p>
                    <span className="text-slate-500">Coordinator:</span>{' '}
                    <strong className="text-slate-800">{hub.coordinatorName}</strong> ({hub.contactPhone})
                  </p>
                  <div className="flex items-center justify-between pt-0.5 font-semibold text-slate-800">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#168D45]" />
                      {assignedCount} / {hub.capacity} Assigned
                    </span>
                    <span className="text-emerald-700">{activeCount} Active</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3.5">Hub ID</th>
                <th className="px-4 py-3.5">Hub Name</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5">Coordinator</th>
                <th className="px-4 py-3.5">Assigned Drivers</th>
                <th className="px-4 py-3.5">Active Drivers</th>
                <th className="px-4 py-3.5">Hub Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredHubs.map((hub) => {
                const hubDrivers = drivers.filter(
                  (d) => d.assignedHubId === hub.id
                );
                const assignedCount = hubDrivers.length;
                const activeCount = hubDrivers.filter((d) => d.status === 'Active').length;
                return (
                  <tr key={hub.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                      {hub.id}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[#168D45] shrink-0" />
                        <span>{hub.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {hub.location}, {hub.city}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      <p className="font-medium text-slate-800">{hub.coordinatorName}</p>
                      <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {hub.contactPhone}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
                        <Users className="h-3.5 w-3.5 text-[#0D642F]" />
                        {assignedCount} / {hub.capacity}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                        {activeCount} active
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={hub.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Hub Modal (Super Admin) */}
      {showAddModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h3 className="text-lg font-bold text-slate-900 font-heading">Add New Hub</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateHub} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Hub Name *
                </label>
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g., Yelahanka Women Auto Hub"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Location *
                </label>
                <input
                  required
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="e.g., Yelahanka New Town"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Coordinator
                  </label>
                  <input
                    value={newCoordinator}
                    onChange={(e) => setNewCoordinator(e.target.value)}
                    placeholder="Name"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Capacity
                  </label>
                  <input
                    type="number"
                    value={newCapacity}
                    onChange={(e) => setNewCapacity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Phone
                </label>
                <input
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="+91 98450 00000"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-purple-700 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-800 cursor-pointer"
                >
                  Create Hub
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
