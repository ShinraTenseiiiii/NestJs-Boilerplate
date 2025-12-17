import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { runSeeder } from './seeder';

// Import all entities explicitly
import { Permission } from '../../modules/permissions/entities/permission.entity';
import { Role } from '../../modules/roles/entities/role.entity';
import { User } from '../../modules/users/entities/user.entity';
import { RefreshToken } from '../../modules/users/entities/refresh-token.entity';
import { Tenant } from '../../modules/tenants/entities/tenant.entity';
import { AuditLog } from '../../modules/audit-logs/entities/audit-log.entity';
import { EmailLog } from '../../modules/email/entities/email-log.entity';
import { File } from '../../modules/files/entities/file.entity';
import { Notification } from '../../modules/notifications/entities/notification.entity';
import { Setting } from '../../modules/settings/entities/setting.entity';
import { Subscription } from '../../modules/subscriptions/entities/subscription.entity';
import { SubscriptionPlan } from '../../modules/subscriptions/entities/subscription-plan.entity';

// Load environment variables
config();

// Create DataSource configuration
const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'nest_boilerplate',
  entities: [
    Permission,
    Role,
    User,
    RefreshToken,
    Tenant,
    AuditLog,
    EmailLog,
    File,
    Notification,
    Setting,
    Subscription,
    SubscriptionPlan,
  ],
  synchronize: false,
  logging: false,
});

async function seed() {
  console.log('🔌 Connecting to database...');

  try {
    // Initialize connection
    await AppDataSource.initialize();
    console.log('✅ Database connection established\n');

    // Run seeder
    await runSeeder(AppDataSource);

    // Close connection
    await AppDataSource.destroy();
    console.log('🔌 Database connection closed');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);

    // Try to close connection if it's open
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }

    process.exit(1);
  }
}

// Run the seed function
seed();
