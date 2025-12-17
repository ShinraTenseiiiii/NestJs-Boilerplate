import { Column } from 'typeorm';
import { TenantBaseEntity } from './tenant-base.entity';

export abstract class AuditBaseEntity extends TenantBaseEntity {
  @Column({ name: 'created_by_id', type: 'uuid', nullable: true })
  createdById?: string;

  @Column({ name: 'updated_by_id', type: 'uuid', nullable: true })
  updatedById?: string;
}
