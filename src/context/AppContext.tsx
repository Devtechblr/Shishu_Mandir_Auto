import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivityLog,
  AdminAccount,
  ApprovalRequest,
  AuthSession,
  Driver,
  EmailChangeRequest,
  Hub,
  UserRole,
} from '../types';
import {
  INITIAL_ACTIVITY_LOGS,
  INITIAL_ADMINS,
  INITIAL_APPROVAL_REQUESTS,
  INITIAL_DRIVERS,
  INITIAL_EMAIL_CHANGE_HISTORY,
  INITIAL_HUBS,
  INITIAL_ORGANIZATION_EMAIL,
} from '../data/mockData';

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message?: string;
}

interface AppContextType {
  session: AuthSession | null;
  drivers: Driver[];
  hubs: Hub[];
  approvalRequests: ApprovalRequest[];
  admins: AdminAccount[];
  activityLogs: ActivityLog[];
  toasts: ToastMessage[];
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  login: (role: UserRole, email: string) => void;
  logout: () => void;
  submitNewDriverRequest: (driverData: Driver, asDraft?: boolean) => ApprovalRequest;
  submitEditDriverRequest: (
    driverId: string,
    previousData: Partial<Driver>,
    proposedData: Partial<Driver>,
    asDraft?: boolean
  ) => ApprovalRequest;
  submitDraftRequest: (requestId: string) => void;
  approveRequest: (requestId: string) => void;
  rejectRequest: (requestId: string, reason: string) => void;
  toggleDriverStatus: (driverId: string) => void;
  addAdmin: (admin: Omit<AdminAccount, 'id' | 'joinedDate' | 'lastActive' | 'avatarUrl'>) => void;
  updateAdmin: (id: string, updates: Partial<AdminAccount>) => void;
  toggleAdminStatus: (id: string) => void;
  addHub: (hub: Omit<Hub, 'id' | 'establishedDate'>) => void;
  organizationEmail: string;
  emailChangeHistory: EmailChangeRequest[];
  requestEmailChange: (payload: {
    targetType: 'Organization' | 'Admin';
    targetId: string;
    accountName: string;
    previousEmail: string;
    newEmail: string;
    reason?: string;
  }) => EmailChangeRequest;
  verifyEmailChange: (requestId: string) => void;
  rejectEmailChange: (requestId: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEYS = {
  SESSION: 'sm_auth_session_v1',
  DRIVERS: 'sm_drivers_v1',
  HUBS: 'sm_hubs_v1',
  REQUESTS: 'sm_requests_v1',
  ADMINS: 'sm_admins_v1',
  LOGS: 'sm_logs_v1',
  ORG_EMAIL: 'sm_org_email_v1',
  EMAIL_HISTORY: 'sm_email_history_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() =>
    loadFromStorage<AuthSession | null>(STORAGE_KEYS.SESSION, null)
  );
  const [drivers, setDrivers] = useState<Driver[]>(() => {
    const loaded = loadFromStorage<Driver[]>(STORAGE_KEYS.DRIVERS, INITIAL_DRIVERS);
    return loaded.map((d) => {
      const seed = INITIAL_DRIVERS.find((init) => init.id === d.id);
      return {
        ...d,
        distanceKm: d.distanceKm ?? seed?.distanceKm ?? 0,
        earningsInr: d.earningsInr ?? seed?.earningsInr ?? 0,
        lastActiveAt: d.lastActiveAt ?? seed?.lastActiveAt ?? d.lastUpdated,
        absenceDate: d.absenceDate ?? seed?.absenceDate,
        absenceReason: d.absenceReason ?? seed?.absenceReason,
      };
    });
  });
  const [hubs, setHubs] = useState<Hub[]>(() =>
    loadFromStorage<Hub[]>(STORAGE_KEYS.HUBS, INITIAL_HUBS)
  );
  const [approvalRequests, setApprovalRequests] = useState<ApprovalRequest[]>(() =>
    loadFromStorage<ApprovalRequest[]>(STORAGE_KEYS.REQUESTS, INITIAL_APPROVAL_REQUESTS)
  );
  const [admins, setAdmins] = useState<AdminAccount[]>(() =>
    loadFromStorage<AdminAccount[]>(STORAGE_KEYS.ADMINS, INITIAL_ADMINS)
  );
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() =>
    loadFromStorage<ActivityLog[]>(STORAGE_KEYS.LOGS, INITIAL_ACTIVITY_LOGS)
  );
  const [organizationEmail, setOrganizationEmail] = useState<string>(() =>
    loadFromStorage<string>(STORAGE_KEYS.ORG_EMAIL, INITIAL_ORGANIZATION_EMAIL)
  );
  const [emailChangeHistory, setEmailChangeHistory] = useState<EmailChangeRequest[]>(() =>
    loadFromStorage<EmailChangeRequest[]>(
      STORAGE_KEYS.EMAIL_HISTORY,
      INITIAL_EMAIL_CHANGE_HISTORY
    )
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  }, [session]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DRIVERS, JSON.stringify(drivers));
  }, [drivers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.HUBS, JSON.stringify(hubs));
  }, [hubs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(approvalRequests));
  }, [approvalRequests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(admins));
  }, [admins]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORG_EMAIL, JSON.stringify(organizationEmail));
  }, [organizationEmail]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.EMAIL_HISTORY,
      JSON.stringify(emailChangeHistory)
    );
  }, [emailChangeHistory]);

  const showToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addLog = (
    action: string,
    target: string,
    type: ActivityLog['type'],
    actorOverride?: { name: string; role: UserRole }
  ) => {
    const actorName = actorOverride?.name || session?.name || 'System';
    const actorRole = actorOverride?.role || session?.role || 'admin';
    const newLog: ActivityLog = {
      id: `LOG-${Date.now().toString().slice(-5)}`,
      actorName,
      actorRole,
      action,
      target,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      type,
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  const login = (role: UserRole, email: string) => {
    if (role === 'super-admin') {
      const superSession: AuthSession = {
        role: 'super-admin',
        userId: 'SA-001',
        name: 'Dr. Vasundhara Kulkarni',
        email: email || 'superadmin@shishumandir.org',
        avatarUrl:
          'https://api.dicebear.com/9.x/initials/svg?seed=Vasundhara%20Kulkarni&backgroundColor=4c1d95&textColor=ffffff&fontWeight=600',
      };
      setSession(superSession);
      showToast({
        type: 'success',
        title: 'Welcome back, Super Admin',
        message: 'Signed in to Shishu Mandir Governance Portal.',
      });
    } else {
      const matchedAdmin = admins.find(
        (a) => a.email.toLowerCase() === email.toLowerCase()
      );
      const adminSession: AuthSession = {
        role: 'admin',
        userId: matchedAdmin?.id || 'ADM-001',
        name: matchedAdmin?.name || 'Priya Sharma',
        email: email || matchedAdmin?.email || 'priya.sharma@shishumandir.org',
        assignedHub: matchedAdmin?.assignedHub || 'Indiranagar Women Auto Hub',
        avatarUrl:
          matchedAdmin?.avatarUrl ||
          'https://api.dicebear.com/9.x/initials/svg?seed=Priya%20Sharma&backgroundColor=1e3a8a&textColor=ffffff&fontWeight=600',
      };
      setSession(adminSession);
      showToast({
        type: 'success',
        title: 'Welcome back, Admin',
        message: `Signed in as ${adminSession.name}.`,
      });
    }
  };

  const logout = () => {
    setSession(null);
    showToast({
      type: 'info',
      title: 'Signed out',
      message: 'Your session has been ended safely.',
    });
  };

  const submitNewDriverRequest = (driverData: Driver, asDraft = false): ApprovalRequest => {
    const reqNum = approvalRequests.length + 42;
    const requestId = `REQ-2026-0${reqNum}`;
    const today = new Date().toISOString().slice(0, 10);

    const newReq: ApprovalRequest = {
      requestId,
      driverId: driverData.id,
      driverName: driverData.fullName,
      requestType: 'New Registration',
      submittedBy: `${session?.name || 'Priya Sharma'} (Admin)`,
      submittedById: session?.userId || 'ADM-001',
      submittedDate: today,
      status: asDraft ? 'Draft' : 'Pending Approval',
      proposedData: driverData,
    };

    setApprovalRequests((prev) => [newReq, ...prev]);
    addLog(
      asDraft ? 'Saved new driver draft' : 'Submitted new driver registration',
      `${driverData.fullName} (${requestId})`,
      'registration'
    );

    showToast({
      type: 'success',
      title: asDraft ? 'Saved as Draft' : 'Submitted for Super Admin Approval',
      message: asDraft
        ? `Draft ${requestId} saved. You can submit it later from Approval Requests.`
        : `Request ${requestId} is now Pending Approval by Super Admin.`,
    });

    return newReq;
  };

  const submitEditDriverRequest = (
    driverId: string,
    previousData: Partial<Driver>,
    proposedData: Partial<Driver>,
    asDraft = false
  ): ApprovalRequest => {
    const reqNum = approvalRequests.length + 42;
    const requestId = `REQ-2026-0${reqNum}`;
    const today = new Date().toISOString().slice(0, 10);
    const driverName = proposedData.fullName || previousData.fullName || driverId;

    const newReq: ApprovalRequest = {
      requestId,
      driverId,
      driverName,
      requestType: 'Profile Update',
      submittedBy: `${session?.name || 'Priya Sharma'} (Admin)`,
      submittedById: session?.userId || 'ADM-001',
      submittedDate: today,
      status: asDraft ? 'Draft' : 'Pending Approval',
      previousData,
      proposedData,
    };

    setApprovalRequests((prev) => [newReq, ...prev]);
    addLog(
      asDraft ? 'Saved driver edit draft' : 'Submitted driver profile update',
      `${driverName} (${requestId})`,
      'update'
    );

    showToast({
      type: 'success',
      title: asDraft ? 'Changes Saved as Draft' : 'Profile Update Submitted',
      message: asDraft
        ? `Draft ${requestId} created. Official record remains unchanged until approved.`
        : `Request ${requestId} sent to Super Admin. Existing driver record will update upon approval.`,
    });

    return newReq;
  };

  const submitDraftRequest = (requestId: string) => {
    setApprovalRequests((prev) =>
      prev.map((req) =>
        req.requestId === requestId
          ? {
              ...req,
              status: 'Pending Approval',
              submittedDate: new Date().toISOString().slice(0, 10),
            }
          : req
      )
    );
    addLog('Submitted draft for approval', requestId, 'update');
    showToast({
      type: 'success',
      title: 'Request Submitted',
      message: `${requestId} is now Pending Approval by Super Admin.`,
    });
  };

  const approveRequest = (requestId: string) => {
    const target = approvalRequests.find((r) => r.requestId === requestId);
    if (!target) return;

    const today = new Date().toISOString().slice(0, 10);

    setApprovalRequests((prev) =>
      prev.map((req) =>
        req.requestId === requestId
          ? {
              ...req,
              status: 'Approved',
              reviewedBy: `${session?.name || 'Dr. Vasundhara Kulkarni'} (Super Admin)`,
              reviewedDate: today,
              rejectionReason: undefined,
            }
          : req
      )
    );

    if (target.requestType === 'New Registration') {
      const newDriver = {
        ...(target.proposedData as Driver),
        verificationStatus: 'Verified' as const,
        lastUpdated: today,
      };
      setDrivers((prev) => {
        const exists = prev.some((d) => d.id === newDriver.id);
        if (exists) {
          return prev.map((d) => (d.id === newDriver.id ? newDriver : d));
        }
        return [newDriver, ...prev];
      });
    } else if (target.requestType === 'Profile Update') {
      setDrivers((prev) =>
        prev.map((d) =>
          d.id === target.driverId
            ? {
                ...d,
                ...target.proposedData,
                verificationStatus: 'Verified',
                lastUpdated: today,
              }
            : d
        )
      );
    }

    addLog(
      `Approved ${target.requestType.toLowerCase()}`,
      `${target.driverName} (${requestId})`,
      'approval'
    );

    showToast({
      type: 'success',
      title: 'Request Approved',
      message: `${target.driverName}'s ${target.requestType.toLowerCase()} has been approved and driver records updated.`,
    });
  };

  const rejectRequest = (requestId: string, reason: string) => {
    const target = approvalRequests.find((r) => r.requestId === requestId);
    if (!target) return;

    const today = new Date().toISOString().slice(0, 10);

    setApprovalRequests((prev) =>
      prev.map((req) =>
        req.requestId === requestId
          ? {
              ...req,
              status: 'Rejected',
              rejectionReason: reason,
              reviewedBy: `${session?.name || 'Dr. Vasundhara Kulkarni'} (Super Admin)`,
              reviewedDate: today,
            }
          : req
      )
    );

    addLog(
      `Rejected ${target.requestType.toLowerCase()}`,
      `${target.driverName} (${requestId})`,
      'rejection'
    );

    showToast({
      type: 'info',
      title: 'Request Rejected',
      message: `Rejection reason recorded and visible to Admin for ${target.requestId}.`,
    });
  };

  const toggleDriverStatus = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((d) =>
        d.id === driverId
          ? {
              ...d,
              status: d.status === 'Active' ? 'Absent' : 'Active',
              lastUpdated: new Date().toISOString().slice(0, 10),
            }
          : d
      )
    );
    showToast({
      type: 'success',
      title: 'Driver Status Updated',
      message: `Driver ${driverId} availability status toggled.`,
    });
  };

  const addAdmin = (
    admin: Omit<AdminAccount, 'id' | 'joinedDate' | 'lastActive' | 'avatarUrl'>
  ) => {
    const id = `ADM-00${admins.length + 1}`;
    const newAdmin: AdminAccount = {
      ...admin,
      id,
      joinedDate: new Date().toISOString().slice(0, 10),
      lastActive: 'Just now',
      avatarUrl: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
        admin.name
      )}&backgroundColor=4c1d95&textColor=ffffff&fontWeight=600`,
    };
    setAdmins((prev) => [newAdmin, ...prev]);
    addLog('Created new Admin account', `${admin.name} (${id})`, 'admin');
    showToast({
      type: 'success',
      title: 'Admin Account Created',
      message: `${admin.name} (${id}) has been added.`,
    });
  };

  const updateAdmin = (id: string, updates: Partial<AdminAccount>) => {
    setAdmins((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
    addLog('Updated Admin account', id, 'admin');
    showToast({
      type: 'success',
      title: 'Admin Updated',
      message: `Admin ${id} details updated.`,
    });
  };

  const toggleAdminStatus = (id: string) => {
    setAdmins((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === 'Active' ? 'Inactive' : 'Active' } : a
      )
    );
    addLog('Toggled Admin account status', id, 'admin');
    showToast({
      type: 'info',
      title: 'Account Status Changed',
      message: `Admin ${id} status updated.`,
    });
  };

  const addHub = (hub: Omit<Hub, 'id' | 'establishedDate'>) => {
    const id = `HUB-00${hubs.length + 1}`;
    const newHub: Hub = {
      ...hub,
      id,
      establishedDate: new Date().toISOString().slice(0, 10),
    };
    setHubs((prev) => [...prev, newHub]);
    addLog('Added new Hub', `${hub.name} (${id})`, 'hub');
    showToast({
      type: 'success',
      title: 'Hub Created',
      message: `${hub.name} is now active in the network.`,
    });
  };

  const requestEmailChange = (payload: {
    targetType: 'Organization' | 'Admin';
    targetId: string;
    accountName: string;
    previousEmail: string;
    newEmail: string;
    reason?: string;
  }): EmailChangeRequest => {
    const nextNum = String(emailChangeHistory.length + 1).padStart(3, '0');
    const requestId = `EML-2026-${nextNum}`;
    const today = new Date().toISOString().slice(0, 10);

    const newReq: EmailChangeRequest = {
      requestId,
      targetType: payload.targetType,
      targetId: payload.targetId,
      accountName: payload.accountName,
      previousEmail: payload.previousEmail,
      newEmail: payload.newEmail,
      reason: payload.reason,
      changedBy: `${session?.name || 'Dr. Vasundhara Kulkarni'} (Super Admin)`,
      requestDate: today,
      status: 'Pending Verification',
    };

    setEmailChangeHistory((prev) => [newReq, ...prev]);
    addLog('Requested email change', `${payload.accountName} (${requestId})`, 'admin');
    showToast({
      type: 'info',
      title: 'Verification Pending',
      message: `Email change request ${requestId} is awaiting verification confirmation.`,
    });

    return newReq;
  };

  const verifyEmailChange = (requestId: string) => {
    const target = emailChangeHistory.find((r) => r.requestId === requestId);
    if (!target) return;

    setEmailChangeHistory((prev) =>
      prev.map((r) =>
        r.requestId === requestId ? { ...r, status: 'Verified' } : r
      )
    );

    if (target.targetType === 'Organization') {
      setOrganizationEmail(target.newEmail);
    } else {
      setAdmins((prev) =>
        prev.map((a) =>
          a.id === target.targetId ? { ...a, email: target.newEmail } : a
        )
      );
    }

    addLog(
      'Verified & applied email change',
      `${target.accountName} → ${target.newEmail}`,
      'admin'
    );
    showToast({
      type: 'success',
      title: 'Email Verified & Updated',
      message: `${target.accountName}'s email has been updated to ${target.newEmail}.`,
    });
  };

  const rejectEmailChange = (requestId: string) => {
    const target = emailChangeHistory.find((r) => r.requestId === requestId);
    if (!target) return;

    setEmailChangeHistory((prev) =>
      prev.map((r) =>
        r.requestId === requestId ? { ...r, status: 'Rejected' } : r
      )
    );
    addLog('Rejected email change', `${target.accountName} (${requestId})`, 'rejection');
    showToast({
      type: 'info',
      title: 'Email Change Rejected',
      message: `Request ${requestId} was rejected. Previous email remains active.`,
    });
  };

  const resetDemoData = () => {
    setDrivers(INITIAL_DRIVERS);
    setHubs(INITIAL_HUBS);
    setApprovalRequests(INITIAL_APPROVAL_REQUESTS);
    setAdmins(INITIAL_ADMINS);
    setActivityLogs(INITIAL_ACTIVITY_LOGS);
    setOrganizationEmail(INITIAL_ORGANIZATION_EMAIL);
    setEmailChangeHistory(INITIAL_EMAIL_CHANGE_HISTORY);
    showToast({
      type: 'info',
      title: 'Demo Data Reset',
      message: 'All records have been restored to initial defaults.',
    });
  };

  return (
    <AppContext.Provider
      value={{
        session,
        drivers,
        hubs,
        approvalRequests,
        admins,
        activityLogs,
        toasts,
        showToast,
        dismissToast,
        login,
        logout,
        submitNewDriverRequest,
        submitEditDriverRequest,
        submitDraftRequest,
        approveRequest,
        rejectRequest,
        toggleDriverStatus,
        addAdmin,
        updateAdmin,
        toggleAdminStatus,
        addHub,
        organizationEmail,
        emailChangeHistory,
        requestEmailChange,
        verifyEmailChange,
        rejectEmailChange,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
