import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from '../entities/tenant.entity';
import { BusinessException } from '../../../core/exceptions/exceptions/business.exception';
import { NotFoundException } from '../../../core/exceptions/exceptions/not-found.exception';

export interface CreateTenantDto {
  name: string;
  slug: string;
  settings?: Record<string, any>;
}

@Injectable()
export class TenantsService {
  constructor(
    @InjectRepository(Tenant)
    private tenantRepository: Repository<Tenant>,
  ) {}

  async create(createDto: CreateTenantDto): Promise<Tenant> {
    const existing = await this.tenantRepository.findOne({
      where: [{ name: createDto.name }, { slug: createDto.slug }],
    });

    if (existing) {
      throw new BusinessException('Tenant with this name or slug already exists');
    }

    const tenant = this.tenantRepository.create(createDto);
    return await this.tenantRepository.save(tenant);
  }

  async findAll(): Promise<Tenant[]> {
    return await this.tenantRepository.find();
  }

  async findOne(id: string): Promise<Tenant> {
    const tenant = await this.tenantRepository.findOne({ where: { id } });
    if (!tenant) {
      throw new NotFoundException('Tenant', id);
    }
    return tenant;
  }

  async update(id: string, updateDto: Partial<CreateTenantDto>): Promise<Tenant> {
    const tenant = await this.findOne(id);
    Object.assign(tenant, updateDto);
    return await this.tenantRepository.save(tenant);
  }

  async remove(id: string): Promise<void> {
    const tenant = await this.findOne(id);
    await this.tenantRepository.softRemove(tenant);
  }
}
