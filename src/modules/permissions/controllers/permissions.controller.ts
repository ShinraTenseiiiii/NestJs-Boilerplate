import { Controller, Get, UseGuards, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PermissionsService } from '../services/permissions.service';
import { ApiResponseDto, ListResultDto } from '../../../common/dto/api-response.dto';
import { Permissions } from '../../../core/decorators/permissions.decorator';
import { PermissionsGuard } from '../../../core/authorization/guards/permissions.guard';
import { PermissionTreeDto, FlatPermissionDto } from '../dto/permission-tree.dto';

@ApiTags('Permissions')
@ApiBearerAuth()
@Controller('permissions')
@UseGuards(PermissionsGuard)
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Get('tree')
  @Permissions('Administration.Permissions.View')
  @ApiOperation({ summary: 'Get permission tree (ABP-style hierarchy)' })
  async getPermissionTree(): Promise<ApiResponseDto<PermissionTreeDto>> {
    const tree = await this.permissionsService.getPermissionTree();
    return ApiResponseDto.success(tree);
  }

  @Get('all')
  @Permissions('Administration.Permissions.View')
  @ApiOperation({ summary: 'Get all permissions as flat list' })
  async getAllPermissions(): Promise<ApiResponseDto<ListResultDto<FlatPermissionDto>>> {
    const permissions = await this.permissionsService.getAllPermissionsFlat();
    return ApiResponseDto.success(new ListResultDto(permissions));
  }

  @Get('module/:module')
  @Permissions('Administration.Permissions.View')
  @ApiOperation({ summary: 'Get permissions by module' })
  async getPermissionsByModule(
    @Param('module') module: string,
  ): Promise<ApiResponseDto<ListResultDto<FlatPermissionDto>>> {
    const permissions = await this.permissionsService.findByModule(module);
    const flatPermissions = permissions.map((p) => ({
      name: p.name,
      displayName: p.displayName,
      description: p.description,
      parentName: p.parentName,
      module: p.module,
      order: p.order,
      isGrantedByDefault: p.isGrantedByDefault,
    }));
    return ApiResponseDto.success(new ListResultDto(flatPermissions));
  }

  @Get(':name')
  @Permissions('Administration.Permissions.View')
  @ApiOperation({ summary: 'Get permission by name' })
  async getPermissionByName(@Param('name') name: string): Promise<ApiResponseDto<FlatPermissionDto>> {
    const permission = await this.permissionsService.findByName(name);

    if (!permission) {
      return ApiResponseDto.error('Permission not found', 404);
    }

    const dto: FlatPermissionDto = {
      name: permission.name,
      displayName: permission.displayName,
      description: permission.description,
      parentName: permission.parentName,
      module: permission.module,
      order: permission.order,
      isGrantedByDefault: permission.isGrantedByDefault,
    };

    return ApiResponseDto.success(dto);
  }
}
