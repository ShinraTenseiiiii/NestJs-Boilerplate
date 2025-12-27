import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { FruitsService } from '../services/fruits.service';
import { CreateFruitDto } from '../dto/create-fruit.dto';
import { Fruit } from '../entities/fruit.entity';
import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { Public } from '../../../core/decorators/public.decorator';

@ApiTags('Fruits')
@Controller('fruits')
export class FruitsController {
  constructor(private readonly fruitsService: FruitsService) {}

  @Public()
  @Post()
  @ApiOperation({ summary: 'Create a new fruit' })
  @ApiResponse({ status: 201, description: 'Fruit created successfully' })
  async create(
    @Body() createFruitDto: CreateFruitDto,
  ): Promise<ApiResponseDto<Fruit>> {
    const fruit = await this.fruitsService.create(createFruitDto);
    return ApiResponseDto.success(fruit, 'Fruit created successfully');
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all fruits' })
  @ApiResponse({ status: 200, description: 'Fruits retrieved successfully' })
  async findAll(): Promise<ApiResponseDto<Fruit[]>> {
    const fruits = await this.fruitsService.findAll();
    return ApiResponseDto.success(fruits);
  }
}
