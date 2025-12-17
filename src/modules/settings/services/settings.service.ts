import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Setting } from '../entities/setting.entity';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(Setting)
    private settingRepository: Repository<Setting>,
  ) {}

  async get(key: string, tenantId?: string, userId?: string): Promise<any> {
    const setting = await this.settingRepository.findOne({
      where: { key, tenantId: tenantId || IsNull(), userId: userId || IsNull() },
    });
    return setting?.value;
  }

  async set(
    key: string,
    value: any,
    tenantId?: string,
    userId?: string,
  ): Promise<Setting> {
    let setting = await this.settingRepository.findOne({
      where: { key, tenantId: tenantId || IsNull(), userId: userId || IsNull() },
    });

    if (setting) {
      setting.value = value;
    } else {
      setting = this.settingRepository.create({
        key,
        value,
        tenantId,
        userId,
      });
    }

    return await this.settingRepository.save(setting);
  }

  async getAll(tenantId?: string, userId?: string): Promise<Setting[]> {
    return await this.settingRepository.find({
      where: { tenantId: tenantId || IsNull(), userId: userId || IsNull() },
    });
  }

  async delete(key: string, tenantId?: string, userId?: string): Promise<void> {
    await this.settingRepository.delete({
      key,
      tenantId: tenantId || IsNull(),
      userId: userId || IsNull(),
    });
  }
}
