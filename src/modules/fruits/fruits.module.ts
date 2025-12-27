import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fruit } from './entities/fruit.entity';
import { FruitsService } from './services/fruits.service';
import { FruitsController } from './controllers/fruits.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Fruit])],
  controllers: [FruitsController],
  providers: [FruitsService],
  exports: [FruitsService],
})
export class FruitsModule {}
