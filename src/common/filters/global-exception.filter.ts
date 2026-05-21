import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Optional,
} from '@nestjs/common';
import {
  APP_NAME,
  APP_VERSION,
} from '../responses/response.constants';
import { AppLoggerService } from '../logging/app-logger.service';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  constructor(@Optional() private readonly logger?: AppLoggerService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse();
    const request = context.getRequest<{ method?: string; originalUrl?: string; url?: string }>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let body: unknown = null;
    let message = 'Internal server error';
    let retryAfterSeconds: number | null = null;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const httpResponse = exception.getResponse();

      if (typeof httpResponse === 'string') {
        message = httpResponse;
      } else if (httpResponse && typeof httpResponse === 'object') {
        const parsed = httpResponse as {
          message?: unknown;
          body?: unknown;
          retryAfterSeconds?: unknown;
        };
        body = 'body' in parsed ? parsed.body : null;
        if (typeof parsed.retryAfterSeconds === 'number') {
          retryAfterSeconds = parsed.retryAfterSeconds;
        }

        if (Array.isArray(parsed.message)) {
          message = parsed.message.join(', ');
        } else if (typeof parsed.message === 'string') {
          message = parsed.message;
        } else {
          message = exception.message;
        }
      } else {
        message = exception.message;
      }
    } else if (exception instanceof Error) {
      message = exception.message || message;
    }

    if (status === HttpStatus.BAD_GATEWAY) {
      status = HttpStatus.SERVICE_UNAVAILABLE;
      retryAfterSeconds = retryAfterSeconds ?? 2;
      if (!message || message === 'Bad Gateway') {
        message = 'Upstream service is temporarily unavailable. Please retry shortly.';
      }
    }

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger?.error(
        message,
        exception instanceof Error ? exception.stack : undefined,
        'GlobalExceptionFilter',
        {
          method: request?.method,
          path: request?.originalUrl ?? request?.url,
          statusCode: status,
        },
      );
    }

    if (retryAfterSeconds && status === HttpStatus.SERVICE_UNAVAILABLE) {
      response.setHeader('Retry-After', String(retryAfterSeconds));
    }

    response.status(status).json({
      AppName: APP_NAME,
      Version: APP_VERSION,
      status,
      error: true,
      body,
      message,
    });
  }
}
