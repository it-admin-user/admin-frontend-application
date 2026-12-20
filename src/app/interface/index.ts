import type { Permission } from "../enum";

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
}

export interface ClientListItem {
  id: number;
  username: string;
  accountType: string;
  roleType: number;
  balance: number | string;
  userStatus: boolean;
  createdAt: string;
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
