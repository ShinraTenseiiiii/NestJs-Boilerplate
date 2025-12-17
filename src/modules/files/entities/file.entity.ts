import { Entity, Column, Index } from 'typeorm';
import { TenantBaseEntity } from '../../../common/entities/tenant-base.entity';
import { StorageType } from '../../../shared/enums';

@Entity('files')
export class File extends TenantBaseEntity {
  @Column({ name: 'user_id', type: 'uuid' })
  @Index()
  userId: string;

  @Column()
  filename: string;

  @Column({ name: 'original_name' })
  originalName: string;

  @Column({ name: 'mime_type' })
  mimeType: string;

  @Column({ type: 'bigint' })
  size: number;

  @Column({
    name: 'storage_type',
    type: 'enum',
    enum: StorageType,
    default: StorageType.LOCAL,
  })
  storageType: StorageType;

  @Column({ name: 'storage_path' })
  storagePath: string;

  @Column()
  url: string;

  @Column({ name: 'is_public', default: false })
  isPublic: boolean;
}
