import { SetMetadata } from '@nestjs/common';
import { REQUIRE_TENANT_KEY } from '../guards/tenant.guard';

export const RequireTenant = (required = true) =>
  SetMetadata(REQUIRE_TENANT_KEY, required);
