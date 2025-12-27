import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { FlowersService } from '../services/flowers.service';
import { CreateFlowerDto } from '../dto/create-flower.dto';
import { Flower } from '../entities/flower.entity';
import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { Public } from '../../../core/decorators/public.decorator';

@ApiTags('Flowers')
@Controller('flowers')
export class FlowersController {
  constructor(private readonly flowersService: FlowersService) {}

  @Public()
  @Post()
  @ApiOperation({ summary: 'Create a new flower' })
  @ApiResponse({ status: 201, description: 'Flower created successfully' })
  async create(
    @Body() createFlowerDto: CreateFlowerDto,
  ): Promise<ApiResponseDto<Flower>> {
    const flower = await this.flowersService.create(createFlowerDto);
    return ApiResponseDto.success(flower, 'Flower created successfully');
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all flowers' })
  @ApiResponse({ status: 200, description: 'Flowers retrieved successfully' })
  async findAll(): Promise<ApiResponseDto<Flower[]>> {
    const flowers = await this.flowersService.findAll();
    return ApiResponseDto.success(flowers);
  }
}
