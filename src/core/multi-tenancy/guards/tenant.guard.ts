import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ForbiddenException } from '../../exceptions/exceptions/forbidden.exception';

export const REQUIRE_TENANT_KEY = 'requireTenant';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requireTenant = this.reflector.getAllAndOverride<boolean>(
      REQUIRE_TENANT_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If tenant is not required, allow access
    if (requireTenant === false) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const tenantId = request.tenantId;

    // If tenant is required but not present
    if (!tenantId && requireTenant) {
      throw new ForbiddenException('Tenant context is required');
    }

    return true;
  }
}
