import { DataSource } from 'typeorm';
import { Permission } from '../../modules/permissions/entities/permission.entity';

/**
 * ABP-style hierarchical permission structure
 * Format: Parent permissions group child permissions
 */
export const permissionsSeedData = [
  // Root: Administration
  {
    name: 'Administration',
    displayName: 'Administration',
    description: 'Administration module',
    module: 'administration',
    parentName: undefined,
    order: 1,
  },

  // Users Group
  {
    name: 'Administration.Users',
    displayName: 'User Management',
    description: 'User management permissions',
    module: 'users',
    parentName: 'Administration',
    order: 1,
  },
  {
    name: 'Administration.Users.View',
    displayName: 'View Users',
    description: 'View users list and details',
    module: 'users',
    parentName: 'Administration.Users',
    order: 0,
  },
  {
    name: 'Administration.Users.Create',
    displayName: 'Create Users',
    description: 'Create new users',
    module: 'users',
    parentName: 'Administration.Users',
    order: 1,
  },
  {
    name: 'Administration.Users.Edit',
    displayName: 'Edit Users',
    description: 'Edit existing users',
    module: 'users',
    parentName: 'Administration.Users',
    order: 2,
  },
  {
    name: 'Administration.Users.Delete',
    displayName: 'Delete Users',
    description: 'Delete users',
    module: 'users',
    parentName: 'Administration.Users',
    order: 3,
  },
  {
    name: 'Administration.Users.ChangePermissions',
    displayName: 'Change User Permissions',
    description: 'Change permissions for users',
    module: 'users',
    parentName: 'Administration.Users',
    order: 4,
  },

  // Roles Group
  {
    name: 'Administration.Roles',
    displayName: 'Role Management',
    description: 'Role management permissions',
    module: 'roles',
    parentName: 'Administration',
    order: 2,
  },
  {
    name: 'Administration.Roles.View',
    displayName: 'View Roles',
    description: 'View roles list and details',
    module: 'roles',
    parentName: 'Administration.Roles',
    order: 0,
  },
  {
    name: 'Administration.Roles.Create',
    displayName: 'Create Roles',
    description: 'Create new roles',
    module: 'roles',
    parentName: 'Administration.Roles',
    order: 1,
  },
  {
    name: 'Administration.Roles.Edit',
    displayName: 'Edit Roles',
    description: 'Edit existing roles',
    module: 'roles',
    parentName: 'Administration.Roles',
    order: 2,
  },
  {
    name: 'Administration.Roles.Delete',
    displayName: 'Delete Roles',
    description: 'Delete roles',
    module: 'roles',
    parentName: 'Administration.Roles',
    order: 3,
  },

  // Permissions Group (for managing permissions themselves)
  {
    name: 'Administration.Permissions',
    displayName: 'Permission Management',
    description: 'Permission management permissions',
    module: 'permissions',
    parentName: 'Administration',
    order: 3,
  },
  {
    name: 'Administration.Permissions.View',
    displayName: 'View Permissions',
    description: 'View permission tree and details',
    module: 'permissions',
    parentName: 'Administration.Permissions',
    order: 1,
  },

  // Tenants Group
  {
    name: 'Administration.Tenants',
    displayName: 'Tenant Management',
    description: 'Tenant management permissions',
    module: 'tenants',
    parentName: 'Administration',
    order: 4,
  },
  {
    name: 'Administration.Tenants.View',
    displayName: 'View Tenants',
    description: 'View tenants list and details',
    module: 'tenants',
    parentName: 'Administration.Tenants',
    order: 0,
  },
  {
    name: 'Administration.Tenants.Create',
    displayName: 'Create Tenants',
    description: 'Create new tenants',
    module: 'tenants',
    parentName: 'Administration.Tenants',
    order: 1,
  },
  {
    name: 'Administration.Tenants.Edit',
    displayName: 'Edit Tenants',
    description: 'Edit existing tenants',
    module: 'tenants',
    parentName: 'Administration.Tenants',
    order: 2,
  },
  {
    name: 'Administration.Tenants.Delete',
    displayName: 'Delete Tenants',
    description: 'Delete tenants',
    module: 'tenants',
    parentName: 'Administration.Tenants',
    order: 3,
  },

  // Audit Logs Group
  {
    name: 'Administration.AuditLogs',
    displayName: 'Audit Logs',
    description: 'Audit log permissions',
    module: 'audit-logs',
    parentName: 'Administration',
    order: 5,
  },
  {
    name: 'Administration.AuditLogs.View',
    displayName: 'View Audit Logs',
    description: 'View audit logs',
    module: 'audit-logs',
    parentName: 'Administration.AuditLogs',
    order: 1,
  },
  {
    name: 'Administration.AuditLogs.Export',
    displayName: 'Export Audit Logs',
    description: 'Export audit logs',
    module: 'audit-logs',
    parentName: 'Administration.AuditLogs',
    order: 2,
  },

  // Settings Group
  {
    name: 'Administration.Settings',
    displayName: 'Settings',
    description: 'Settings management permissions',
    module: 'settings',
    parentName: 'Administration',
    order: 6,
  },
  {
    name: 'Administration.Settings.Manage',
    displayName: 'Manage Settings',
    description: 'Manage system settings',
    module: 'settings',
    parentName: 'Administration.Settings',
    order: 1,
  },

  // Root: Application
  {
    name: 'Application',
    displayName: 'Application',
    description: 'Application module',
    module: 'application',
    parentName: undefined,
    order: 2,
  },

  // Notifications Group
  {
    name: 'Application.Notifications',
    displayName: 'Notifications',
    description: 'Notification permissions',
    module: 'notifications',
    parentName: 'Application',
    order: 1,
  },
  {
    name: 'Application.Notifications.Create',
    displayName: 'Create Notifications',
    description: 'Create new notifications',
    module: 'notifications',
    parentName: 'Application.Notifications',
    order: 1,
  },
  {
    name: 'Application.Notifications.Delete',
    displayName: 'Delete Notifications',
    description: 'Delete notifications',
    module: 'notifications',
    parentName: 'Application.Notifications',
    order: 2,
  },

  // Files Group
  {
    name: 'Application.Files',
    displayName: 'File Management',
    description: 'File management permissions',
    module: 'files',
    parentName: 'Application',
    order: 2,
  },
  {
    name: 'Application.Files.Upload',
    displayName: 'Upload Files',
    description: 'Upload new files',
    module: 'files',
    parentName: 'Application.Files',
    order: 1,
  },
  {
    name: 'Application.Files.Download',
    displayName: 'Download Files',
    description: 'Download files',
    module: 'files',
    parentName: 'Application.Files',
    order: 2,
  },
  {
    name: 'Application.Files.Delete',
    displayName: 'Delete Files',
    description: 'Delete files',
    module: 'files',
    parentName: 'Application.Files',
    order: 3,
  },

  // Emails Group
  {
    name: 'Application.Emails',
    displayName: 'Email Management',
    description: 'Email permissions',
    module: 'emails',
    parentName: 'Application',
    order: 3,
  },
  {
    name: 'Application.Emails.Send',
    displayName: 'Send Emails',
    description: 'Send emails',
    module: 'emails',
    parentName: 'Application.Emails',
    order: 1,
  },
  {
    name: 'Application.Emails.ViewLogs',
    displayName: 'View Email Logs',
    description: 'View email logs',
    module: 'emails',
    parentName: 'Application.Emails',
    order: 2,
  },

  // Subscriptions Group
  {
    name: 'Application.Subscriptions',
    displayName: 'Subscription Management',
    description: 'Subscription management permissions',
    module: 'subscriptions',
    parentName: 'Application',
    order: 4,
  },
  {
    name: 'Application.Subscriptions.Create',
    displayName: 'Create Subscriptions',
    description: 'Create new subscriptions',
    module: 'subscriptions',
    parentName: 'Application.Subscriptions',
    order: 1,
  },
  {
    name: 'Application.Subscriptions.Edit',
    displayName: 'Edit Subscriptions',
    description: 'Edit existing subscriptions',
    module: 'subscriptions',
    parentName: 'Application.Subscriptions',
    order: 2,
  },
  {
    name: 'Application.Subscriptions.Delete',
    displayName: 'Delete Subscriptions',
    description: 'Delete subscriptions',
    module: 'subscriptions',
    parentName: 'Application.Subscriptions',
    order: 3,
  },
];

