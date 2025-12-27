import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateFlowerDto {
  @ApiProperty({ description: 'The name of the flower' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ description: 'The color of the flower' })
  @IsString()
  @IsOptional()
  color?: string;
}
