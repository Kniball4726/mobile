export type UserRole = 'MASTER' | 'ADMIN' | 'CRM' | 'CASHIER';

export type BranchType = 'LOCALES' | 'CARRERAS';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  branch?: BranchType;
  companyId?: string | null;
  companyName?: string | null;
}

export interface UserRecord {
  _id: string;
  email: string;
  fullName: string;
  role: UserRole;
  branch: BranchType;
  companyId?: string | null;
  companyName?: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface LoginResponse {
  user: UserProfile;
  accessToken: string;
  refreshToken: string;
}
