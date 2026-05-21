import { Injectable } from '@nestjs/common';
import { APP_VERSION } from '../../common/responses/response.constants';

export type HealthResponse = {
  status: 'ok';
  service: 'quplex-backend';
  version: string;
  timestamp: string;
};

@Injectable()
export class HealthService {
  getHealth(): HealthResponse {
    return {
      status: 'ok',
      service: 'quplex-backend',
      version: APP_VERSION,
      timestamp: new Date().toISOString(),
    };
  }
}
