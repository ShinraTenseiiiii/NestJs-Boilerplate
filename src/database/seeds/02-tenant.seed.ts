import { DataSource } from 'typeorm';
import { Tenant } from '../../modules/tenants/entities/tenant.entity';

export async function seedTenant(dataSource: DataSource): Promise<Tenant> {
  const tenantRepository = dataSource.getRepository(Tenant);

  console.log('   🔍 Checking for existing host tenant...');

  // IMPORTANT: Check if host tenant already exists in the database
  let hostTenant = await tenantRepository.findOne({
    where: { slug: 'host' },
  });

  if (!hostTenant) {
    console.log('   📝 Host tenant not found, creating new one...');

    // Create the host tenant
    hostTenant = tenantRepository.create({
      name: 'Host',
      slug: 'host',
      isActive: true,
      settings: {
        isHostTenant: true,
        allowedModules: ['all'],
        description: 'System host tenant - manages all other tenants',
      },
    });

    // Save to database and get the ID
    await tenantRepository.save(hostTenant);
    console.log(`   ✅ Created host tenant: ${hostTenant.name} (ID: ${hostTenant.id})`);
  } else {
    console.log(`   ⏭️  Host tenant already exists: ${hostTenant.name} (ID: ${hostTenant.id})`);
  }

  // Verify tenant has an ID (critical for foreign keys)
  if (!hostTenant.id) {
    throw new Error('Host tenant was not properly saved - missing ID');
  }

  console.log(`   ✅ Host tenant ready with ID: ${hostTenant.id}\n`);
  return hostTenant;
}
