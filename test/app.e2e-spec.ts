import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppController } from './../src/app.controller';
import { AppService } from './../src/app.service';
import { GlobalExceptionFilter } from './../src/global-exception.filter';
import { ResponseInterceptor } from './../src/response.interceptor';
import { V1Module } from './../src/v1/v1.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [V1Module],
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalFilters(new GlobalExceptionFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect(({ body }) => {
        expect(body).toMatchObject({
          AppName: 'Quplex by Hilbert Labs',
          Version: '1.0.0',
          status: 200,
          error: false,
          body: 'Hello World!',
          message: 'Success',
        });
      });
  });

  it('/api/v1 (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1')
      .expect(200)
      .expect(({ body }) => {
        expect(body).toMatchObject({
          AppName: 'Quplex by Hilbert Labs',
          Version: '1.0.0',
          status: 200,
          error: false,
          body: {
            version: 'v1',
            message: 'Quplex API v1',
          },
          message: 'Quplex API v1',
        });
      });
  });

  it('/api/v1/does-not-exist (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/does-not-exist')
      .expect(404)
      .expect(({ body }) => {
        expect(body).toMatchObject({
          AppName: 'Quplex by Hilbert Labs',
          Version: '1.0.0',
          status: 404,
          error: true,
          body: null,
        });
      });
  });
});
