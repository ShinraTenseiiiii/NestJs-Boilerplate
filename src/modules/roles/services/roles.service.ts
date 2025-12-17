import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Role } from '../entities/role.entity';
import { Permission } from '../../permissions/entities/permission.entity';
import { CreateRoleDto } from '../dto/create-role.dto';
import { BusinessException } from '../../../core/exceptions/exceptions/business.exception';
import { NotFoundException } from '../../../core/exceptions/exceptions/not-found.exception';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,
  ) {}

  async create(createRoleDto: CreateRoleDto, tenantId?: string): Promise<Role> {
    const existing = await this.roleRepository.findOne({
      where: { name: createRoleDto.name, tenantId },
    });

    if (existing) {
      throw new BusinessException('Role with this name already exists');
    }

    let permissions: Permission[] = [];
    if (createRoleDto.permissionIds) {
      permissions = await this.permissionRepository.find({
        where: { id: In(createRoleDto.permissionIds) },
      });
    }

    const role = this.roleRepository.create({
      ...createRoleDto,
      tenantId,
      permissions,
    });

    return await this.roleRepository.save(role);
  }

  async findAll(tenantId?: string): Promise<Role[]> {
    return await this.roleRepository.find({
      where: { tenantId },
      relations: ['permissions'],
    });
  }

  async findOne(id: string, tenantId?: string): Promise<Role> {
    const role = await this.roleRepository.findOne({
      where: { id, tenantId },
      relations: ['permissions'],
    });

    if (!role) {
      throw new NotFoundException('Role', id);
    }

    return role;
  }

  async update(id: string, updateDto: Partial<CreateRoleDto>, tenantId?: string): Promise<Role> {
    const role = await this.findOne(id, tenantId);

    if (role.isStatic) {
      throw new BusinessException('Cannot modify static roles');
    }

    if (updateDto.permissionIds) {
      role.permissions = await this.permissionRepository.find({
        where: { id: In(updateDto.permissionIds) },
      });
    }

    Object.assign(role, updateDto);
    return await this.roleRepository.save(role);
  }

  async remove(id: string, tenantId?: string): Promise<void> {
    const role = await this.findOne(id, tenantId);

    if (role.isStatic) {
      throw new BusinessException('Cannot delete static roles');
    }

    await this.roleRepository.softRemove(role);
  }
}
