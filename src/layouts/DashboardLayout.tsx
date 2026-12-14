import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  ClipboardCheck,
  MapPin,
  FileSpreadsheet,
  UserCircle,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  UserCog,
  Settings,
  BarChart3,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  Mail,
  FilePlus2,
  ListChecks,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

interface DashboardLayoutProps {
  role: UserRole;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ role }) => {
  const { session, logout, approvalRequests, applications } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const pendingCount = approvalRequests.filter(
    (r) => r.status === 'Pending Approval'
  ).length;

  const isSuperAdmin = role === 'super-admin';
  const isRegAdmin = role === 'registration-admin';
  const openApplications = applications.filter((a) => a.status === 'In Progress').length;
  const roleTitle = isSuperAdmin ? 'Super Admin' : isRegAdmin ? 'Registration Admin' : 'Hub Admin';
  const basePath = isSuperAdmin ? '/super-admin' : isRegAdmin ? '/registration' : '/admin';

  const adminNav = [
    { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Driver Management', to: '/admin/drivers', icon: Users },
    { label: 'Add Driver', to: '/admin/drivers/add', icon: UserPlus },
    {
      label: 'Approval Requests',
      to: '/admin/approvals',
      icon: ClipboardCheck,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    { label: 'Hubs', to: '/admin/hubs', icon: MapPin },
    { label: 'Reports & Downloads', to: '/admin/reports', icon: FileSpreadsheet },
    { label: 'Profile', to: '/admin/profile', icon: UserCircle },
  ];

  const superAdminNav = [
    { label: 'Dashboard', to: '/super-admin/dashboard', icon: LayoutDashboard },
    { label: 'Driver Management', to: '/super-admin/drivers', icon: Users },
    {
      label: 'Approval Management',
      to: '/super-admin/approvals',
      icon: ClipboardCheck,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    {
      label: 'Driver Applications',
      to: '/super-admin/applications',
      icon: ListChecks,
      badge: openApplications > 0 ? openApplications : undefined,
    },
    { label: 'Hubs', to: '/super-admin/hubs', icon: MapPin },
    { label: 'Admin Management', to: '/super-admin/admins', icon: UserCog },
    { label: 'Reports & Analytics', to: '/super-admin/reports', icon: BarChart3 },
    { label: 'Settings', to: '/super-admin/settings', icon: Settings },
    {
      label: 'Email Management',
      to: '/super-admin/settings/email-management',
      icon: Mail,
    },
    { label: 'Profile', to: '/super-admin/profile', icon: UserCircle },
  ];

  const registrationNav = [
    { label: 'Dashboard', to: '/registration/dashboard', icon: LayoutDashboard },
    { label: 'New Application', to: '/registration/applications/new', icon: FilePlus2 },
    {
      label: 'Applications',
      to: '/registration/applications',
      icon: ListChecks,
      badge: openApplications > 0 ? openApplications : undefined,
    },
    { label: 'Registered Drivers', to: '/registration/drivers', icon: Users },
    { label: 'Profile', to: '/registration/profile', icon: UserCircle },
  ];

  const navItems = isSuperAdmin ? superAdminNav : isRegAdmin ? registrationNav : adminNav;

  const handleLogout = () => {
    logout();
    navigate(`${basePath}/login`);
  };

  const sidebarTheme = isSuperAdmin
    ? 'bg-gradient-to-b from-[#083D1C] via-[#0D642F] to-[#062912] text-emerald-50'
    : 'bg-gradient-to-b from-[#0D642F] via-[#0B5528] to-[#073619] text-emerald-50';

  const activeLinkTheme = isSuperAdmin
    ? 'bg-[#F5A614] text-slate-950 font-semibold shadow-md shadow-black/20'
    : 'bg-[#168D45] text-white font-semibold shadow-md shadow-black/20 ring-1 ring-white/15';

  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => {
    const collapsed = !isMobile && sidebarCollapsed;
    return (
      <div className="flex h-full flex-col">
        {/* Brand Header */}
        <div
          className={`flex items-center border-b border-white/10 py-4 ${
            collapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-inner">
              <img
                src="/shishu-mandir-logo.jpg"
                alt="Shishu Mandir Logo"
                className="h-full w-full object-contain"
              />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <h1 className="text-base font-bold tracking-tight text-white font-heading leading-tight truncate">
                  Shishu Mandir
                </h1>
                <p className="text-[11px] font-medium text-white/65 truncate">
                  {isSuperAdmin ? 'Super Admin Portal' : isRegAdmin ? 'Registration Portal' : 'Admin Operations'}
                </p>
              </div>
            )}
          </div>
          {isMobile ? (
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-2 text-white/80 hover:bg-white/10 lg:hidden cursor-pointer"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            !collapsed && (
              <button
                onClick={() => setSidebarCollapsed(true)}
                className="hidden lg:inline-flex rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            )
          )}
        </div>

        {/* Role Pill */}
        {!collapsed && (
          <div className="px-4 pt-4 pb-2">
            <div
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium border ${
                isSuperAdmin
                  ? 'bg-[#F5A614]/15 border-[#F5A614]/35 text-amber-100'
                  : 'bg-white/10 border-white/15 text-emerald-50'
              }`}
            >
              <ShieldCheck
                className={`h-4 w-4 shrink-0 ${
                  isSuperAdmin ? 'text-[#F5A614]' : 'text-emerald-300'
                }`}
              />
              <span className="truncate">
                {isSuperAdmin
                  ? 'Full Governance Access'
                  : isRegAdmin ? 'Registration Admin' : session?.assignedHub || 'Hub Admin'}
              </span>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center rounded-xl py-3 lg:py-2.5 text-sm font-medium transition-all duration-150 ${
                    collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                  } ${
                    isActive
                      ? activeLinkTheme
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </span>
                {!collapsed && item.badge !== undefined && (
                  <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F5A614] px-1.5 text-[11px] font-bold text-slate-950">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={handleLogout}
            title={collapsed ? 'Logout' : undefined}
            className={`flex w-full items-center rounded-xl py-3 lg:py-2.5 text-sm font-medium text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 transition-colors cursor-pointer ${
              collapsed ? 'justify-center px-2' : 'gap-3 px-3.5'
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 z-30 transition-all duration-200 ${
          sidebarCollapsed ? 'lg:w-20' : 'lg:w-68'
        } ${sidebarTheme}`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className={`relative z-50 w-72 max-w-[85vw] flex flex-col shadow-2xl ${sidebarTheme}`}>
            <SidebarContent isMobile />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div
        className={`flex flex-1 flex-col min-w-0 transition-all duration-200 ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-68'
        }`}
      >
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 lg:hidden cursor-pointer shrink-0"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            {sidebarCollapsed && (
              <button
                onClick={() => setSidebarCollapsed(false)}
                className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
                title="Expand sidebar"
                aria-label="Expand sidebar"
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
            )}
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-2 w-2 rounded-full bg-[#168D45] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-700 truncate lg:hidden">
                Shishu Mandir
              </span>
              <span className="hidden lg:inline text-xs font-medium text-slate-500 truncate">
                Women Auto Driver Management System
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              onClick={() =>
                navigate(
                  isSuperAdmin ? '/super-admin/approvals' : '/admin/approvals'
                )
              }
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              title="Approval Requests"
              aria-label="Approval Requests"
            >
              <Bell className="h-4 w-4" />
              {pendingCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F5A614] text-[10px] font-bold text-slate-950">
                  {pendingCount}
                </span>
              )}
            </button>

            <div className="hidden sm:block h-6 w-px bg-slate-200" />

            <button
              onClick={() =>
                navigate(`${basePath}/profile`)
              }
              className="flex items-center gap-2.5 rounded-xl p-1 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <img
                src={session?.avatarUrl}
                alt={session?.name}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-slate-100 shrink-0"
              />
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-slate-900 leading-none">
                  {session?.name}
                </p>
                <p className="mt-1 text-xs text-slate-500 leading-none">
                  {roleTitle}
                </p>
              </div>
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
