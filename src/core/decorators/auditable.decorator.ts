import { SetMetadata } from '@nestjs/common';

export const AUDITABLE_KEY = 'isAuditable';
export const Auditable = (action?: string) =>
  SetMetadata(AUDITABLE_KEY, action || true);
