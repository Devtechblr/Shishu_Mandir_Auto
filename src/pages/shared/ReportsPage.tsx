import React from 'react';
import {
  FileSpreadsheet,
  Download,
  Users,
  UserCheck,
  UserX,
  MapPin,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  exportDriversToExcel,
  exportHubWiseReportToExcel,
} from '../../utils/excelExport';

export const ReportsPage: React.FC = () => {
  const { drivers, hubs, showToast } = useApp();

  const activeDrivers = drivers.filter((d) => d.status === 'Active');
  const absentDrivers = drivers.filter((d) => d.status === 'Absent');
  const recentDrivers = [...drivers].sort((a, b) =>
    b.joinedDate.localeCompare(a.joinedDate)
  );

  const reportCards = [
    {
      title: 'Total Driver Report',
      description:
        'Complete directory of all women auto drivers, contact details, licences, and verification status.',
      count: `${drivers.length} drivers`,
      icon: Users,
      accent: 'bg-indigo-50 text-indigo-800',
      onExport: () => {
        exportDriversToExcel(drivers, 'shishu-mandir-total-drivers.xlsx');
        showToast({
          type: 'success',
          title: 'Excel Downloaded',
          message: 'Total Driver Report exported as .xlsx',
        });
      },
    },
    {
      title: 'Active Driver Report',
      description:
        'Currently active women auto drivers available for passenger pickup and drop services.',
      count: `${activeDrivers.length} active`,
      icon: UserCheck,
      accent: 'bg-emerald-50 text-emerald-700',
      onExport: () => {
        exportDriversToExcel(activeDrivers, 'shishu-mandir-active-drivers.xlsx');
        showToast({
          type: 'success',
          title: 'Excel Downloaded',
          message: 'Active Driver Report exported as .xlsx',
        });
      },
    },
    {
      title: 'Absent Driver Report',
      description:
        'Drivers currently marked absent or on leave across all operational hubs.',
      count: `${absentDrivers.length} absent`,
      icon: UserX,
      accent: 'bg-amber-50 text-amber-700',
      onExport: () => {
        exportDriversToExcel(absentDrivers, 'shishu-mandir-absent-drivers.xlsx');
        showToast({
          type: 'success',
          title: 'Excel Downloaded',
          message: 'Absent Driver Report exported as .xlsx',
        });
      },
    },
    {
      title: 'Hub-wise Driver Report',
      description:
        'Summary of driver capacity, active/absent breakdown, and verification counts per hub.',
      count: `${hubs.length} hubs`,
      icon: MapPin,
      accent: 'bg-purple-50 text-purple-700',
      onExport: () => {
        exportHubWiseReportToExcel(hubs, drivers, 'shishu-mandir-hub-wise-report.xlsx');
        showToast({
          type: 'success',
          title: 'Excel Downloaded',
          message: 'Hub-wise Driver Report exported as .xlsx',
        });
      },
    },
    {
      title: 'Driver Registration Report',
      description:
        'Chronological onboarding report ordered by driver joining date and verification status.',
      count: `${recentDrivers.length} records`,
      icon: UserPlus,
      accent: 'bg-sky-50 text-sky-700',
      onExport: () => {
        exportDriversToExcel(recentDrivers, 'shishu-mandir-registration-report.xlsx');
        showToast({
          type: 'success',
          title: 'Excel Downloaded',
          message: 'Driver Registration Report exported as .xlsx',
        });
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Reports &amp; Excel Downloads
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Generate and download real Excel (.xlsx) spreadsheets directly from current
            system data.
          </p>
        </div>
        <button
          onClick={() => {
            exportDriversToExcel(drivers, 'shishu-mandir-master-report.xlsx');
            showToast({
              type: 'success',
              title: 'Master Excel Downloaded',
              message: 'All driver records exported to Excel.',
            });
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          <FileSpreadsheet className="h-4 w-4" />
          <span>Download Master Excel</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reportCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {card.count}
                  </span>
                </div>
                <h2 className="text-base font-bold text-slate-900 font-heading">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <button
                onClick={card.onExport}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download Excel</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
