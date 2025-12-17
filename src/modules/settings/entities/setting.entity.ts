import { Entity, Column, Index } from 'typeorm';
import { TenantBaseEntity } from '../../../common/entities/tenant-base.entity';

@Entity('settings')
@Index(['tenantId', 'userId', 'key'], { unique: true })
export class Setting extends TenantBaseEntity {
  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  @Index()
  userId?: string;

  @Column()
  @Index()
  key: string;

  @Column({ type: 'jsonb' })
  value: any;

  @Column({ name: 'is_encrypted', default: false })
  isEncrypted: boolean;
}
