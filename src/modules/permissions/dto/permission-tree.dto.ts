import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * ABP-style Permission Tree Node DTO
 */
export class PermissionTreeNodeDto {
  @ApiProperty({ description: 'Permission name (unique identifier)' })
  name: string;

  @ApiProperty({ description: 'Display name of the permission' })
  displayName: string;

  @ApiPropertyOptional({ description: 'Description of the permission' })
  description?: string;

  @ApiPropertyOptional({ description: 'Parent permission name' })
  parentName?: string;

  @ApiPropertyOptional({ description: 'Whether this permission is granted by default' })
  isGrantedByDefault?: boolean;

  @ApiPropertyOptional({ description: 'Child permissions', type: [PermissionTreeNodeDto] })
  children?: PermissionTreeNodeDto[];

  constructor(partial: Partial<PermissionTreeNodeDto>) {
    Object.assign(this, partial);
  }
}

/**
 * ABP-style Permission Tree Response
 */
export class PermissionTreeDto {
  @ApiProperty({ description: 'Root permissions with their children', type: [PermissionTreeNodeDto] })
  permissions: PermissionTreeNodeDto[];

  constructor(permissions: PermissionTreeNodeDto[]) {
    this.permissions = permissions;
  }
}

/**
 * Flat Permission DTO
 */
export class FlatPermissionDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  displayName: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiPropertyOptional()
  parentName?: string;

  @ApiPropertyOptional()
  module?: string;

  @ApiProperty()
  order: number;

  @ApiProperty()
  isGrantedByDefault: boolean;
}
