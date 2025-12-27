import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

@Entity('flowers')
export class Flower extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  color: string;
}
