import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../../modules/users/entities/user.entity';
import { Role } from '../../modules/roles/entities/role.entity';
import { Tenant } from '../../modules/tenants/entities/tenant.entity';
import { UserStatus } from '../../shared/enums';

export async function seedAdminUser(
  dataSource: DataSource,
  hostTenant: Tenant,
  adminRole: Role,
): Promise<User> {
  const userRepository = dataSource.getRepository(User);

  console.log('   🔍 Checking for existing admin user...');
  console.log(`   📌 Using tenant ID: ${hostTenant.id} (${hostTenant.name})`);
  console.log(`   📌 Using role ID: ${adminRole.id} (${adminRole.displayName})`);

  // Validate tenant and role have IDs before proceeding
  if (!hostTenant.id) {
    throw new Error('Cannot create user without valid tenant ID');
  }
  if (!adminRole.id) {
    throw new Error('Cannot create user without valid role ID');
  }

  // Admin user credentials from environment or defaults
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';
  const adminFirstName = process.env.ADMIN_FIRST_NAME || 'Super';
  const adminLastName = process.env.ADMIN_LAST_NAME || 'Admin';

  // Check if admin user already exists
  let adminUser = await userRepository.findOne({
    where: { email: adminEmail },
    relations: ['roles'],
  });

  if (!adminUser) {
    console.log('   📝 Admin user not found, creating new one...');

    // Hash password for security
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    // Create admin user linked to tenant and role
    adminUser = userRepository.create({
      email: adminEmail,
      passwordHash,
      firstName: adminFirstName,
      lastName: adminLastName,
      status: UserStatus.ACTIVE,
      isEmailConfirmed: true,
      tenantId: hostTenant.id, // Link to the tenant we created in step 2
      roles: [adminRole], // Assign the admin role we created in step 3
    });

    await userRepository.save(adminUser);
    console.log(`   ✅ Created admin user: ${adminUser.email} (ID: ${adminUser.id})`);
    console.log(`   📧 Email: ${adminEmail}`);
    console.log(`   🔑 Password: ${adminPassword}`);
    console.log(`   ⚠️  IMPORTANT: Change this password after first login!`);
  } else {
    // Update roles if user exists but doesn't have admin role
    console.log('   ⏭️  Admin user already exists, checking roles...');
    if (!adminUser.roles.some((role) => role.id === adminRole.id)) {
      adminUser.roles.push(adminRole);
      await userRepository.save(adminUser);
      console.log(`   ✅ Added admin role to existing user (ID: ${adminUser.id})`);
    } else {
      console.log(`   ✅ User already has admin role (ID: ${adminUser.id})`);
    }
  }

  console.log(`   ✅ Admin user ready\n`);
  return adminUser;
}
