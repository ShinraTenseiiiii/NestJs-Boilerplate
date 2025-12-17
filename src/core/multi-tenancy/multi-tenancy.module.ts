import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tenant } from '../../modules/tenants/entities/tenant.entity';
import { TenantMiddleware } from './middleware/tenant.middleware';
import { TenantGuard } from './guards/tenant.guard';

@Module({
  imports: [TypeOrmModule.forFeature([Tenant])],
  providers: [TenantGuard],
  exports: [TenantGuard],
})
export class MultiTenancyModule {}

export { TenantMiddleware };
