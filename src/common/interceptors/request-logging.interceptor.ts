import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { AppLoggerService } from '../logging/app-logger.service';

type RequestLogMetadata = {
  method?: string;
  path?: string;
  statusCode?: number;
  durationMs: number;
  requestId?: string;
  ip?: string;
  userAgent?: string;
};

@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: AppLoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();
    const startedAt = process.hrtime.bigint();

    return next.handle().pipe(
      finalize(() => {
        const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
        const metadata = this.buildMetadata(request, response, durationMs);

        this.logger.log('HTTP request completed', 'RequestLoggingInterceptor', {
          ...metadata,
          durationMs: Math.round(metadata.durationMs * 100) / 100,
        });
      }),
    );
  }

  private buildMetadata(
    request: Request,
    response: Response,
    durationMs: number,
  ): RequestLogMetadata {
    const requestId = this.firstHeaderValue(request.headers['x-request-id']);
    const userAgent = this.firstHeaderValue(request.headers['user-agent']);

    return {
      method: request.method,
      path: request.originalUrl ?? request.url,
      statusCode: response.statusCode,
      durationMs,
      requestId,
      ip: request.ip,
      userAgent,
    };
  }

  private firstHeaderValue(value: string | string[] | undefined): string | undefined {
    if (Array.isArray(value)) {
      return value[0];
    }

    return value;
  }
}
