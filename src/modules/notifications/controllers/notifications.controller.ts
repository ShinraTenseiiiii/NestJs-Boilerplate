import { Controller, Get, Patch, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { NotificationsService } from '../services/notifications.service';
import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { CurrentUser } from '../../../core/decorators/current-user.decorator';
import { Notification } from '../entities/notification.entity';

@ApiTags('Notifications')
@ApiBearerAuth()
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all notifications' })
  async findAll(
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<Notification[]>> {
    const notifications = await this.notificationsService.findAllForUser(userId);
    return ApiResponseDto.success(notifications);
  }

  @Get('unread-count')
  @ApiOperation({ summary: 'Get unread count' })
  async getUnreadCount(
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<{ count: number }>> {
    const count = await this.notificationsService.getUnreadCount(userId);
    return ApiResponseDto.success({ count });
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark notification as read' })
  async markAsRead(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<Notification | null>> {
    const notification = await this.notificationsService.markAsRead(id, userId);
    return ApiResponseDto.success(notification);
  }

  @Patch('read-all')
  @ApiOperation({ summary: 'Mark all notifications as read' })
  async markAllAsRead(
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponseDto<null>> {
    await this.notificationsService.markAllAsRead(userId);
    return ApiResponseDto.success(null, 'All notifications marked as read');
  }
}
