import { Entity, Column, ManyToMany, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Role } from '../../roles/entities/role.entity';

@Entity('permissions')
export class Permission extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ name: 'display_name' })
  displayName: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ nullable: true })
  module: string;

  @Column({ name: 'parent_name', nullable: true })
  parentName?: string;

  @ManyToOne(() => Permission, (permission) => permission.children, { nullable: true })
  @JoinColumn({ name: 'parent_name', referencedColumnName: 'name' })
  parent?: Permission;

  @OneToMany(() => Permission, (permission) => permission.parent)
  children: Permission[];

  @Column({ name: 'is_granted_by_default', default: false })
  isGrantedByDefault: boolean;

  @Column({ default: 0 })
  order: number;

  @ManyToMany(() => Role, (role) => role.permissions)
  roles: Role[];
}
