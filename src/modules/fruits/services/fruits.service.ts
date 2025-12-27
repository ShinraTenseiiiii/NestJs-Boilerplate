import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fruit } from '../entities/fruit.entity';
import { CreateFruitDto } from '../dto/create-fruit.dto';

@Injectable()
export class FruitsService {
  constructor(
    @InjectRepository(Fruit)
    private fruitRepository: Repository<Fruit>,
  ) {}

  async create(createFruitDto: CreateFruitDto): Promise<Fruit> {
    const fruit = this.fruitRepository.create(createFruitDto);
    return await this.fruitRepository.save(fruit);
  }

  async findAll(): Promise<Fruit[]> {
    return await this.fruitRepository.find();
  }
}
