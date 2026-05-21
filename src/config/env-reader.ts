import { ConfigService } from '@nestjs/config';

export function getRequiredConfigValue(
  configService: ConfigService,
  key: string,
): string {
  const value = configService.get<string>(key);

  if (!value) {
    throw new Error(`${key} is required to connect to the database.`);
  }

  return value;
}
