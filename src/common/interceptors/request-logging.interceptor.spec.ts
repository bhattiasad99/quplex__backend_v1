import { ExecutionContext } from '@nestjs/common';
import { lastValueFrom, of, throwError } from 'rxjs';
import { AppLoggerService } from '../logging/app-logger.service';
import { RequestLoggingInterceptor } from './request-logging.interceptor';

function createContext(statusCode = 200): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({
        method: 'GET',
        originalUrl: '/api/v1/health',
        headers: {
          authorization: 'Bearer secret',
          cookie: 'session=secret',
          'user-agent': 'QuplexTest/1.0',
          'x-request-id': 'request-1',
        },
        ip: '127.0.0.1',
        body: {
          password: 'secret',
        },
      }),
      getResponse: () => ({
        statusCode,
      }),
    }),
  } as unknown as ExecutionContext;
}

describe('RequestLoggingInterceptor', () => {
  it('logs safe request metadata for successful requests', async () => {
    const logMock = jest.fn();
    const logger = {
      log: logMock,
    } as unknown as AppLoggerService;
    const interceptor = new RequestLoggingInterceptor(logger);

    await lastValueFrom(
      interceptor.intercept(createContext(), {
        handle: () => of('ok'),
      }),
    );

    expect(logMock).toHaveBeenCalledWith(
      'HTTP request completed',
      'RequestLoggingInterceptor',
      expect.objectContaining({
        method: 'GET',
        path: '/api/v1/health',
        statusCode: 200,
        requestId: 'request-1',
        ip: '127.0.0.1',
        userAgent: 'QuplexTest/1.0',
        durationMs: expect.any(Number),
      }),
    );
    const metadata = logMock.mock.calls[0][2];
    expect(JSON.stringify(metadata)).not.toContain('secret');
    expect(JSON.stringify(metadata)).not.toContain('authorization');
    expect(JSON.stringify(metadata)).not.toContain('cookie');
    expect(JSON.stringify(metadata)).not.toContain('password');
  });

  it('logs failed requests before the error continues', async () => {
    const logMock = jest.fn();
    const logger = {
      log: logMock,
    } as unknown as AppLoggerService;
    const interceptor = new RequestLoggingInterceptor(logger);

    await expect(
      lastValueFrom(
        interceptor.intercept(createContext(500), {
          handle: () => throwError(() => new Error('failed')),
        }),
      ),
    ).rejects.toThrow('failed');

    expect(logMock).toHaveBeenCalledWith(
      'HTTP request completed',
      'RequestLoggingInterceptor',
      expect.objectContaining({
        method: 'GET',
        path: '/api/v1/health',
        statusCode: 500,
        durationMs: expect.any(Number),
      }),
    );
  });
});
