import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { APP_NAME, APP_VERSION } from "./response.constants"

type SuccessPayload = {
  body?: unknown;
  message?: string;
};

type ApiResponse = {
  AppName: string;
  Version: string;
  status: number;
  error: boolean;
  body: unknown;
  message: string;
};

@Injectable()
export class ResponseInterceptor implements NestInterceptor<unknown, ApiResponse> {

  private static isSuccessPayload(data: unknown): data is SuccessPayload {
    return data !== null && typeof data === 'object';
  }

  intercept(
    context: ExecutionContext,
    next: CallHandler<unknown>,
  ): Observable<ApiResponse> {
    const response = context.switchToHttp().getResponse<{ statusCode: number }>();

    return next.handle().pipe(
      map((data: unknown) => {
        const payload = ResponseInterceptor.isSuccessPayload(data)
          ? data
          : undefined;
        const body = payload && 'body' in payload ? payload.body : (data ?? null);
        const message =
          payload && typeof payload.message === 'string'
            ? payload.message
            : 'Success';

        return {
          AppName: APP_NAME,
          Version: APP_VERSION,
          status: response.statusCode,
          error: false,
          body,
          message,
        };
      }),
    );
  }
}

