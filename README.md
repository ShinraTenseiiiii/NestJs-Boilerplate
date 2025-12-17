# NestJS Enterprise Boilerplate

A production-ready NestJS boilerplate inspired by ASP.NET Boilerplate, featuring multi-tenancy, role-based access control (RBAC), audit logging, subscription management, and more.

## Features

### Core Features
- ✅ **Multi-tenancy** - Schema-per-tenant isolation with flexible tenant resolution
- ✅ **Authentication** - JWT-based auth with access and refresh tokens
- ✅ **Authorization** - Role-based permissions system (RBAC)
- ✅ **Audit Logging** - Comprehensive activity tracking
- ✅ **User Management** - Complete CRUD operations with role assignment
- ✅ **Role & Permission Management** - Dynamic permission assignment
- ✅ **Tenant Management** - Multi-tenant organization support
- ✅ **Subscription & Plans** - Subscription-based access control
- ✅ **Settings Management** - Global, tenant, and user-level settings
- ✅ **Notifications** - In-app notification system
- ✅ **Email Service** - Email sending with templates and logging
- ✅ **File Storage** - Local and cloud storage support

### Technical Features
- ✅ **TypeORM** - Database ORM with migrations
- ✅ **PostgreSQL** - Primary database
- ✅ **Redis** - Caching and session storage
- ✅ **Swagger** - Automatic API documentation
- ✅ **Validation** - Request validation with class-validator
- ✅ **Exception Handling** - Global exception filters
- ✅ **Rate Limiting** - Request throttling
- ✅ **Security** - Helmet, CORS, and security best practices
- ✅ **Docker** - Docker Compose setup (optional)

## Tech Stack

- **Framework**: NestJS v11
- **Language**: TypeScript v5
- **Database**: PostgreSQL 15+
- **Cache**: Redis
- **ORM**: TypeORM
- **Authentication**: Passport.js + JWT
- **Documentation**: Swagger/OpenAPI
- **Validation**: class-validator, class-transformer

## Prerequisites

- Node.js v20+ LTS
- PostgreSQL 15+
- Redis (optional, for caching)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Nest_Boilerplate
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Update these important variables:
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your-password
DB_DATABASE=nest_boilerplate

# JWT Secrets (Change these!)
JWT_ACCESS_SECRET=your-super-secret-jwt-access-key-change-in-production
JWT_REFRESH_SECRET=your-super-secret-jwt-refresh-key-change-in-production

# Email (Optional)
MAIL_HOST=smtp.gmail.com
MAIL_USER=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

### 4. Set up the database

Make sure PostgreSQL is running, then create the database:

```bash
psql -U postgres
CREATE DATABASE nest_boilerplate;
\q
```

### 5. Run migrations

```bash
npm run migration:run
```

### 6. Seed the database

Seed the database with initial data (host tenant, admin role, permissions, and admin user):

```bash
npm run seed
```

This will create:
- All system permissions for various modules
- A "Host" tenant
- An "Administrator" role with all permissions
- A super admin user (credentials from .env)

**Default admin credentials:**
- Email: `admin@example.com` (configurable via `ADMIN_EMAIL`)
- Password: `Admin@123456` (configurable via `ADMIN_PASSWORD`)

⚠️ **Important**: Change the default admin password immediately after first login!

### 7. Start the application

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

The application will be available at:
- API: http://localhost:3000/api/v1
- Swagger Docs: http://localhost:3000/api/docs

## Database Management

### Migrations

```bash
# Generate a new migration based on entity changes
npm run migration:generate src/database/migrations/MigrationName

# Create an empty migration file
npm run migration:create src/database/migrations/MigrationName

# Run pending migrations
npm run migration:run

# Revert the last migration
npm run migration:revert

# Sync schema (NOT recommended for production)
npm run schema:sync
```

### Database Seeding

The project includes a comprehensive seeding system for initial data setup.

```bash
# Run all seeds
npm run seed
```

**What gets seeded:**

1. **Permissions** - All CRUD permissions for system modules:
   - Users, Roles, Permissions, Tenants
   - Settings, Notifications, Files, Emails
   - Subscriptions, Audit Logs

2. **Host Tenant** - The main tenant for system administration

3. **Admin Role** - A super admin role with all permissions (static/non-deletable)

4. **Admin User** - Initial admin user with full system access

**Configuration via environment variables:**

```env
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@123456
ADMIN_FIRST_NAME=Super
ADMIN_LAST_NAME=Admin
```

The seeder is **idempotent** - safe to run multiple times. It will skip existing data and only create what's missing.

For more details, see [Database Seeds Documentation](./src/database/seeds/README.md).

## Project Structure

```
src/
├── common/                    # Shared entities and DTOs
│   ├── dto/
│   └── entities/
├── config/                    # Configuration files
├── core/                      # Core framework features
│   ├── auth/                  # Authentication
│   ├── authorization/         # Permission guards
│   ├── decorators/            # Custom decorators
│   ├── exceptions/            # Custom exceptions
│   ├── interceptors/          # Global interceptors
│   ├── multi-tenancy/         # Multi-tenancy system
│   └── validation/            # Validation pipes
├── modules/                   # Business modules
│   ├── audit-logs/
│   ├── email/
│   ├── files/
│   ├── notifications/
│   ├── permissions/
│   ├── roles/
│   ├── settings/
│   ├── subscriptions/
│   ├── tenants/
│   └── users/
├── shared/                    # Shared utilities
│   ├── enums/
│   └── utils/
├── app.module.ts
└── main.ts
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/logout` - Logout user

