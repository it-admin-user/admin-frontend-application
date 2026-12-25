import type { PermissionGroup, RoleOption } from "@/interfaces";

export enum UserRole {
  SUPER_ADMIN = 1,
  ADMIN = 2,
  SUPER_MASTER = 3,
  SUB_SUPER_MASTER = 4,
  MASTER = 5,
  CLIENT = 6,
}

const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.SUPER_ADMIN]: "Super Admin",
  [UserRole.ADMIN]: "Admin",
  [UserRole.SUPER_MASTER]: "Super Master",
  [UserRole.SUB_SUPER_MASTER]: "Sub Super Master",
  [UserRole.MASTER]: "Master",
  [UserRole.CLIENT]: "Client",
};

const SAME_RANK_CREATORS: UserRole[] = [UserRole.ADMIN, UserRole.SUPER_MASTER];

export function getCreatableRoles(roleType: number): RoleOption[] {
  return Object.keys(ROLE_LABELS)
    .map((key) => Number(key) as UserRole)
    .filter(
      (role) =>
        role > roleType ||
        (role === roleType && SAME_RANK_CREATORS.includes(roleType)),
    )
    .map((role) => ({ value: role, label: ROLE_LABELS[role] }));
}

export function getRoleLabel(roleType: number): string | undefined {
  return ROLE_LABELS[roleType as UserRole];
}

export enum Permission {
  // Event type
  CRICKET = 1,
  SOCCER = 2,
  // Type
  ALL_ODDS = 3,
  BOOKMAKER = 6,
  OTHER_FANCY = 7,
  EXCHANGE_FANCY = 8,
  BETFAIR_FANCY = 9,
  // Market type (cricket)
  CRICKET_MATCH_ODDS = 4,
  CRICKET_OVER = 5,
  CRICKET_BOOKMAKER = 10,
}

export const PERMISSION_GROUPS: PermissionGroup[] = [
  {
    title: "Event Type",
    sections: [
      {
        items: [
          { id: Permission.CRICKET, label: "Cricket" },
          { id: Permission.SOCCER, label: "Soccer" },
        ],
      },
    ],
  },
  {
    title: "Type",
    sections: [
      {
        items: [
          { id: Permission.ALL_ODDS, label: "All Odds" },
          { id: Permission.BOOKMAKER, label: "Bookmaker" },
          { id: Permission.OTHER_FANCY, label: "Other fancy" },
          { id: Permission.EXCHANGE_FANCY, label: "Exchange Fancy" },
          { id: Permission.BETFAIR_FANCY, label: "Betfair Fancy" },
        ],
      },
    ],
  },
  {
    title: "Market Type",
    sections: [
      {
        title: "Cricket",
        items: [
          { id: Permission.CRICKET_MATCH_ODDS, label: "Match Odds" },
          { id: Permission.CRICKET_OVER, label: "Over" },
          { id: Permission.CRICKET_BOOKMAKER, label: "Bookmaker" },
        ],
      },
    ],
  },
];

export enum CookieStorageKeys {
  // <<<<<Secure cookies>>>>>
  ACCESS_TOKEN = "access_token",
  REFRESH_TOKEN = "refresh_token",
}
