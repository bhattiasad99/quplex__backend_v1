import { Injectable } from '@nestjs/common';

type V1RootResponse = {
  version: string;
  message: string;
};

@Injectable()
export class V1Service {
  getRoot(): V1RootResponse {
    return {
      version: 'v1',
      message: 'Quplex API v1',
    };
  }
}
