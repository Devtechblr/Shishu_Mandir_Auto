import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, UserCog, ArrowRight, Sparkles, ClipboardList } from 'lucide-react';

export const PortalSelector: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/40 to-amber-50/40 flex flex-col justify-center px-4 py-12">
      <div className="mx-auto max-w-6xl w-full">
        <div className="text-center space-y-3 mb-10">
          <div className="mx-auto mb-4 inline-flex items-center justify-center rounded-2xl bg-white p-3 shadow-md ring-1 ring-slate-200/80">
            <img
              src="/shishu-mandir-logo.jpg"
              alt="Shishu Mandir Logo"
              className="h-24 w-auto object-contain"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#168D45]/25 bg-white px-4 py-1.5 text-xs font-semibold text-[#0D642F] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#F5A614]" />
              <span>Shishu Mandir Mobility Initiative</span>
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-heading">
            Women Auto Driver Management System
          </h1>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-slate-600">
            Empowering women auto drivers with safe, organized hub operations, transparent
            onboarding, and governance. Select your portal to continue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Registration Portal Card */}
          <Link
            to="/registration/login"
            className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F5A614] hover:shadow-xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5A614] text-slate-950 shadow-md">
              <ClipboardList className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900 font-heading">Registration Portal</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Register new lady drivers step by step: application, house visit, LL test, training,
              DL test and auto allotment.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0D642F] group-hover:gap-3 transition-all">
              <span>Go to Registration Login</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>

          {/* Admin Portal Card */}
          <Link
            to="/admin/login"
            className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#168D45] hover:shadow-xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#168D45] text-white shadow-md">
              <UserCog className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900 font-heading">
              Admin Operations Portal
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Manage hub drivers, register new women auto drivers, submit profile updates,
              track approval requests, and export Excel reports.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0D642F] group-hover:gap-3 transition-all">
              <span>Go to Admin Login</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>

          {/* Super Admin Portal Card */}
          <Link
            to="/super-admin/login"
            className="group relative rounded-2xl border border-[#0D642F] bg-gradient-to-br from-[#0D642F] to-[#073619] p-7 text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5A614] text-slate-950 shadow-md">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white font-heading">
              Super Admin Governance Portal
            </h2>
            <p className="mt-2 text-sm text-emerald-100/85 leading-relaxed">
              Review and approve driver registrations and profile updates, inspect
              documents, manage Admin accounts, and oversee all hubs.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F5A614] group-hover:gap-3 transition-all">
              <span>Go to Super Admin Login</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
