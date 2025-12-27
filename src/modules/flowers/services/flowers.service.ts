import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Flower } from '../entities/flower.entity';
import { CreateFlowerDto } from '../dto/create-flower.dto';

@Injectable()
export class FlowersService {
  constructor(
    @InjectRepository(Flower)
    private flowerRepository: Repository<Flower>,
  ) {}

  async create(createFlowerDto: CreateFlowerDto): Promise<Flower> {
    const flower = this.flowerRepository.create(createFlowerDto);
    return await this.flowerRepository.save(flower);
  }

  async findAll(): Promise<Flower[]> {
    return await this.flowerRepository.find();
  }
}
