import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  MapPin,
  UserPlus,
  ClipboardCheck,
  FileSpreadsheet,
  ArrowRight,
  Clock,
  Activity,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';

export const AdminDashboardPage: React.FC = () => {
  const { drivers, hubs, approvalRequests, session } = useApp();

  const totalDrivers = drivers.length;
  const activeDrivers = drivers.filter((d) => d.status === 'Active').length;
  const absentDrivers = drivers.filter((d) => d.status === 'Absent').length;
  const totalHubs = hubs.length;

  const recentRegistrations = [...drivers]
    .sort((a, b) => b.joinedDate.localeCompare(a.joinedDate))
    .slice(0, 4);

  const recentlyUpdated = [...drivers]
    .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
    .slice(0, 4);

  const pendingRequests = approvalRequests.filter(
    (r) => r.status === 'Pending Approval'
  );

  const weeklyKilometres = [
    { day: 'Mon', active: 8, km: 1140 },
    { day: 'Tue', active: 9, km: 1320 },
    { day: 'Wed', active: 8, km: 1260 },
    { day: 'Thu', active: 10, km: 1520 },
    { day: 'Fri', active: 9, km: 1410 },
    { day: 'Sat', active: 9, km: 1480 },
    { day: 'Sun', active: 7, km: 960 },
  ];

  const maxKm = Math.max(...weeklyKilometres.map((d) => d.km));
  const totalWeeklyKm = weeklyKilometres.reduce((sum, d) => sum + d.km, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Welcome back, <span className="font-semibold text-slate-800">{session?.name}</span>.
            Here is today&apos;s women auto driver operations summary.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/drivers/add"
            className="inline-flex items-center gap-2 rounded-xl bg-[#168D45] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0D642F] transition-colors"
          >
            <UserPlus className="h-4 w-4" />
            <span>Add Driver</span>
          </Link>
          <Link
            to="/admin/reports"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
            <span>Export Reports</span>
          </Link>
        </div>
      </div>

      {/* Exactly 4 Primary Statistic Cards */}
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title="Total Drivers"
          value={totalDrivers}
          subtitle="Registered women auto drivers"
          icon={Users}
          accent="navy"
          trend="+2 this month"
          to="/admin/drivers"
        />
        <StatCard
          title="Total Active Drivers"
          value={activeDrivers}
          subtitle="Available for passenger pickups"
          icon={UserCheck}
          accent="green"
          trend={`${Math.round((activeDrivers / Math.max(totalDrivers, 1)) * 100)}% active`}
          to="/admin/drivers/active"
        />
        <StatCard
          title="Total Absent Drivers"
          value={absentDrivers}
          subtitle="Currently on leave / offline"
          icon={UserX}
          accent="amber"
          to="/admin/drivers/absent"
        />
        <StatCard
          title="Total Hubs"
          value={totalHubs}
          subtitle="Operational pickup hubs"
          icon={MapPin}
          accent="purple"
          to="/admin/hubs"
        />
      </div>

      {/* Quick Action Buttons */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-sm">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3">
          <Link
            to="/admin/drivers/add"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 hover:border-indigo-300 hover:bg-indigo-50/40 transition-all"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-950 text-white">
              <UserPlus className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">Register Driver</p>
              <p className="text-xs text-slate-500 truncate">New onboarding</p>
            </div>
          </Link>

          <Link
            to="/admin/approvals"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 hover:border-purple-300 hover:bg-purple-50/40 transition-all"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-700 text-white">
              <ClipboardCheck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">Track Approvals</p>
              <p className="text-xs text-slate-500 truncate">{pendingRequests.length} pending</p>
            </div>
          </Link>

          <Link
            to="/admin/hubs"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 hover:border-emerald-300 hover:bg-emerald-50/40 transition-all"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">View Hubs</p>
              <p className="text-xs text-slate-500 truncate">{totalHubs} locations</p>
            </div>
          </Link>

          <Link
            to="/admin/reports"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 hover:border-sky-300 hover:bg-sky-50/40 transition-all"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-600 text-white">
              <FileSpreadsheet className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">Excel Reports</p>
              <p className="text-xs text-slate-500 truncate">Download .xlsx</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Middle Row: Total Kilometre Overview & Hub Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Total Kilometre Overview */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#168D45]" />
                Total Kilometre Overview
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Weekly passenger pickup &amp; drop distance covered across hubs ({totalWeeklyKm.toLocaleString()} km total)
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <TrendingUp className="h-3.5 w-3.5" />
              +14.2% vs last week
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-3 items-end h-44 pt-4">
            {weeklyKilometres.map((item) => {
              const heightPct = Math.round((item.km / maxKm) * 100);
              return (
                <div key={item.day} className="flex flex-col items-center gap-1.5 sm:gap-2 h-full justify-end min-w-0">
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 text-center leading-tight">
                    <span className="sm:hidden">{(item.km / 1000).toFixed(1)}k</span>
                    <span className="hidden sm:inline">{item.km} km</span>
                  </span>
                  <div className="w-full max-w-[38px] rounded-t-xl bg-slate-100 h-28 flex items-end overflow-hidden">
                    <div
                      className="w-full rounded-t-xl bg-gradient-to-t from-[#0D642F] via-[#168D45] to-[#F5A614] transition-all duration-500"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-[11px] sm:text-xs font-medium text-slate-500">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Driver Distribution by Hub */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 font-heading">
              Driver Distribution by Hub
            </h2>
            <Link to="/admin/hubs" className="text-xs font-semibold text-indigo-700 hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3.5">
            {hubs.map((hub) => {
              const count = drivers.filter((d) => d.assignedHubId === hub.id).length;
              const pct = Math.min(100, Math.round((count / Math.max(totalDrivers, 1)) * 100));
              return (
                <div key={hub.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 truncate pr-2">{hub.name}</span>
                    <span className="font-semibold text-slate-700 shrink-0">{count} drivers</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${Math.max(pct, 8)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Registrations, Recently Updated, Pending Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Driver Registrations */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 font-heading">
              Recent Registrations
            </h2>
            <Link
              to="/admin/drivers"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
            >
              <span>All</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentRegistrations.map((driver) => (
              <div
                key={driver.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={driver.photoUrl}
                    alt={driver.fullName}
                    className="h-9 w-9 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {driver.fullName}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{driver.assignedHubName}</p>
                  </div>
                </div>
                <span className="text-[11px] font-medium text-slate-500 shrink-0">
                  {driver.joinedDate}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Updated Driver Details */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 font-heading">
              Recently Updated Drivers
            </h2>
            <Link
              to="/admin/drivers"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
            >
              <span>Manage</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentlyUpdated.map((driver) => (
              <div
                key={driver.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {driver.fullName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {driver.id} • Updated {driver.lastUpdated}
                  </p>
                </div>
                <StatusBadge status={driver.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approval Requests */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 font-heading">
              Pending Approvals
            </h2>
            <Link
              to="/admin/approvals"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
            >
              <span>Track all</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {pendingRequests.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                No pending approval requests right now.
              </p>
            ) : (
              pendingRequests.slice(0, 4).map((req) => (
                <div
                  key={req.requestId}
                  className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {req.driverName}
                    </p>
                    <StatusBadge status={req.status} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{req.requestType}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {req.submittedDate}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
