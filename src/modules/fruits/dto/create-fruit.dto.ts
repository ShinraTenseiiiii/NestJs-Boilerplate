import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateFruitDto {
  @ApiProperty({ description: 'The name of the fruit' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ description: 'The color of the fruit' })
  @IsString()
  @IsOptional()
  color?: string;
}
