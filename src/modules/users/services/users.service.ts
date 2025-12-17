import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, In } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { Role } from '../../roles/entities/role.entity';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserQueryDto } from '../dto/user-query.dto';
import { PaginatedResult } from '../../../common/dto/pagination.dto';
import { BusinessException } from '../../../core/exceptions/exceptions/business.exception';
import { NotFoundException } from '../../../core/exceptions/exceptions/not-found.exception';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}

  async create(
    createUserDto: CreateUserDto,
    tenantId?: string,
  ): Promise<User> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new BusinessException('User with this email already exists');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(createUserDto.password, 10);

    // Get roles if provided
    let roles: Role[] = [];
    if (createUserDto.roleIds && createUserDto.roleIds.length > 0) {
      roles = await this.roleRepository.find({
        where: { id: In(createUserDto.roleIds) },
      });
    }

    // Create user
    const user = this.userRepository.create({
      email: createUserDto.email,
      passwordHash,
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
      phone: createUserDto.phone,
      status: createUserDto.status,
      tenantId,
      roles,
    });

    return await this.userRepository.save(user);
  }

  async findAll(
    query: UserQueryDto,
    tenantId?: string,
  ): Promise<PaginatedResult<User>> {
    const { page = 1, limit = 10, search, status, roleId } = query;

    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.roles', 'roles')
      .leftJoinAndSelect('roles.permissions', 'permissions');

    // Filter by tenant
    if (tenantId) {
      queryBuilder.andWhere('user.tenantId = :tenantId', { tenantId });
    }

    // Search
    if (search) {
      queryBuilder.andWhere(
        '(user.firstName ILIKE :search OR user.lastName ILIKE :search OR user.email ILIKE :search)',
        { search: `${search}%` },
      );
    }

    // Filter by status
    if (status) {
      queryBuilder.andWhere('user.status = :status', { status });
    }

    // Filter by role
    if (roleId) {
      queryBuilder.andWhere('roles.id = :roleId', { roleId });
    }

    // Pagination
    const skip = (page - 1) * limit;
    queryBuilder.skip(skip).take(limit);

    const [data, total] = await queryBuilder.getManyAndCount();

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async findOne(id: string, tenantId?: string): Promise<User> {
    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.roles', 'roles')
      .leftJoinAndSelect('roles.permissions', 'permissions')
      .where('user.id = :id', { id });

    if (tenantId) {
      queryBuilder.andWhere('user.tenantId = :tenantId', { tenantId });
    }

    const user = await queryBuilder.getOne();

    if (!user) {
      throw new NotFoundException('User', id);
    }

    return user;
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
    tenantId?: string,
  ): Promise<User> {
    const user = await this.findOne(id, tenantId);

    // Check email uniqueness if being updated
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: updateUserDto.email },
      });

      if (existingUser) {
        throw new BusinessException('User with this email already exists');
      }
    }

    // Update roles if provided
    if (updateUserDto.roleIds) {
      user.roles = await this.roleRepository.find({
        where: { id: In(updateUserDto.roleIds) },
      });
    }

    // Update other fields
    Object.assign(user, {
      email: updateUserDto.email ?? user.email,
      firstName: updateUserDto.firstName ?? user.firstName,
      lastName: updateUserDto.lastName ?? user.lastName,
      phone: updateUserDto.phone ?? user.phone,
      status: updateUserDto.status ?? user.status,
    });

    return await this.userRepository.save(user);
  }

  async remove(id: string, tenantId?: string): Promise<void> {
    const user = await this.findOne(id, tenantId);
    await this.userRepository.softRemove(user);
  }

  async getProfile(userId: string): Promise<User> {
    return await this.findOne(userId);
  }

  async updateProfile(userId: string, updateDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(userId);

    // Don't allow status change via profile update
    delete updateDto.status;
    delete updateDto.roleIds;

    Object.assign(user, updateDto);

    return await this.userRepository.save(user);
  }
}
