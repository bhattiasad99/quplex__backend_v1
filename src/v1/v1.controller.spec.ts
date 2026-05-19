import { Test, TestingModule } from '@nestjs/testing';
import { V1Controller } from './v1.controller';
import { V1Service } from './v1.service';

describe('V1Controller', () => {
  let v1Controller: V1Controller;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [V1Controller],
      providers: [V1Service],
    }).compile();

    v1Controller = app.get<V1Controller>(V1Controller);
  });

  describe('root', () => {
    it('should return the v1 API identity', () => {
      expect(v1Controller.getRoot()).toEqual({
        version: 'v1',
        message: 'Quplex API v1',
      });
    });
  });
});
