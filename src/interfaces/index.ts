import type { Permission } from "../app/enum";

export interface LoginPayload {
  userId: string;
  password: string;
}

export interface LoginResponse {
  code: number;
  message?: string;
  data?: {
    accessToken: string;
    refreshToken: string;
    roleType: number;
    userId?: string;
  };
}

export interface CreateClientPayload {
  accountType: number;
  username: string;
  password: string;
  masterPassword: string;
  deposit?: number;
  // Required by the API for every account type except Client
  partnershipPercentage?: number;
}

export interface ApiFieldError {
  field?: string;
  message: string;
}

export interface ClientListItem {
  id: number;
  username: string;
  accountType: string;
  roleType: number;
  initialBalance: number | string;
  pendingBalance: number | string;
  availableBalance: number | string | null;
  currentPnl: number | string | null;
  partnershipPercentage: number | string;
  balance: number | string;
  userStatus: boolean;
  createdAt: string;
}

export interface ProfitLossSummary {
  givenBalance: number | string;
  available: number | string;
  exposure: number | string;
  upLine: number | string;
  downLine: number | string;
  currentPnl: number | string;
  myPnl: number | string;
}

export interface ClientDetails {
  id: number;
  userName: string;
  accountType: string;
  roleType: number;
  balance: number | string;
  userStatus: boolean;
  createdAt: string | null;

  clientName?: string;
  betLock?: boolean | null;

  hierarchyPath?: { id: number; user_id: string }[];
}

export interface RoleOption {
  value: number;
  label: string;
}

export interface PermissionGroup {
  title: string;
  sections: {
    title?: string;
    items: { id: Permission; label: string }[];
  }[];
}
