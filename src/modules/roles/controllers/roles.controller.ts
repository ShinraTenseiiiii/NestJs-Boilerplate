import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RolesService } from '../services/roles.service';
import { CreateRoleDto } from '../dto/create-role.dto';
import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { Permissions } from '../../../core/decorators/permissions.decorator';
import { PermissionsGuard } from '../../../core/authorization/guards/permissions.guard';
import { CurrentTenant } from '../../../core/decorators/current-tenant.decorator';
import { Role } from '../entities/role.entity';

@ApiTags('Roles')
@ApiBearerAuth()
@Controller('roles')
@UseGuards(PermissionsGuard)
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  @Permissions('roles.create')
  @ApiOperation({ summary: 'Create a new role' })
  async create(
    @Body() createRoleDto: CreateRoleDto,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<Role>> {
    const role = await this.rolesService.create(createRoleDto, tenantId);
    return ApiResponseDto.success(role, 'Role created successfully');
  }

  @Get()
  @Permissions('roles.read')
  @ApiOperation({ summary: 'Get all roles' })
  async findAll(@CurrentTenant() tenantId: string): Promise<ApiResponseDto<Role[]>> {
    const roles = await this.rolesService.findAll(tenantId);
    return ApiResponseDto.success(roles);
  }

  @Get(':id')
  @Permissions('roles.read')
  @ApiOperation({ summary: 'Get role by id' })
  async findOne(
    @Param('id') id: string,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<Role>> {
    const role = await this.rolesService.findOne(id, tenantId);
    return ApiResponseDto.success(role);
  }

  @Patch(':id')
  @Permissions('roles.update')
  @ApiOperation({ summary: 'Update role' })
  async update(
    @Param('id') id: string,
    @Body() updateDto: Partial<CreateRoleDto>,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<Role>> {
    const role = await this.rolesService.update(id, updateDto, tenantId);
    return ApiResponseDto.success(role, 'Role updated successfully');
  }

  @Delete(':id')
  @Permissions('roles.delete')
  @ApiOperation({ summary: 'Delete role' })
  async remove(
    @Param('id') id: string,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<null>> {
    await this.rolesService.remove(id, tenantId);
    return ApiResponseDto.success(null, 'Role deleted successfully');
  }
}
