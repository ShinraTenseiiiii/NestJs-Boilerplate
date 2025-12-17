import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from '../../../modules/tenants/entities/tenant.entity';

declare global {
  namespace Express {
    interface Request {
      tenantId?: string;
      tenant?: Tenant;
    }
  }
}

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(
    @InjectRepository(Tenant)
    private tenantRepository: Repository<Tenant>,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    let tenant: Tenant | null = null;

    // 1. Try to get tenant from header
    const tenantId = req.headers['x-tenant-id'] as string;
    if (tenantId) {
      tenant = await this.tenantRepository.findOne({
        where: { id: tenantId, isActive: true },
      });
    }

    // 2. Try to get tenant from subdomain
    if (!tenant) {
      const host = req.headers.host || '';
      const subdomain = host.split('.')[0];

      if (subdomain && subdomain !== 'www' && subdomain !== 'api') {
        tenant = await this.tenantRepository.findOne({
          where: { slug: subdomain, isActive: true },
        });
      }
    }

    // 3. Try to get tenant from JWT token (user context)
    if (!tenant && req.user && (req.user as any).tenantId) {
      const userTenantId = (req.user as any).tenantId;
      tenant = await this.tenantRepository.findOne({
        where: { id: userTenantId, isActive: true },
      });
    }

    if (tenant) {
      req.tenantId = tenant.id;
      req.tenant = tenant;
    }

    next();
  }
}
