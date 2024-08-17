// Permission utilities
export class PermissionService {
  hasPermission(userRole: string, resource: string, action: string): boolean {
    const permissions = {
      admin: ['read', 'write', 'delete'],
      user: ['read'],
      viewer: ['read']
    };
    return permissions[userRole]?.includes(action) || false;
  }
}

export const permissions = new PermissionService();