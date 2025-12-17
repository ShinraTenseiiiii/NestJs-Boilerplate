# Database Seeding

This directory contains database seeding scripts for initializing your NestJS application with essential data.

## What Gets Seeded

The seeding process creates the following data in order:

1. **Permissions** (01-permission.seed.ts)
   - Creates all system permissions for various modules
   - Includes CRUD permissions for: users, roles, permissions, tenants, settings, notifications, files, emails, subscriptions, and audit logs

2. **Host Tenant** (02-tenant.seed.ts)
   - Creates the "Host" tenant
   - This is the main/super tenant that manages the system

3. **Admin Role** (03-role.seed.ts)
   - Creates an "Administrator" role
   - Automatically assigns ALL permissions to this role
   - Marked as `isStatic: true` to prevent deletion

4. **Admin User** (04-user.seed.ts)
   - Creates a super admin user
   - Assigns the admin role to this user
   - Email and password can be configured via environment variables

## How to Run

### Prerequisites

Make sure your database is set up and migrations are run:

```bash
# Run migrations
npm run migration:run
```

### Running the Seeder

```bash
npm run seed
```

## Configuration

You can configure the admin user credentials via environment variables:

```env
# Admin User Configuration
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@123456
ADMIN_FIRST_NAME=Super
ADMIN_LAST_NAME=Admin
```

If not set, the seeder will use the default values shown above.

## Important Notes

- The seeder is **idempotent** - it can be run multiple times safely
- If data already exists, it will skip creation or update relationships
- The default admin password should be changed immediately after first login
- The admin role cannot be deleted (isStatic: true)
- All permissions are automatically assigned to the admin role

## Security Considerations

1. **Change Default Password**: Always change the default admin password after seeding in production
2. **Environment Variables**: Use strong passwords and keep them secure
3. **Never commit** `.env` files with production credentials to version control

## Customization

### Adding More Permissions

Edit `01-permission.seed.ts` and add your custom permissions to the `permissionsSeedData` array:

```typescript
{
  name: 'your-module.action',
  displayName: 'Action Name',
  description: 'Description of what this permission allows',
  module: 'your-module',
}
```

### Creating Additional Roles

You can create additional seed files following the naming pattern:
- `05-your-seed.seed.ts`
- Export a function that accepts DataSource
- Import and call it in `seeder.ts`

### Modifying Tenant Settings

Edit `02-tenant.seed.ts` to customize the host tenant's settings:

```typescript
settings: {
  isHostTenant: true,
  allowedModules: ['all'],
  // Add your custom settings here
}
```

## Troubleshooting

### Connection Errors

If you get database connection errors, verify:
- Database is running
- Environment variables are correctly set
- Database credentials are correct

### Permission Errors

If permissions fail to create:
- Check for unique constraint violations
- Verify the Permission entity schema matches the seed data

### User Creation Fails

Common issues:
- Email already exists in database
- Password doesn't meet validation requirements
- Missing tenant or role relationships

## Production Deployment

For production:

1. Set strong credentials in environment variables
2. Run migrations first: `npm run migration:run`
3. Run seeder: `npm run seed`
4. Immediately log in and change the admin password
5. Consider disabling or removing the seeder after initial setup

## Development

During development, you can reset and reseed:

```bash
# Drop and recreate schema (WARNING: Deletes all data!)
npm run schema:drop
npm run migration:run
npm run seed
```
