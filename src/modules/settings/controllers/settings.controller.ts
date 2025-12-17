import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SettingsService } from '../services/settings.service';
import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { CurrentTenant } from '../../../core/decorators/current-tenant.decorator';
import { CurrentUser } from '../../../core/decorators/current-user.decorator';

@ApiTags('Settings')
@ApiBearerAuth()
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all settings' })
  async getAll(
    @CurrentTenant() tenantId: string,
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<any>> {
    const settings = await this.settingsService.getAll(tenantId, userId);
    return ApiResponseDto.success(settings);
  }

  @Get(':key')
  @ApiOperation({ summary: 'Get setting by key' })
  async get(
    @Param('key') key: string,
    @CurrentTenant() tenantId: string,
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<any>> {
    const value = await this.settingsService.get(key, tenantId, userId);
    return ApiResponseDto.success({ key, value });
  }

  @Post(':key')
  @ApiOperation({ summary: 'Set setting' })
  async set(
    @Param('key') key: string,
    @Body('value') value: any,
    @CurrentTenant() tenantId: string,
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<any>> {
    const setting = await this.settingsService.set(key, value, tenantId, userId);
    return ApiResponseDto.success(setting, 'Setting saved successfully');
  }

  @Delete(':key')
  @ApiOperation({ summary: 'Delete setting' })
  async delete(
    @Param('key') key: string,
    @CurrentTenant() tenantId: string,
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<null>> {
    await this.settingsService.delete(key, tenantId, userId);
    return ApiResponseDto.success(null, 'Setting deleted successfully');
  }
}
