import { Entity, Column, Index } from 'typeorm';
import { TenantBaseEntity } from '../../../common/entities/tenant-base.entity';
import { EmailStatus } from '../../../shared/enums';

@Entity('email_logs')
export class EmailLog extends TenantBaseEntity {
  @Column({ name: 'to_email' })
  @Index()
  toEmail: string;

  @Column({ name: 'from_email' })
  fromEmail: string;

  @Column()
  subject: string;

  @Column({ nullable: true })
  template?: string;

  @Column({
    type: 'enum',
    enum: EmailStatus,
    default: EmailStatus.PENDING,
  })
  @Index()
  status: EmailStatus;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage?: string;

  @Column({ name: 'sent_at', type: 'timestamp', nullable: true })
  sentAt?: Date;
}
