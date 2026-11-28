import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Route,
  MapPin,
  Users,
  TrendingUp,
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { useApp } from '../../context/AppContext';
import { Breadcrumb } from '../../components/Breadcrumb';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';

export const DistanceAnalyticsPage: React.FC = () => {
  const { drivers, hubs, showToast } = useApp();
  const navigate = useNavigate();

  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [search, setSearch] = useState('');
  const [hubFilter, setHubFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const totalKm = useMemo(
    () => drivers.reduce((sum, d) => sum + (d.distanceKm || 0), 0),
    [drivers]
  );
  const activeKm = useMemo(
    () =>
      drivers
        .filter((d) => d.status === 'Active')
        .reduce((sum, d) => sum + (d.distanceKm || 0), 0),
    [drivers]
  );
  const avgKmPerDriver = drivers.length ? Math.round(totalKm / drivers.length) : 0;

  const hubBreakdown = useMemo(() => {
    return hubs
      .map((hub) => {
        const hubDrivers = drivers.filter((d) => d.assignedHubId === hub.id);
        const km = hubDrivers.reduce((sum, d) => sum + (d.distanceKm || 0), 0);
        return { hub, km, driverCount: hubDrivers.length };
      })
      .sort((a, b) => b.km - a.km);
  }, [hubs, drivers]);

  const topHub = hubBreakdown[0];

  const chartData = useMemo(() => {
    if (timeframe === 'daily') {
      return [
        { label: '08 AM', km: 280 },
        { label: '10 AM', km: 410 },
        { label: '12 PM', km: 390 },
        { label: '02 PM', km: 350 },
        { label: '04 PM', km: 470 },
        { label: '06 PM', km: 520 },
      ];
    }
    if (timeframe === 'monthly') {
      return [
        { label: 'Jun', km: 3420 },
        { label: 'Jul', km: 3890 },
        { label: 'Aug', km: 3710 },
        { label: 'Sep', km: 4320 },
        { label: 'Oct', km: 4510 },
        { label: 'Nov', km: 5000 },
      ];
    }
    return [
      { label: 'Mon', km: 1140 },
      { label: 'Tue', km: 1320 },
      { label: 'Wed', km: 1260 },
      { label: 'Thu', km: 1520 },
      { label: 'Fri', km: 1410 },
      { label: 'Sat', km: 1480 },
      { label: 'Sun', km: 960 },
    ];
  }, [timeframe]);

  const maxChartKm = Math.max(...chartData.map((d) => d.km), 1);

  const filteredDrivers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...drivers]
      .filter((d) => {
        const matchesSearch =
          !q ||
          d.fullName.toLowerCase().includes(q) ||
          d.id.toLowerCase().includes(q);
        const matchesHub = hubFilter === 'ALL' || d.assignedHubId === hubFilter;
        return matchesSearch && matchesHub;
      })
      .sort((a, b) => b.distanceKm - a.distanceKm);
  }, [drivers, search, hubFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredDrivers.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedDrivers = filteredDrivers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleExport = () => {
    const rows = filteredDrivers.map((d) => ({
      'Driver ID': d.id,
      'Driver Name': d.fullName,
      'Assigned Hub': d.assignedHubName,
      'Total Rides': d.totalRides,
      'Total KM Driven': d.distanceKm,
      'Avg KM / Ride': d.totalRides ? (d.distanceKm / d.totalRides).toFixed(1) : '0',
      Status: d.status,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Distance Analytics');
    XLSX.writeFile(wb, 'shishu-mandir-distance-analytics.xlsx');
    showToast({
      type: 'success',
      title: 'Excel Downloaded',
      message: 'Driver-wise distance report exported.',
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Breadcrumb
          items={[
            { label: 'Dashboard', to: '/super-admin/dashboard' },
            { label: 'Total KM Driven' },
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
                Distance &amp; Kilometre Analytics
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Organization-wide kilometres driven, hub breakdown, and driver-level distance
                metrics.
              </p>
            </div>
          </div>

          <button
            onClick={handleExport}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Export to Excel</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title="Total KM Driven"
          value={`${totalKm.toLocaleString()} KM`}
          subtitle="All registered drivers"
          icon={Route}
          accent="sky"
        />
        <StatCard
          title="Active Drivers KM"
          value={`${activeKm.toLocaleString()} KM`}
          subtitle="Currently active fleet"
          icon={TrendingUp}
          accent="green"
        />
        <StatCard
          title="Avg KM / Driver"
          value={`${avgKmPerDriver.toLocaleString()} KM`}
          subtitle={`Across ${drivers.length} drivers`}
          icon={Users}
          accent="amber"
        />
        <StatCard
          title="Top Hub Distance"
          value={topHub ? `${topHub.km.toLocaleString()} KM` : '0 KM'}
          subtitle={topHub?.hub.name || '—'}
          icon={MapPin}
          accent="purple"
        />
      </div>

      {/* Distance Chart + Hub-wise Kilometres */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 font-heading">
                Distance Trend
              </h2>
              <p className="text-xs text-slate-500">
                Switch between daily, weekly, and monthly kilometre totals
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-semibold">
              {(['daily', 'weekly', 'monthly'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`rounded-lg px-3 py-1.5 capitalize transition-colors cursor-pointer ${
                    timeframe === tf
                      ? 'bg-[#0D642F] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid gap-2 sm:gap-3 items-end h-44 pt-4 ${
              chartData.length === 7 ? 'grid-cols-7' : 'grid-cols-6'
            }`}
          >
            {chartData.map((item) => {
              const pct = Math.round((item.km / maxChartKm) * 100);
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-1.5 h-full justify-end min-w-0"
                >
                  <span className="text-[10px] sm:text-xs font-bold text-slate-700 text-center">
                    {item.km.toLocaleString()}
                  </span>
                  <div className="w-full max-w-[42px] rounded-t-xl bg-slate-100 h-28 flex items-end overflow-hidden">
                    <div
                      className="w-full rounded-t-xl bg-gradient-to-t from-[#0D642F] via-[#168D45] to-[#F5A614]"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] sm:text-xs font-medium text-slate-500">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hub-wise Kilometres */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 font-heading mb-4">
            Hub-wise Kilometres
          </h2>
          <div className="space-y-3.5">
            {hubBreakdown.map(({ hub, km, driverCount }) => {
              const pct = Math.round((km / Math.max(totalKm, 1)) * 100);
              return (
                <div key={hub.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-medium text-slate-800 truncate">
                      {hub.name} ({driverCount})
                    </span>
                    <span className="font-bold text-slate-900 shrink-0">
                      {km.toLocaleString()} KM
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#168D45]"
                      style={{ width: `${Math.max(pct, 6)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Driver-wise Kilometres Table */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search driver by name or ID..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2 text-sm focus:border-[#168D45] focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={hubFilter}
            onChange={(e) => {
              setHubFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-700 focus:border-[#168D45] focus:bg-white focus:outline-none"
          >
            <option value="ALL">All Hubs</option>
            {hubs.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Mobile Cards */}
        <div className="divide-y divide-slate-100 md:hidden">
          {paginatedDrivers.map((d) => (
            <div key={d.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={d.photoUrl} alt={d.fullName} className="h-9 w-9 rounded-full" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{d.fullName}</p>
                    <p className="text-xs text-slate-500 truncate">{d.assignedHubName}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#0D642F] shrink-0">
                  {d.distanceKm.toLocaleString()} KM
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <span>{d.totalRides} rides</span>
                <StatusBadge status={d.status} />
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3.5">Driver ID</th>
                <th className="px-4 py-3.5">Driver Name</th>
                <th className="px-4 py-3.5">Assigned Hub</th>
                <th className="px-4 py-3.5">Total Rides</th>
                <th className="px-4 py-3.5">Avg KM / Ride</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Total KM Driven</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {paginatedDrivers.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                    {d.id}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">{d.fullName}</td>
                  <td className="px-4 py-3.5 text-slate-600">{d.assignedHubName}</td>
                  <td className="px-4 py-3.5 text-slate-700">{d.totalRides}</td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {d.totalRides ? (d.distanceKm / d.totalRides).toFixed(1) : '0'} km
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={d.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold text-[#0D642F]">
                    {d.distanceKm.toLocaleString()} KM
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/50 px-4 py-3 text-xs text-slate-600">
          <p>
            Showing {filteredDrivers.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} to{' '}
            {Math.min(currentPage * pageSize, filteredDrivers.length)} of{' '}
            {filteredDrivers.length} drivers
          </p>
          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium disabled:opacity-40 cursor-pointer"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
