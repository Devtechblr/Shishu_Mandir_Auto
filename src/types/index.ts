export type UserRole = 'admin' | 'super-admin';

export type DriverStatus = 'Active' | 'Absent';
export type VerificationStatus = 'Verified' | 'Pending' | 'Rejected';
export type ApprovalStatus = 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected';
export type RequestType = 'New Registration' | 'Profile Update';
export type DocumentVerificationStatus = 'Verified' | 'Pending' | 'Needs Review';

export interface DriverDocument {
  name: string;
  fileName: string;
  fileSize?: string;
  fileType?: string;
  fileDataUrl?: string;
  uploadedAt: string;
  verificationStatus: DocumentVerificationStatus;
  previewType: 'aadhaar' | 'licence' | 'rc' | 'photo';
}

export interface Driver {
  id: string;
  fullName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  photoUrl: string;
  licenceNumber: string;
  licenceExpiry: string;
  autoRegistrationNumber: string;
  assignedHubId: string;
  assignedHubName: string;
  yearsOfExperience: number;
  status: DriverStatus;
  verificationStatus: VerificationStatus;
  joinedDate: string;
  lastUpdated: string;
  totalRides: number;
  distanceKm: number;
  earningsInr: number;
  lastActiveAt: string;
  absenceDate?: string;
  absenceReason?: string;
  rating: number;
  /** true when the driver has an account in the driver app */
  appRegistered?: boolean;
  documents: {
    aadhaar: DriverDocument;
    licence: DriverDocument;
    rc: DriverDocument;
    photo: DriverDocument;
  };
}

export interface ApprovalRequest {
  requestId: string;
  driverId: string;
  driverName: string;
  requestType: RequestType;
  submittedBy: string;
  submittedById: string;
  submittedDate: string;
  status: ApprovalStatus;
  rejectionReason?: string;
  reviewedBy?: string;
  reviewedDate?: string;
  previousData?: Partial<Driver>;
  proposedData: Partial<Driver>;
}

export interface Hub {
  id: string;
  name: string;
  location: string;
  city: string;
  capacity: number;
  coordinatorName: string;
  contactPhone: string;
  status: 'Active' | 'Maintenance' | 'Inactive';
  establishedDate: string;
}

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  assignedHub: string;
  status: 'Active' | 'Inactive';
  joinedDate: string;
  lastActive: string;
  avatarUrl: string;
}

export interface ActivityLog {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  target: string;
  timestamp: string;
  type: 'registration' | 'update' | 'approval' | 'rejection' | 'hub' | 'admin';
}

export interface AuthSession {
  role: UserRole;
  userId: string;
  name: string;
  email: string;
  assignedHub?: string;
  avatarUrl: string;
}

export type EmailChangeStatus = 'Pending Verification' | 'Verified' | 'Rejected';

export interface EmailChangeRequest {
  requestId: string;
  targetType: 'Organization' | 'Admin';
  targetId: string;
  accountName: string;
  previousEmail: string;
  newEmail: string;
  reason?: string;
  changedBy: string;
  requestDate: string;
  status: EmailChangeStatus;
}
