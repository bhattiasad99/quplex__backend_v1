import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { registerAppGlobals } from './../src/app-bootstrap';
import { AppController } from './../src/app.controller';
import { AppService } from './../src/app.service';
import { CommonModule } from './../src/common/common.module';
import { V1Module } from './../src/v1/v1.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [CommonModule, V1Module],
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    app = moduleFixture.createNestApplication();
    registerAppGlobals(app);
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

  it('/api/v1/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect(({ body }) => {
        expect(body).toMatchObject({
          AppName: 'Quplex by Hilbert Labs',
          Version: '1.0.0',
          status: 200,
          error: false,
          body: {
            status: 'ok',
            service: 'quplex-backend',
            version: '1.0.0',
          },
          message: 'Quplex API health check',
        });
        expect(Date.parse(body.body.timestamp)).not.toBeNaN();
        expect(JSON.stringify(body)).not.toContain('postgresql://');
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
