import React from 'react';
import { ShieldCheck, Mail, MapPin, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProfilePage: React.FC = () => {
  const { session, resetDemoData } = useApp();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 font-heading">My Profile</h1>
        <p className="mt-1 text-sm text-slate-600">
          Account details and role permissions for the current session.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <img
            src={session?.avatarUrl}
            alt={session?.name}
            className="h-20 w-20 rounded-2xl object-cover ring-4 ring-slate-100"
          />
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              {session?.role === 'super-admin' ? 'Super Admin' : 'Hub Admin'}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900 font-heading">
              {session?.name}
            </h2>
            <p className="text-sm text-slate-500">ID: {session?.userId}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-sm">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500 flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              Email Address
            </p>
            <p className="mt-1 font-medium text-slate-900">{session?.email}</p>
            {session?.role === 'admin' && (
              <p className="mt-1 text-[11px] text-slate-500">
                Managed centrally by Super Admin
              </p>
            )}
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              Scope / Assignment
            </p>
            <p className="mt-1 font-medium text-slate-900">
              {session?.role === 'super-admin'
                ? 'All Shishu Mandir Hubs (Central)'
                : session?.assignedHub || 'Indiranagar Women Auto Hub'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Reset Prototype Data</p>
            <p className="text-xs text-slate-500">
              Restore all drivers, hubs, and approval requests to initial demo state.
            </p>
          </div>
          <button
            onClick={resetDemoData}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
