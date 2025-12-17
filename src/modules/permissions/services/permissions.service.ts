import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from '../entities/permission.entity';
import { PermissionTreeNodeDto, PermissionTreeDto, FlatPermissionDto } from '../dto/permission-tree.dto';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,
  ) {}

  /**
   * Get all permissions as a flat list
   */
  async findAll(): Promise<Permission[]> {
    return await this.permissionRepository.find({
      order: { parentName: 'ASC', order: 'ASC' },
    });
  }

  /**
   * Get permission tree in ABP format
   */
  async getPermissionTree(): Promise<PermissionTreeDto> {
    const allPermissions = await this.permissionRepository.find({
      order: { order: 'ASC' },
    });

    // Build the tree structure
    const tree = this.buildPermissionTree(allPermissions);

    return new PermissionTreeDto(tree);
  }

  /**
   * Get all permissions as flat list (for simple listing)
   */
  async getAllPermissionsFlat(): Promise<FlatPermissionDto[]> {
    const permissions = await this.permissionRepository.find({
      order: { parentName: 'ASC', order: 'ASC' },
    });

    return permissions.map((p) => ({
      name: p.name,
      displayName: p.displayName,
      description: p.description,
      parentName: p.parentName,
      module: p.module,
      order: p.order,
      isGrantedByDefault: p.isGrantedByDefault,
    }));
  }

  /**
   * Build hierarchical tree from flat permission list
   */
  private buildPermissionTree(permissions: Permission[]): PermissionTreeNodeDto[] {
    // Create a map for quick lookup
    const permissionMap = new Map<string, PermissionTreeNodeDto>();

    // First pass: Create all nodes
    permissions.forEach((permission) => {
      permissionMap.set(
        permission.name,
        new PermissionTreeNodeDto({
          name: permission.name,
          displayName: permission.displayName,
          description: permission.description,
          parentName: permission.parentName,
          isGrantedByDefault: permission.isGrantedByDefault,
          children: [],
        }),
      );
    });

    // Second pass: Build the tree structure
    const rootNodes: PermissionTreeNodeDto[] = [];

    permissions.forEach((permission) => {
      const node = permissionMap.get(permission.name);
      if (!node) return;

      if (!permission.parentName) {
        // Root level permission
        rootNodes.push(node);
      } else {
        // Child permission - add to parent
        const parentNode = permissionMap.get(permission.parentName);
        if (parentNode) {
          if (!parentNode.children) {
            parentNode.children = [];
          }
          parentNode.children.push(node);
        }
      }
    });

    return rootNodes;
  }

  /**
   * Get a single permission by name
   */
  async findByName(name: string): Promise<Permission | null> {
    return await this.permissionRepository.findOne({
      where: { name },
      relations: ['children'],
    });
  }

  /**
   * Get permissions by module
   */
  async findByModule(module: string): Promise<Permission[]> {
    return await this.permissionRepository.find({
      where: { module },
      order: { order: 'ASC' },
    });
  }
}
