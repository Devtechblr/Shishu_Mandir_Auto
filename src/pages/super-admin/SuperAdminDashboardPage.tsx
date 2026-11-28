import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  ClipboardCheck,
  Route,
  IndianRupee,
  ArrowRight,
  TrendingUp,
  Activity,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';

export const SuperAdminDashboardPage: React.FC = () => {
  const { drivers, hubs, approvalRequests, activityLogs } = useApp();

  const totalDrivers = drivers.length;
  const activeDrivers = drivers.filter((d) => d.status === 'Active').length;
  const pendingApprovals = approvalRequests.filter(
    (r) => r.status === 'Pending Approval'
  ).length;
  const totalKmDriven = drivers.reduce((sum, d) => sum + (d.distanceKm || 0), 0);
  const totalMoneyEarned = drivers.reduce((sum, d) => sum + (d.earningsInr || 0), 0);

  const recentRegistrations = [...drivers]
    .sort((a, b) => b.joinedDate.localeCompare(a.joinedDate))
    .slice(0, 4);

  const pendingList = approvalRequests.filter((r) => r.status === 'Pending Approval');

  const monthlyKilometres = [
    { month: 'Jun', km: 28400 },
    { month: 'Jul', km: 32100 },
    { month: 'Aug', km: 30600 },
    { month: 'Sep', km: 35800 },
    { month: 'Oct', km: 34200 },
    { month: 'Nov', km: 39500 },
  ];
  const maxKm = Math.max(...monthlyKilometres.map((m) => m.km));
  const totalSixMonthKm = monthlyKilometres.reduce((sum, m) => sum + m.km, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Super Admin Governance Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Central oversight of women auto drivers, pending approvals, hubs, and hub admins.
          </p>
        </div>
        <Link
          to="/super-admin/approvals"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D642F] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#168D45] transition-colors"
        >
          <ClipboardCheck className="h-4 w-4 text-[#F5A614]" />
          <span>Review Pending Approvals ({pendingApprovals})</span>
        </Link>
      </div>

      {/* 5 Required Super Admin Cards */}
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
        <StatCard
          title="Total Drivers"
          value={totalDrivers}
          subtitle="Across all hubs"
          icon={Users}
          accent="navy"
          to="/super-admin/drivers"
        />
        <StatCard
          title="Active Drivers"
          value={activeDrivers}
          subtitle="On-duty today"
          icon={UserCheck}
          accent="green"
          to="/super-admin/drivers/active"
        />
        <StatCard
          title="Pending Approvals"
          value={pendingApprovals}
          subtitle="Awaiting your review"
          icon={ClipboardCheck}
          accent="amber"
          to="/super-admin/approvals"
        />
        <StatCard
          title="Total KM Driven"
          value={`${totalKmDriven.toLocaleString('en-IN')} KM`}
          subtitle="Per day total • All drivers"
          trend="Per day"
          icon={Route}
          accent="sky"
          to="/super-admin/analytics/distance"
        />
        <StatCard
          title="Total Money Earned"
          value={`₹${totalMoneyEarned.toLocaleString('en-IN')}`}
          subtitle="Per day total • Completed rides"
          trend="Per day"
          icon={IndianRupee}
          accent="green"
          to="/super-admin/analytics/earnings"
        />
      </div>

      {/* Analytics & Hub Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#168D45]" />
                Total Kilometre Overview
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Monthly passenger pickup &amp; drop distance across all hubs ({totalSixMonthKm.toLocaleString()} km total)
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#0D642F]">
              Last 6 Months
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-44 pt-4">
            {monthlyKilometres.map((item) => {
              const pct = Math.round((item.km / maxKm) * 100);
              return (
                <div key={item.month} className="flex flex-col items-center gap-1.5 sm:gap-2 h-full justify-end min-w-0">
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 text-center leading-tight">
                    <span className="sm:hidden">{(item.km / 1000).toFixed(0)}k</span>
                    <span className="hidden sm:inline">{(item.km / 1000).toFixed(1)}k km</span>
                  </span>
                  <div className="w-full max-w-[44px] rounded-t-xl bg-slate-100 h-28 flex items-end overflow-hidden">
                    <div
                      className="w-full rounded-t-xl bg-gradient-to-t from-[#0D642F] via-[#168D45] to-[#F5A614]"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] sm:text-xs font-medium text-slate-500">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hub-wise Driver Distribution */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 font-heading">
              Hub-wise Distribution
            </h2>
            <Link
              to="/super-admin/hubs"
              className="text-xs font-semibold text-purple-700 hover:underline"
            >
              Manage
            </Link>
          </div>
          <div className="space-y-3.5">
            {hubs.map((hub) => {
              const count = drivers.filter((d) => d.assignedHubId === hub.id).length;
              const pct = Math.round((count / Math.max(totalDrivers, 1)) * 100);
              return (
                <div key={hub.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 truncate pr-2">{hub.name}</span>
                    <span className="font-semibold text-slate-700 shrink-0">{count}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#168D45]"
                      style={{ width: `${Math.max(pct, 8)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Pending Approvals, Recent Registrations, Recent Admin Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 font-heading">
              Pending Approval Requests
            </h2>
            <Link
              to="/super-admin/approvals"
              className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:underline"
            >
              <span>Review</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {pendingList.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                All caught up! No pending requests.
              </p>
            ) : (
              pendingList.slice(0, 4).map((req) => (
                <Link
                  key={req.requestId}
                  to="/super-admin/approvals"
                  className="block rounded-xl border border-purple-100 bg-purple-50/40 p-3 hover:bg-purple-50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">{req.driverName}</p>
                    <StatusBadge status={req.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {req.requestType} • by {req.submittedBy}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 font-heading">
              Recent Driver Registrations
            </h2>
            <Link
              to="/super-admin/drivers"
              className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:underline"
            >
              <span>Directory</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentRegistrations.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={d.photoUrl}
                    alt={d.fullName}
                    className="h-9 w-9 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{d.fullName}</p>
                    <p className="text-xs text-slate-500 truncate">{d.assignedHubName}</p>
                  </div>
                </div>
                <StatusBadge status={d.verificationStatus} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-600" />
              Recent Admin Activities
            </h2>
          </div>
          <div className="space-y-3">
            {activityLogs.slice(0, 5).map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-xs space-y-1"
              >
                <p className="text-slate-900">
                  <span className="font-semibold">{log.actorName}</span> {log.action}
                </p>
                <div className="flex items-center justify-between text-slate-500">
                  <span className="font-medium text-purple-700 truncate pr-2">{log.target}</span>
                  <span className="shrink-0">{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
