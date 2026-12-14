import React, { useState } from 'react';
import { UserPlus, Eye, Pencil, Power, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdminAccount } from '../../types';
import { StatusBadge } from '../../components/StatusBadge';

export const AdminManagementPage: React.FC = () => {
  const { admins, hubs, addAdmin, updateAdmin, toggleAdminStatus } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminAccount | null>(null);
  const [viewingAdmin, setViewingAdmin] = useState<AdminAccount | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [assignedHub, setAssignedHub] = useState(hubs[0]?.name || '');
  const [role, setRole] = useState<'admin' | 'registration-admin'>('admin');
  const roleName = (r?: string) => (r === 'registration-admin' ? 'Registration Admin' : 'Admin');

  const openAdd = () => {
    setEditingAdmin(null);
    setName('');
    setEmail('');
    setPhone('');
    setAssignedHub(hubs[0]?.name || '');
    setRole('admin');
    setShowModal(true);
  };

  const openEdit = (admin: AdminAccount) => {
    setEditingAdmin(admin);
    setName(admin.name);
    setEmail(admin.email);
    setPhone(admin.phone);
    setAssignedHub(admin.assignedHub);
    setRole(admin.role === 'registration-admin' ? 'registration-admin' : 'admin');
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAdmin) {
      updateAdmin(editingAdmin.id, { name, email, phone, assignedHub });
    } else {
      addAdmin({ name, email, phone, assignedHub, status: 'Active', role });
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Admin Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, and manage hub Admin accounts and access status.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D642F] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#168D45] transition-colors cursor-pointer"
        >
          <UserPlus className="h-4 w-4" />
          <span>Add Admin Account</span>
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Mobile Card List */}
        <div className="divide-y divide-slate-100 md:hidden">
          {admins.map((admin) => (
            <div key={admin.id} className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={admin.avatarUrl}
                    alt={admin.name}
                    className="h-10 w-10 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{admin.name}</p>
                    <p className="text-xs font-semibold text-[#0D642F]">{roleName(admin.role)}</p>
                  </div>
                </div>
                <StatusBadge status={admin.status} />
              </div>

              <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 space-y-1">
                <p className="truncate">
                  <span className="text-slate-500">Email:</span> {admin.email}
                </p>
                <p>
                  <span className="text-slate-500">Phone:</span> {admin.phone}
                </p>
                <p className="truncate">
                  <span className="text-slate-500">Hub:</span>{' '}
                  <strong className="text-slate-800">{admin.assignedHub}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setViewingAdmin(admin)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>View</span>
                </button>
                <button
                  onClick={() => openEdit(admin)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl border border-[#168D45]/30 bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#0D642F] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => toggleAdminStatus(admin.id)}
                  className={`flex-1 inline-flex items-center justify-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                    admin.status === 'Active'
                      ? 'border-rose-200 bg-rose-50 text-rose-700'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  }`}
                >
                  <Power className="h-3.5 w-3.5" />
                  <span>{admin.status === 'Active' ? 'Deactivate' : 'Activate'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3.5">Admin ID</th>
                <th className="px-4 py-3.5">Admin Name</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">Phone</th>
                <th className="px-4 py-3.5">Assigned Hub / Area</th>
                <th className="px-4 py-3.5">Account Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {admins.map((admin) => (
                <tr key={admin.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                    {admin.id}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={admin.avatarUrl}
                        alt={admin.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                      <span className="font-semibold text-slate-900">{admin.name}</span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-[#0D642F]">{roleName(admin.role)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{admin.email}</td>
                  <td className="px-4 py-3.5 text-slate-600">{admin.phone}</td>
                  <td className="px-4 py-3.5 text-slate-700">{admin.assignedHub}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={admin.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                    <button
                      onClick={() => setViewingAdmin(admin)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View</span>
                    </button>
                    <button
                      onClick={() => openEdit(admin)}
                      className="inline-flex items-center gap-1 rounded-lg border border-purple-200 bg-purple-50 px-2.5 py-1.5 text-xs font-medium text-purple-800 hover:bg-purple-100 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => toggleAdminStatus(admin.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                        admin.status === 'Active'
                          ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      <Power className="h-3.5 w-3.5" />
                      <span>{admin.status === 'Active' ? 'Deactivate' : 'Activate'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Admin Modal */}
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h3 className="text-lg font-bold text-slate-900 font-heading">
                {editingAdmin ? 'Edit Admin Account' : 'Add New Admin'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone *
                </label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Role</label>
                <select
                  value={role}
                  disabled={Boolean(editingAdmin)}
                  onChange={(e) => setRole(e.target.value as 'admin' | 'registration-admin')}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-50"
                >
                  <option value="admin">Admin – manages hub drivers</option>
                  <option value="registration-admin">Registration Admin – registers new drivers step by step</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assigned Hub / Area
                </label>
                <select
                  value={assignedHub}
                  onChange={(e) => setAssignedHub(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                >
                  {hubs.map((h) => (
                    <option key={h.id} value={h.name}>
                      {h.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-purple-700 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-800 cursor-pointer"
                >
                  {editingAdmin ? 'Save Changes' : 'Create Admin'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Admin Modal */}
      {viewingAdmin && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={viewingAdmin.avatarUrl}
                  alt={viewingAdmin.name}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{viewingAdmin.name}</h3>
                  <p className="text-xs text-slate-500">{viewingAdmin.id}</p>
                </div>
              </div>
              <StatusBadge status={viewingAdmin.status} />
            </div>
            <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-xs">
              <p>
                <span className="text-slate-500">Email:</span>{' '}
                <strong>{viewingAdmin.email}</strong>
              </p>
              <p>
                <span className="text-slate-500">Phone:</span>{' '}
                <strong>{viewingAdmin.phone}</strong>
              </p>
              <p>
                <span className="text-slate-500">Assigned Hub:</span>{' '}
                <strong>{viewingAdmin.assignedHub}</strong>
              </p>
              <p>
                <span className="text-slate-500">Joined Date:</span>{' '}
                {viewingAdmin.joinedDate}
              </p>
              <p>
                <span className="text-slate-500">Last Active:</span>{' '}
                {viewingAdmin.lastActive}
              </p>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setViewingAdmin(null)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
