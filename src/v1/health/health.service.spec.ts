import { HealthService } from './health.service';

describe('HealthService', () => {
  it('returns safe health information', () => {
    const service = new HealthService();
    const result = service.getHealth();

    expect(result).toMatchObject({
      status: 'ok',
      service: 'quplex-backend',
      version: '1.0.0',
    });
    expect(Date.parse(result.timestamp)).not.toBeNaN();
    expect(JSON.stringify(result)).not.toContain('postgresql://');
  });
});
