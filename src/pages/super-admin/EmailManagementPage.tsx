import React, { useMemo, useState } from 'react';
import {
  Mail,
  Users,
  Clock,
  ShieldCheck,
  Eye,
  Pencil,
  CheckCircle2,
  XCircle,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowRight,
  AlertTriangle,
  Building2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdminAccount } from '../../types';
import { Breadcrumb } from '../../components/Breadcrumb';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EmailManagementPage: React.FC = () => {
  const {
    admins,
    organizationEmail,
    emailChangeHistory,
    requestEmailChange,
    verifyEmailChange,
    rejectEmailChange,
  } = useApp();

  // Organization Email Form State
  const [newOrgEmail, setNewOrgEmail] = useState('');
  const [confirmOrgEmail, setConfirmOrgEmail] = useState('');
  const [orgPassword, setOrgPassword] = useState('');
  const [orgError, setOrgError] = useState('');
  const [orgConfirmOpen, setOrgConfirmOpen] = useState(false);

  // Admin Email Modal State
  const [viewingAdmin, setViewingAdmin] = useState<AdminAccount | null>(null);
  const [editingAdmin, setEditingAdmin] = useState<AdminAccount | null>(null);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [confirmAdminEmail, setConfirmAdminEmail] = useState('');
  const [changeReason, setChangeReason] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminConfirmOpen, setAdminConfirmOpen] = useState(false);

  // Verification Confirmation Modal
  const [verifyTargetId, setVerifyTargetId] = useState<string | null>(null);

  // Email Change History Filters & Pagination
  const [historySearch, setHistorySearch] = useState('');
  const [historyStatus, setHistoryStatus] = useState('ALL');
  const [historyPage, setHistoryPage] = useState(1);
  const pageSize = 5;

  const pendingChanges = useMemo(
    () => emailChangeHistory.filter((r) => r.status === 'Pending Verification'),
    [emailChangeHistory]
  );

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    return emailChangeHistory.filter((item) => {
      const matchesSearch =
        !q ||
        item.requestId.toLowerCase().includes(q) ||
        item.accountName.toLowerCase().includes(q) ||
        item.previousEmail.toLowerCase().includes(q) ||
        item.newEmail.toLowerCase().includes(q);
      const matchesStatus =
        historyStatus === 'ALL' || item.status === historyStatus;
      return matchesSearch && matchesStatus;
    });
  }, [emailChangeHistory, historySearch, historyStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredHistory.length / pageSize));
  const currentPage = Math.min(historyPage, totalPages);
  const paginatedHistory = filteredHistory.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Organization Email Validation & Submit
  const handleOrgPreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrgError('');

    const trimmedNew = newOrgEmail.trim();
    const trimmedConfirm = confirmOrgEmail.trim();

    if (!EMAIL_REGEX.test(trimmedNew)) {
      setOrgError('Please enter a valid new organization email address.');
      return;
    }
    if (trimmedNew.toLowerCase() === organizationEmail.toLowerCase()) {
      setOrgError('New organization email must be different from the current email.');
      return;
    }
    if (trimmedNew !== trimmedConfirm) {
      setOrgError('New Organization Email and Confirm New Email do not match.');
      return;
    }
    if (orgPassword.trim().length < 6) {
      setOrgError('Please enter your current Super Admin password (min 6 characters).');
      return;
    }

    setOrgConfirmOpen(true);
  };

  const confirmOrgChange = () => {
    requestEmailChange({
      targetType: 'Organization',
      targetId: 'ORG',
      accountName: 'Shishu Mandir Organization',
      previousEmail: organizationEmail,
      newEmail: newOrgEmail.trim(),
      reason: 'Organization primary email update by Super Admin',
    });
    setOrgConfirmOpen(false);
    setNewOrgEmail('');
    setConfirmOrgEmail('');
    setOrgPassword('');
  };

  const resetOrgForm = () => {
    setNewOrgEmail('');
    setConfirmOrgEmail('');
    setOrgPassword('');
    setOrgError('');
  };

  // Admin Email Modal Open & Validation
  const openChangeAdminEmail = (admin: AdminAccount) => {
    setEditingAdmin(admin);
    setNewAdminEmail('');
    setConfirmAdminEmail('');
    setChangeReason('');
    setAdminError('');
    setAdminConfirmOpen(false);
  };

  const handleAdminPreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAdmin) return;
    setAdminError('');

    const trimmedNew = newAdminEmail.trim();
    const trimmedConfirm = confirmAdminEmail.trim();

    if (!EMAIL_REGEX.test(trimmedNew)) {
      setAdminError('Please enter a valid email address.');
      return;
    }
    if (trimmedNew.toLowerCase() === editingAdmin.email.toLowerCase()) {
      setAdminError('New email must be different from the current email.');
      return;
    }
    if (trimmedNew !== trimmedConfirm) {
      setAdminError('New Email and Confirm New Email do not match.');
      return;
    }
    if (!changeReason.trim()) {
      setAdminError('Please provide a reason for changing this Admin email.');
      return;
    }

    setAdminConfirmOpen(true);
  };

  const confirmAdminChange = () => {
    if (!editingAdmin) return;
    requestEmailChange({
      targetType: 'Admin',
      targetId: editingAdmin.id,
      accountName: editingAdmin.name,
      previousEmail: editingAdmin.email,
      newEmail: newAdminEmail.trim(),
      reason: changeReason.trim(),
    });
    setAdminConfirmOpen(false);
    setEditingAdmin(null);
  };

  const verifyTarget = emailChangeHistory.find((r) => r.requestId === verifyTargetId);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Breadcrumb
          items={[
            { label: 'Dashboard', to: '/super-admin/dashboard' },
            { label: 'Settings', to: '/super-admin/settings' },
            { label: 'Email Management' },
          ]}
        />

        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Centralized Email Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Super Admin governance for organization email configuration, Admin email updates,
            and verification tracking.
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Organization Email"
          value={organizationEmail}
          subtitle="Primary system contact"
          icon={Mail}
          accent="green"
        />
        <StatCard
          title="Total Admin Email Accounts"
          value={admins.length}
          subtitle="Managed centrally by Super Admin"
          icon={Users}
          accent="sky"
        />
        <StatCard
          title="Pending Email Changes"
          value={pendingChanges.length}
          subtitle="Awaiting verification confirmation"
          icon={Clock}
          accent="amber"
        />
      </div>

      {/* Email Change Verification Queue */}
      {pendingChanges.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-amber-700 shrink-0" />
            <div>
              <h2 className="text-base font-bold text-slate-900 font-heading">
                Pending Email Verifications ({pendingChanges.length})
              </h2>
              <p className="text-xs text-slate-600">
                Confirm verification to apply the new email address to the account.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {pendingChanges.map((req) => (
              <div
                key={req.requestId}
                className="rounded-xl border border-amber-200 bg-white p-4 space-y-3 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{req.accountName}</p>
                    <p className="font-mono text-xs text-slate-500">
                      {req.requestId} • Requested {req.requestDate}
                    </p>
                  </div>
                  <StatusBadge status={req.status} />
                </div>

                <div className="rounded-lg bg-slate-50 p-3 text-xs space-y-1">
                  <p className="text-slate-500 line-through">{req.previousEmail}</p>
                  <p className="font-semibold text-[#0D642F] flex items-center gap-1.5">
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    <span className="break-all">{req.newEmail}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setVerifyTargetId(req.requestId)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#168D45] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0D642F] cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Confirm &amp; Verify</span>
                  </button>
                  <button
                    onClick={() => rejectEmailChange(req.requestId)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Organization Email Configuration */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#0D642F]">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 font-heading">
              Organization Email
            </h2>
            <p className="text-xs text-slate-500">
              Update the primary Shishu Mandir organization email address.
            </p>
          </div>
        </div>

        <form onSubmit={handleOrgPreSubmit} className="space-y-4">
          {orgError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
              {orgError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Current Organization Email
              </label>
              <input
                type="email"
                readOnly
                value={organizationEmail}
                className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-600 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Current Password *
              </label>
              <input
                type="password"
                required
                value={orgPassword}
                onChange={(e) => setOrgPassword(e.target.value)}
                placeholder="Enter Super Admin password"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#168D45] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                New Organization Email *
              </label>
              <input
                type="email"
                required
                value={newOrgEmail}
                onChange={(e) => setNewOrgEmail(e.target.value)}
                placeholder="new.contact@shishumandir.org"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#168D45] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Confirm New Email *
              </label>
              <input
                type="email"
                required
                value={confirmOrgEmail}
                onChange={(e) => setConfirmOrgEmail(e.target.value)}
                placeholder="Re-enter new organization email"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#168D45] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={resetOrgForm}
              className="w-full sm:w-auto rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto rounded-xl bg-[#0D642F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#168D45] transition-colors cursor-pointer"
            >
              Change Email
            </button>
          </div>
        </form>
      </section>

      {/* Admin Email Management Table */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-heading">
            Admin Email Management
          </h2>
          <p className="text-xs text-slate-500">
            View and update email addresses for all Admin accounts.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          {/* Mobile Cards */}
          <div className="divide-y divide-slate-100 md:hidden">
            {admins.map((admin) => (
              <div key={admin.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{admin.name}</p>
                    <p className="font-mono text-xs text-slate-500">{admin.id}</p>
                  </div>
                  <StatusBadge status={admin.status} />
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700 space-y-1">
                  <p className="break-all">
                    <span className="text-slate-500">Current Email:</span>{' '}
                    <strong>{admin.email}</strong>
                  </p>
                  <p>
                    <span className="text-slate-500">Assigned Hub:</span>{' '}
                    <strong className="text-[#0D642F]">{admin.assignedHub}</strong>
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewingAdmin(admin)}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Details</span>
                  </button>
                  <button
                    onClick={() => openChangeAdminEmail(admin)}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[#0D642F] px-3 py-2 text-xs font-semibold text-white hover:bg-[#168D45] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Change Email</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3.5">Admin ID</th>
                  <th className="px-4 py-3.5">Admin Name</th>
                  <th className="px-4 py-3.5">Assigned Hub</th>
                  <th className="px-4 py-3.5">Current Email</th>
                  <th className="px-4 py-3.5">Account Status</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                      {admin.id}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">{admin.name}</td>
                    <td className="px-4 py-3.5 text-xs font-medium text-[#0D642F]">
                      {admin.assignedHub}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{admin.email}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={admin.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => setViewingAdmin(admin)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Details</span>
                      </button>
                      <button
                        onClick={() => openChangeAdminEmail(admin)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0D642F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#168D45] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Change Email</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Email Change History */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-heading">
              Email Change History
            </h2>
            <p className="text-xs text-slate-500">
              Audit trail of all organization and Admin email change requests.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={historySearch}
                onChange={(e) => {
                  setHistorySearch(e.target.value);
                  setHistoryPage(1);
                }}
                placeholder="Search history..."
                className="w-full sm:w-56 rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs focus:border-[#168D45] focus:outline-none"
              />
            </div>
            <select
              value={historyStatus}
              onChange={(e) => {
                setHistoryStatus(e.target.value);
                setHistoryPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#168D45] focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="Pending Verification">Pending Verification</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          {/* Mobile History Cards */}
          <div className="divide-y divide-slate-100 md:hidden">
            {paginatedHistory.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No email change history records match your filters.
              </div>
            ) : (
              paginatedHistory.map((item) => (
                <div key={item.requestId} className="p-4 space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-slate-900">{item.accountName}</p>
                      <p className="font-mono text-slate-500">{item.requestId}</p>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                    <p className="text-slate-500 break-all">From: {item.previousEmail}</p>
                    <p className="font-semibold text-[#0D642F] break-all">
                      To: {item.newEmail}
                    </p>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>{item.changedBy}</span>
                    <span>{item.requestDate}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Desktop History Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3.5">Request ID</th>
                  <th className="px-4 py-3.5">Account Name</th>
                  <th className="px-4 py-3.5">Previous Email</th>
                  <th className="px-4 py-3.5">New Email</th>
                  <th className="px-4 py-3.5">Changed By</th>
                  <th className="px-4 py-3.5">Request Date</th>
                  <th className="px-4 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginatedHistory.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                      No email change history records match your filters.
                    </td>
                  </tr>
                ) : (
                  paginatedHistory.map((item) => (
                    <tr key={item.requestId} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                        {item.requestId}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        {item.accountName}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-500">
                        {item.previousEmail}
                      </td>
                      <td className="px-4 py-3.5 text-xs font-semibold text-[#0D642F]">
                        {item.newEmail}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">{item.changedBy}</td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {item.requestDate}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/50 px-4 py-3 text-xs text-slate-600">
            <p>
              Showing {filteredHistory.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} to{' '}
              {Math.min(currentPage * pageSize, filteredHistory.length)} of{' '}
              {filteredHistory.length} records
            </p>
            <div className="flex items-center gap-1.5">
              <button
                disabled={currentPage === 1}
                onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setHistoryPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Organization Email Confirmation Dialog */}
      {orgConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2.5 text-amber-700">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Confirm Organization Email Change
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to submit an email change for{' '}
              <strong>Shishu Mandir Organization</strong>?
            </p>
            <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1">
              <p className="text-slate-500">Current: {organizationEmail}</p>
              <p className="font-semibold text-[#0D642F]">New: {newOrgEmail.trim()}</p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setOrgConfirmOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmOrgChange}
                className="rounded-xl bg-[#0D642F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#168D45] cursor-pointer"
              >
                Confirm &amp; Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Change Email Modal */}
      {editingAdmin && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h3 className="text-lg font-bold text-slate-900 font-heading">
                Change Admin Email
              </h3>
              <button
                onClick={() => setEditingAdmin(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!adminConfirmOpen ? (
              <form onSubmit={handleAdminPreSubmit} className="p-6 space-y-4">
                {adminError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-800">
                    {adminError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Admin Name
                  </label>
                  <input
                    readOnly
                    value={editingAdmin.name}
                    className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-sm text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Current Email
                  </label>
                  <input
                    readOnly
                    value={editingAdmin.email}
                    className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-sm text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    New Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    placeholder="new.admin@shishumandir.org"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#168D45] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Confirm New Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={confirmAdminEmail}
                    onChange={(e) => setConfirmAdminEmail(e.target.value)}
                    placeholder="Re-enter new email"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#168D45] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Reason for Change *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={changeReason}
                    onChange={(e) => setChangeReason(e.target.value)}
                    placeholder="Reason for updating this Admin's email..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#168D45] focus:outline-none"
                  />
                </div>
                <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingAdmin(null)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#0D642F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#168D45] cursor-pointer"
                  >
                    Submit Email Change
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Confirm submitting email change for <strong>{editingAdmin.name}</strong>?
                </p>
                <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1">
                  <p className="text-slate-500">Previous: {editingAdmin.email}</p>
                  <p className="font-semibold text-[#0D642F]">New: {newAdminEmail.trim()}</p>
                  <p className="text-slate-500">Reason: {changeReason.trim()}</p>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setAdminConfirmOpen(false)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    onClick={confirmAdminChange}
                    className="rounded-xl bg-[#0D642F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#168D45] cursor-pointer"
                  >
                    Confirm &amp; Submit
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Verify Email Confirmation Dialog */}
      {verifyTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-[#168D45]" />
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Complete Email Verification
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Verify and apply the new email address for{' '}
              <strong>{verifyTarget.accountName}</strong>?
            </p>
            <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1">
              <p className="text-slate-500">Old Email: {verifyTarget.previousEmail}</p>
              <p className="font-semibold text-[#0D642F]">
                New Email: {verifyTarget.newEmail}
              </p>
              <p className="text-slate-500">Request Date: {verifyTarget.requestDate}</p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setVerifyTargetId(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  verifyEmailChange(verifyTarget.requestId);
                  setVerifyTargetId(null);
                }}
                className="rounded-xl bg-[#168D45] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D642F] cursor-pointer"
              >
                Verify &amp; Update Email
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Admin Details Modal */}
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
                <span className="text-slate-500">Joined:</span> {viewingAdmin.joinedDate}
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  const target = viewingAdmin;
                  setViewingAdmin(null);
                  openChangeAdminEmail(target);
                }}
                className="rounded-xl bg-[#0D642F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#168D45] cursor-pointer"
              >
                Change Email
              </button>
              <button
                onClick={() => setViewingAdmin(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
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