### Users
- `GET /api/v1/users` - Get all users (with pagination, search, filters)
- `GET /api/v1/users/:id` - Get user by ID
- `POST /api/v1/users` - Create user
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user
- `GET /api/v1/users/profile` - Get current user profile
- `PATCH /api/v1/users/profile` - Update current user profile

### Roles
- `GET /api/v1/roles` - Get all roles
- `GET /api/v1/roles/:id` - Get role by ID
- `POST /api/v1/roles` - Create role
- `PATCH /api/v1/roles/:id` - Update role
- `DELETE /api/v1/roles/:id` - Delete role

### Tenants
- `GET /api/v1/tenants` - Get all tenants
- `GET /api/v1/tenants/:id` - Get tenant by ID
- `POST /api/v1/tenants` - Create tenant
- `PATCH /api/v1/tenants/:id` - Update tenant
- `DELETE /api/v1/tenants/:id` - Delete tenant

### Settings
- `GET /api/v1/settings` - Get all settings
- `GET /api/v1/settings/:key` - Get setting by key
- `POST /api/v1/settings/:key` - Set setting
- `DELETE /api/v1/settings/:key` - Delete setting

### Notifications
- `GET /api/v1/notifications` - Get all notifications
- `GET /api/v1/notifications/unread-count` - Get unread count
- `PATCH /api/v1/notifications/:id/read` - Mark as read
- `PATCH /api/v1/notifications/read-all` - Mark all as read

## Multi-Tenancy

The boilerplate supports multiple tenant resolution strategies:

### 1. Header-based (Recommended for APIs)
```bash
curl -H "X-Tenant-ID: tenant-uuid" http://localhost:3000/api/v1/users
```

### 2. Subdomain-based
```
https://tenant1.yourdomain.com/api/v1/users
https://tenant2.yourdomain.com/api/v1/users
```

### 3. JWT Token (Automatic)
The tenant ID is automatically extracted from the JWT token when a user logs in.

## Permission System

Permissions follow the format: `module.action`

Examples:
- `users.create`
- `users.read`
- `users.update`
- `users.delete`
- `roles.manage`

### Using Permissions in Controllers

```typescript
@Controller('users')
export class UsersController {
  @Get()
  @Permissions('users.read')
  findAll() {
    // Only users with 'users.read' permission can access
  }

  @Post()
  @Permissions('users.create')
  create() {
    // Only users with 'users.create' permission can access
  }
}
```

## Authentication Flow

1. **Register**: User registers with email/password
2. **Login**: User logs in, receives access token (15min) and refresh token (7 days)
3. **Access**: Use access token in Authorization header: `Bearer {token}`
4. **Refresh**: When access token expires, use refresh token to get new tokens
5. **Logout**: Revoke refresh token

## Environment Variables

See `.env.example` for all available environment variables.

Key variables:
- `NODE_ENV` - Environment (development, production)
- `PORT` - Application port
- `DB_*` - Database configuration
- `JWT_*` - JWT secrets and expiration
- `MAIL_*` - Email configuration
- `STORAGE_*` - File storage configuration

## Security

The boilerplate implements several security best practices:

- Helmet for security headers
- CORS protection
- Rate limiting/throttling
- JWT token rotation
- Password hashing with bcrypt
- Input validation and sanitization
- SQL injection prevention (TypeORM parameterized queries)
- Soft deletes for audit trail

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Deployment

### Build for production

```bash
npm run build
```

### Run in production

```bash
npm run start:prod
```

### Docker Deployment (Optional)

```bash
docker-compose up -d
```

## Common Tasks

### Add a New Module

1. Generate module: `nest g module modules/my-module`
2. Generate service: `nest g service modules/my-module/services/my-module --flat`
3. Generate controller: `nest g controller modules/my-module/controllers/my-module --flat`
4. Create entity in `modules/my-module/entities/`
5. Create DTOs in `modules/my-module/dto/`
6. Import module in `app.module.ts`

### Add a New Permission

**Option 1: Add to seeder (Recommended)**

1. Edit `src/database/seeds/01-permission.seed.ts`
2. Add your permission to the `permissionsSeedData` array:
```typescript
{
  name: 'module.action',
  displayName: 'Display Name',
  description: 'Description of what this permission allows',
  module: 'module-name',
}
```
3. Run the seeder: `npm run seed`

**Option 2: Manual database insert**

```sql
INSERT INTO permissions (id, name, display_name, description, module)
VALUES (uuid_generate_v4(), 'module.action', 'Display Name', 'Description', 'module');
```

**Option 3: Use API**

Use the permissions management endpoints to create permissions programmatically.

Then use in controller:
```typescript
@Permissions('module.action')
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the UNLICENSED License.

## Support

For issues and questions, please open an issue on GitHub.

## Roadmap

- [ ] WebSocket support for real-time features
- [ ] GraphQL API support
- [ ] Two-factor authentication (2FA)
- [ ] Social authentication (Google, GitHub)
- [ ] Advanced file management with cloud storage (S3, Azure)
- [ ] Background job processing with Bull
- [ ] Scheduled tasks/cron jobs
- [ ] Data export (CSV, Excel, PDF)
- [ ] Advanced analytics and reporting
- [ ] API versioning
- [ ] Health checks endpoint
- [ ] Logging service integration (Winston/Pino)
- [ ] Error tracking (Sentry)

## Credits

Inspired by ASP.NET Boilerplate and built with NestJS.
