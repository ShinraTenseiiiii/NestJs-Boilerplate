import { DataSource } from 'typeorm';
import { Role } from '../../modules/roles/entities/role.entity';
import { Permission } from '../../modules/permissions/entities/permission.entity';
import { Tenant } from '../../modules/tenants/entities/tenant.entity';

export async function seedAdminRole(
  dataSource: DataSource,
  hostTenant: Tenant,
  permissions: Permission[],
): Promise<Role> {
  const roleRepository = dataSource.getRepository(Role);

  console.log('   🔍 Checking for existing admin role...');
  console.log(`   📌 Using tenant ID: ${hostTenant.id} (${hostTenant.name})`);

  // Validate tenant has an ID before proceeding
  if (!hostTenant.id) {
    throw new Error('Cannot create role without valid tenant ID');
  }

  // Check if admin role already exists for this tenant
  let adminRole = await roleRepository.findOne({
    where: { name: 'admin', tenantId: hostTenant.id },
    relations: ['permissions'],
  });

  if (!adminRole) {
    console.log('   📝 Admin role not found, creating new one...');

    // Create admin role linked to the host tenant
    adminRole = roleRepository.create({
      name: 'admin',
      displayName: 'Administrator',
      description: 'Full system administrator with all permissions',
      isDefault: false,
      isStatic: true, // Static role cannot be deleted
      tenantId: hostTenant.id, // Link to the tenant we created in previous step
      permissions: permissions, // Assign all permissions
    });

    await roleRepository.save(adminRole);
    console.log(`   ✅ Created admin role with ${permissions.length} permissions (ID: ${adminRole.id})`);
  } else {
    // Update permissions if role exists
    console.log('   ⏭️  Admin role already exists, updating permissions...');
    adminRole.permissions = permissions;
    await roleRepository.save(adminRole);
    console.log(`   ✅ Updated admin role with ${permissions.length} permissions (ID: ${adminRole.id})`);
  }

  console.log(`   ✅ Admin role ready\n`);
  return adminRole;
}
