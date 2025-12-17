import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { seedPermissions } from './01-permission.seed';
import { seedTenant } from './02-tenant.seed';
import { seedAdminRole } from './03-role.seed';
import { seedAdminUser } from './04-user.seed';

// Load environment variables
config();

export async function runSeeder(dataSource: DataSource): Promise<void> {
  console.log('🚀 Starting database seeding...\n');
  console.log('═══════════════════════════════════════════════\n');
  console.log('📝 Seeding Order:');
  console.log('   1. Permissions (no dependencies)');
  console.log('   2. Host Tenant (required for roles and users)');
  console.log('   3. Admin Role (requires tenant + permissions)');
  console.log('   4. Admin User (requires tenant + role)');
  console.log('\n═══════════════════════════════════════════════\n');

  try {
    // Step 1: Seed permissions (no dependencies)
    console.log('Step 1/4: Seeding permissions...');
    const permissions = await seedPermissions(dataSource);

    if (!permissions || permissions.length === 0) {
      throw new Error('Failed to seed permissions. Cannot continue without permissions.');
    }

    // Step 2: Seed host tenant FIRST (required before creating roles/users)
    console.log('\nStep 2/4: Seeding host tenant...');
    const hostTenant = await seedTenant(dataSource);

    // CRITICAL: Validate tenant was created and has an ID
    if (!hostTenant || !hostTenant.id) {
      throw new Error(
        'Failed to create host tenant. Tenant must exist with an ID before creating roles and users.',
      );
    }
    console.log(`✅ Host tenant validated (ID: ${hostTenant.id})`);

    // Step 3: Seed admin role (now safe because tenant exists)
    console.log('\nStep 3/4: Seeding admin role...');
    const adminRole = await seedAdminRole(dataSource, hostTenant, permissions);

    if (!adminRole || !adminRole.id) {
      throw new Error('Failed to create admin role. Cannot create admin user without role.');
    }
    console.log(`✅ Admin role validated (ID: ${adminRole.id})`);

    // Step 4: Seed admin user (now safe because tenant and role exist)
    console.log('\nStep 4/4: Seeding admin user...');
    const adminUser = await seedAdminUser(dataSource, hostTenant, adminRole);

    if (!adminUser || !adminUser.id) {
      throw new Error('Failed to create admin user.');
    }

    console.log('\n═══════════════════════════════════════════════\n');
    console.log('✅ Database seeding completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`   - Permissions: ${permissions.length}`);
    console.log(`   - Tenant: ${hostTenant.name} (ID: ${hostTenant.id})`);
    console.log(`   - Role: ${adminRole.displayName} (ID: ${adminRole.id})`);
    console.log(`   - User: ${adminUser.email} (ID: ${adminUser.id})`);
    console.log('\n🔐 Admin Credentials:');
    console.log(`   Email: ${adminUser.email}`);
    console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`);
    console.log('\n⚠️  Remember to change the default password after first login!');
    console.log('\n═══════════════════════════════════════════════\n');
  } catch (error) {
    console.error('\n❌ Error during seeding:', error);
    console.error('\n💡 Troubleshooting:');
    console.error('   1. Make sure database is running and accessible');
    console.error('   2. Ensure all migrations have been run: npm run migration:run');
    console.error('   3. Check database connection settings in .env file');
    console.error('   4. Verify database user has CREATE/INSERT permissions\n');
    throw error;
  }
}
