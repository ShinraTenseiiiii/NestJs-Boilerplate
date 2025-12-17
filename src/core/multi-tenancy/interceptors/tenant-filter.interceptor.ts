import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';

/**
 * Interceptor to automatically filter queries by tenant
 * This can be enhanced to work with TypeORM query builders
 */
@Injectable()
export class TenantFilterInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const tenantId = request.tenantId;

    // Store tenant context that can be used by repositories
    if (tenantId) {
      request.tenantContext = { tenantId };
    }

    return next.handle();
  }
}