export async function seedPermissions(dataSource: DataSource): Promise<Permission[]> {
  const permissionRepository = dataSource.getRepository(Permission);

  console.log('🌱 Seeding permissions in hierarchical order...');

  const permissions: Permission[] = [];

  // Sort by hierarchy depth (count dots in name) to ensure parents are created before children
  const getDepth = (name: string) => (name.match(/\./g) || []).length;
  const sortedData = [...permissionsSeedData].sort((a, b) => {
    // First sort by depth (fewer dots = parent level = created first)
    const depthDiff = getDepth(a.name) - getDepth(b.name);
    if (depthDiff !== 0) return depthDiff;
    // Then by order within the same depth
    return a.order - b.order;
  });

  for (const permissionData of sortedData) {
    // Check if permission already exists
    let permission = await permissionRepository.findOne({
      where: { name: permissionData.name },
    });

    if (!permission) {
      permission = permissionRepository.create(permissionData);
      await permissionRepository.save(permission);
      console.log(`✅ Created permission: ${permission.name}`);
    } else {
      // Update order and other properties if they changed
      permission.order = permissionData.order;
      permission.displayName = permissionData.displayName;
      permission.description = permissionData.description;
      permission.parentName = permissionData.parentName;
      await permissionRepository.save(permission);
      console.log(`⏭️  Permission already exists (updated): ${permission.name}`);
    }

    permissions.push(permission);
  }

  console.log(`✅ Seeded ${permissions.length} permissions in tree structure\n`);
  return permissions;
}
