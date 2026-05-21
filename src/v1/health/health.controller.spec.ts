import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [HealthService],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('returns a health payload with a message for the response envelope', () => {
    const result = controller.getHealth();

    expect(result.message).toBe('Quplex API health check');
    expect(result.body).toMatchObject({
      status: 'ok',
      service: 'quplex-backend',
      version: '1.0.0',
    });
  });
});
