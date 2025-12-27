import { Module } from '@nestjs/common';
import { FruitsModule } from '../modules/fruits/fruits.module';
import { FlowersModule } from '../modules/flowers/flowers.module';
import { BulkImportExportService } from './services/bulk-import-export.service';
import { BulkImportExportController } from './controllers/bulk-import-export.controller';

@Module({
  imports: [FruitsModule, FlowersModule],
  controllers: [BulkImportExportController],
  providers: [BulkImportExportService],
  exports: [BulkImportExportService],
})
export class SharedModule {}
