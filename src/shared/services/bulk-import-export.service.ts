import { Injectable, BadRequestException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import * as XLSX from 'xlsx';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateFruitDto } from '../../modules/fruits/dto/create-fruit.dto';
import { CreateFlowerDto } from '../../modules/flowers/dto/create-flower.dto';
import { Fruit } from '../../modules/fruits/entities/fruit.entity';
import { Flower } from '../../modules/flowers/entities/flower.entity';

@Injectable()
export class BulkImportExportService {
  constructor(private dataSource: DataSource) {}

  async importData(file: any, moduleType: string) {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    if (data.length === 0) {
      throw new BadRequestException('Excel sheet is empty');
    }

    const { dtoClass, entityClass } = this.getModuleMetadata(moduleType);

    return await this.dataSource.transaction(async (manager: EntityManager) => {
      const results: any[] = [];
      const errors: any[] = [];

      for (let i = 0; i < data.length; i++) {
        const row = data[i] as any;
        const dtoInstance = plainToInstance(dtoClass, row) as any;
        const validationErrors = await validate(dtoInstance, {
          whitelist: true,
          forbidNonWhitelisted: true,
        });

        if (validationErrors.length > 0) {
          const detailedErrors = validationErrors.map(err => ({
            row: i + 2,
            property: err.property,
            constraints: err.constraints,
            message: err.constraints ? Object.values(err.constraints).join(', ') : `Invalid property: ${err.property}`,
          }));
          errors.push(...detailedErrors);
          continue;
        }

        try {
          // Robust check for duplicates to collect ALL errors as requested
          if (dtoInstance.name) {
            const existing = await manager.findOne(entityClass, {
              where: { name: dtoInstance.name } as any,
            });
            if (existing) {
              errors.push({
                row: i + 2,
                property: 'name',
                message: `Duplicate entry: '${dtoInstance.name}' already exists in ${moduleType}.`,
              });
              continue;
            }
          }

          const entity = manager.create(entityClass, dtoInstance);
          const saved = await manager.save(entity);
          results.push(saved);
        } catch (error: any) {
          errors.push({
            row: i + 2,
            message: `Unexpected error: ${error.message}`,
          });
        }
      }

      if (errors.length > 0) {
        throw new BadRequestException({
          message: `Bulk import failed with ${errors.length} errors.`,
          details: errors,
        });
      }

      return {
        message: `Successfully imported ${results.length} items into ${moduleType}`,
        count: results.length,
      };
    });
  }

  private getModuleMetadata(moduleType: string): { dtoClass: any; entityClass: any } {
    switch (moduleType.toLowerCase()) {
      case 'fruits':
        return { dtoClass: CreateFruitDto, entityClass: Fruit };
      case 'flowers':
        return { dtoClass: CreateFlowerDto, entityClass: Flower };
      default:
        throw new BadRequestException(`Unsupported module: ${moduleType}`);
    }
  }

  async exportData(moduleType: string) {
    const { entityClass } = this.getModuleMetadata(moduleType);
    const repository = this.dataSource.getRepository(entityClass);
    const data = await repository.find();

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, moduleType);

    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
    return buffer;
  }
}
