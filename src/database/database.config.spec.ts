import { ConfigService } from '@nestjs/config';
import { createTypeOrmOptions } from './database.config';

describe('createTypeOrmOptions', () => {
  it('returns production-safe PostgreSQL options when DB_URL is present', () => {
    const configService = {
      get: jest.fn().mockReturnValue('postgresql://user:pass@localhost:5432/quplex_test'),
    } as unknown as ConfigService;

    expect(createTypeOrmOptions(configService)).toEqual({
      type: 'postgres',
      url: 'postgresql://user:pass@localhost:5432/quplex_test',
      autoLoadEntities: true,
      synchronize: false,
    });
  });

  it('fails clearly when DB_URL is missing', () => {
    const configService = {
      get: jest.fn().mockReturnValue(undefined),
    } as unknown as ConfigService;

    expect(() => createTypeOrmOptions(configService)).toThrow(
      'DB_URL is required to connect to the database.',
    );
  });
});
