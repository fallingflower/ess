import type { UserRole } from "@shared/contracts";

export type PermissionKey = `${string}.${string}`;

export interface RolePolicy {
  role: UserRole;
  permissions: PermissionKey[];
}

export function hasPermission(
  grantedPermissions: PermissionKey[],
  requiredPermission: PermissionKey
) {
  return grantedPermissions.includes(requiredPermission);
}

export function mergeRolePolicies(policies: RolePolicy[]) {
  return policies.reduce<Record<UserRole, PermissionKey[]>>(
    (accumulator, policy) => {
      accumulator[policy.role] = policy.permissions;
      return accumulator;
    },
    {
      admin: [],
      ops: [],
      visitor: []
    }
  );
}
