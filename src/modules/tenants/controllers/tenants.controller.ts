import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TenantsService } from '../services/tenants.service';
import type { CreateTenantDto } from '../services/tenants.service';
import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { Permissions } from '../../../core/decorators/permissions.decorator';
import { PermissionsGuard } from '../../../core/authorization/guards/permissions.guard';
import { Tenant } from '../entities/tenant.entity';

@ApiTags('Tenants')
@ApiBearerAuth()
@Controller('tenants')
@UseGuards(PermissionsGuard)
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Post()
  @Permissions('tenants.create')
  @ApiOperation({ summary: 'Create a new tenant' })
  async create(@Body() createDto: CreateTenantDto): Promise<ApiResponseDto<Tenant>> {
    const tenant = await this.tenantsService.create(createDto);
    return ApiResponseDto.success(tenant, 'Tenant created successfully');
  }

  @Get()
  @Permissions('tenants.read')
  @ApiOperation({ summary: 'Get all tenants' })
  async findAll(): Promise<ApiResponseDto<Tenant[]>> {
    const tenants = await this.tenantsService.findAll();
    return ApiResponseDto.success(tenants);
  }

  @Get(':id')
  @Permissions('tenants.read')
  @ApiOperation({ summary: 'Get tenant by id' })
  async findOne(@Param('id') id: string): Promise<ApiResponseDto<Tenant>> {
    const tenant = await this.tenantsService.findOne(id);
    return ApiResponseDto.success(tenant);
  }

  @Patch(':id')
  @Permissions('tenants.update')
  @ApiOperation({ summary: 'Update tenant' })
  async update(
    @Param('id') id: string,
    @Body() updateDto: Partial<CreateTenantDto>,
  ): Promise<ApiResponseDto<Tenant>> {
    const tenant = await this.tenantsService.update(id, updateDto);
    return ApiResponseDto.success(tenant, 'Tenant updated successfully');
  }

  @Delete(':id')
  @Permissions('tenants.delete')
  @ApiOperation({ summary: 'Delete tenant' })
  async remove(@Param('id') id: string): Promise<ApiResponseDto<null>> {
    await this.tenantsService.remove(id);
    return ApiResponseDto.success(null, 'Tenant deleted successfully');
  }
}
