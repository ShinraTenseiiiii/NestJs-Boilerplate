import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserQueryDto } from '../dto/user-query.dto';
import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { Permissions } from '../../../core/decorators/permissions.decorator';
import { PermissionsGuard } from '../../../core/authorization/guards/permissions.guard';
import { CurrentUser } from '../../../core/decorators/current-user.decorator';
import { CurrentTenant } from '../../../core/decorators/current-tenant.decorator';
import { User } from '../entities/user.entity';
import { PaginatedResult } from '../../../common/dto/pagination.dto';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
@UseGuards(PermissionsGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Permissions('Administration.Users.Create')
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  async create(
    @Body() createUserDto: CreateUserDto,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<User>> {
    const user = await this.usersService.create(createUserDto, tenantId);
    return ApiResponseDto.success(user, 'User created successfully');
  }

  @Get()
  @Permissions('Administration.Users.View')
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Users retrieved successfully' })
  async findAll(
    @Query() query: UserQueryDto,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<PaginatedResult<User>>> {
    const result = await this.usersService.findAll(query, tenantId);
    return ApiResponseDto.success(result);
  }

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully' })
  async getProfile(
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<User>> {
    const user = await this.usersService.getProfile(userId);
    return ApiResponseDto.success(user);
  }

  @Patch('profile')
  @ApiOperation({ summary: 'Update current user profile' })
  @ApiResponse({ status: 200, description: 'Profile updated successfully' })
  async updateProfile(
    @CurrentUser('id') userId: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<ApiResponseDto<User>> {
    const user = await this.usersService.updateProfile(userId, updateUserDto);
    return ApiResponseDto.success(user, 'Profile updated successfully');
  }

  @Get(':id')
  @Permissions('Administration.Users.View')
  @ApiOperation({ summary: 'Get user by id' })
  @ApiResponse({ status: 200, description: 'User retrieved successfully' })
  async findOne(
    @Param('id') id: string,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<User>> {
    const user = await this.usersService.findOne(id, tenantId);
    return ApiResponseDto.success(user);
  }

  @Patch(':id')
  @Permissions('Administration.Users.Edit')
  @ApiOperation({ summary: 'Update user' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<User>> {
    const user = await this.usersService.update(id, updateUserDto, tenantId);
    return ApiResponseDto.success(user, 'User updated successfully');
  }

  @Delete(':id')
  @Permissions('Administration.Users.Delete')
  @ApiOperation({ summary: 'Delete user' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  async remove(
    @Param('id') id: string,
    @CurrentTenant() tenantId: string,
  ): Promise<ApiResponseDto<null>> {
    await this.usersService.remove(id, tenantId);
    return ApiResponseDto.success(null, 'User deleted successfully');
  }
}
