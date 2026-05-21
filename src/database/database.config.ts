import { ConfigService } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { getRequiredConfigValue } from '../config/env-reader';

export function createTypeOrmOptions(
  configService: ConfigService,
): TypeOrmModuleOptions {
  const dbUrl = getRequiredConfigValue(configService, 'DB_URL');

  return {
    type: 'postgres',
    url: dbUrl,
    autoLoadEntities: true,
    synchronize: false,
  };
}
