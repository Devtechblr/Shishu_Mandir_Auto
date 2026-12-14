import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastContainer } from './components/ToastContainer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './layouts/DashboardLayout';

import { PortalSelector } from './pages/PortalSelector';
import { AdminLoginPage } from './pages/auth/AdminLoginPage';
import { SuperAdminLoginPage } from './pages/auth/SuperAdminLoginPage';

import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AddDriverPage } from './pages/admin/AddDriverPage';
import { EditDriverPage } from './pages/admin/EditDriverPage';
import { AdminApprovalsPage } from './pages/admin/AdminApprovalsPage';

import { SuperAdminDashboardPage } from './pages/super-admin/SuperAdminDashboardPage';
import { SuperAdminApprovalsPage } from './pages/super-admin/SuperAdminApprovalsPage';
import { AdminManagementPage } from './pages/super-admin/AdminManagementPage';
import { SettingsPage } from './pages/super-admin/SettingsPage';
import { EmailManagementPage } from './pages/super-admin/EmailManagementPage';

import { DriverManagementPage } from './pages/shared/DriverManagementPage';
import { FilteredDriversPage } from './pages/shared/FilteredDriversPage';
import { HubManagementPage } from './pages/shared/HubManagementPage';
import { ReportsPage } from './pages/shared/ReportsPage';
import { ProfilePage } from './pages/shared/ProfilePage';
import { DistanceAnalyticsPage } from './pages/super-admin/DistanceAnalyticsPage';
import { EarningsAnalyticsPage } from './pages/super-admin/EarningsAnalyticsPage';

import { RegistrationDashboardPage } from './pages/registration/RegistrationDashboardPage';
import { NewApplicationPage } from './pages/registration/NewApplicationPage';
import { ApplicationsPage } from './pages/registration/ApplicationsPage';
import { ApplicationDetailPage } from './pages/registration/ApplicationDetailPage';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Entry & Separate Login Pages */}
          <Route path="/" element={<PortalSelector />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/super-admin/login" element={<SuperAdminLoginPage />} />
          <Route path="/registration/login" element={<AdminLoginPage role="registration-admin" />} />

          {/* Registration Admin: new driver applications, step by step */}
          <Route
            path="/registration"
            element={
              <ProtectedRoute allowedRole="registration-admin">
                <DashboardLayout role="registration-admin" />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/registration/dashboard" replace />} />
            <Route path="dashboard" element={<RegistrationDashboardPage />} />
            <Route path="applications" element={<ApplicationsPage basePath="/registration" canCreate />} />
            <Route path="applications/new" element={<NewApplicationPage basePath="/registration" />} />
            <Route path="applications/:id" element={<ApplicationDetailPage basePath="/registration" canAct />} />
            <Route path="drivers" element={<DriverManagementPage role="registration-admin" />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Admin Portal Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="admin">
                <DashboardLayout role="admin" />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="drivers" element={<DriverManagementPage role="admin" />} />
            <Route
              path="drivers/active"
              element={<FilteredDriversPage role="admin" mode="active" />}
            />
            <Route
              path="drivers/absent"
              element={<FilteredDriversPage role="admin" mode="absent" />}
            />
            <Route path="drivers/add" element={<AddDriverPage />} />
            <Route path="drivers/edit/:id" element={<EditDriverPage />} />
            <Route path="approvals" element={<AdminApprovalsPage />} />
            <Route path="hubs" element={<HubManagementPage role="admin" />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Super Admin Portal Routes */}
          <Route
            path="/super-admin"
            element={
              <ProtectedRoute allowedRole="super-admin">
                <DashboardLayout role="super-admin" />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/super-admin/dashboard" replace />} />
            <Route path="dashboard" element={<SuperAdminDashboardPage />} />
            <Route
              path="drivers"
              element={<DriverManagementPage role="super-admin" />}
            />
            <Route
              path="drivers/active"
              element={<FilteredDriversPage role="super-admin" mode="active" />}
            />
            <Route path="analytics/distance" element={<DistanceAnalyticsPage />} />
            <Route path="analytics/earnings" element={<EarningsAnalyticsPage />} />
            <Route path="approvals" element={<SuperAdminApprovalsPage />} />
            <Route path="applications" element={<ApplicationsPage basePath="/super-admin" canCreate />} />
            <Route path="applications/new" element={<NewApplicationPage basePath="/super-admin" />} />
            <Route path="applications/:id" element={<ApplicationDetailPage basePath="/super-admin" canAct />} />
            <Route path="hubs" element={<HubManagementPage role="super-admin" />} />
            <Route path="admins" element={<AdminManagementPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route
              path="settings/email-management"
              element={<EmailManagementPage />}
            />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
