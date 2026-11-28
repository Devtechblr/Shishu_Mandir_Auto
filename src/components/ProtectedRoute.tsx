import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { AccessDeniedPage } from '../pages/shared/AccessDeniedPage';

interface ProtectedRouteProps {
  allowedRole: UserRole;
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  allowedRole,
  children,
}) => {
  const { session } = useApp();
  const location = useLocation();

  if (!session) {
    return (
      <Navigate
        to={allowedRole === 'super-admin' ? '/super-admin/login' : '/admin/login'}
        replace
      />
    );
  }

  if (session.role !== allowedRole) {
    if (
      session.role === 'admin' &&
      location.pathname.includes('/super-admin/settings/email-management')
    ) {
      return <AccessDeniedPage />;
    }

    // Prevent Admin from accessing Super Admin routes and vice versa
    return (
      <Navigate
        to={
          session.role === 'super-admin'
            ? '/super-admin/dashboard'
            : '/admin/dashboard'
        }
        replace
      />
    );
  }

  return <>{children}</>;
};
