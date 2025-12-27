import {
  Controller,
  Post,
  Get,
  Query,
  UseInterceptors,
  UploadedFile,
  Header,
  Res,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes, ApiQuery, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { BulkImportExportService } from '../services/bulk-import-export.service';
import type { Response } from 'express';
import { ApiResponseDto } from '../../common/dto/api-response.dto';

@ApiTags('Bulk Operations')
@ApiBearerAuth()
@Controller('bulk')
export class BulkImportExportController {
  constructor(private readonly bulkService: BulkImportExportService) {}

  @Post('import')
  @ApiOperation({ summary: 'Bulk import data from Excel' })
  @ApiConsumes('multipart/form-data')
  @ApiQuery({ name: 'module', enum: ['fruits', 'flowers'] })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  async import(
    @UploadedFile() file: Express.Multer.File,
    @Query('module') module: string,
  ): Promise<ApiResponseDto<any>> {
    const result = await this.bulkService.importData(file, module);
    return ApiResponseDto.success(result);
  }

  @Get('export')
  @ApiOperation({ summary: 'Bulk export data to Excel' })
  @ApiQuery({ name: 'module', enum: ['fruits', 'flowers'] })
  @Header('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
  async export(
    @Query('module') module: string,
    @Res() res: Response,
  ) {
    const buffer = await this.bulkService.exportData(module);
    res.setHeader('Content-Disposition', `attachment; filename=${module}_export.xlsx`);
    res.send(buffer);
  }
}
