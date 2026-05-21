import { Global, Module } from '@nestjs/common';
import { GlobalExceptionFilter } from './filters/global-exception.filter';
import { LoggingModule } from './logging/logging.module';
import { RequestLoggingInterceptor } from './interceptors/request-logging.interceptor';
import { ResponseInterceptor } from './interceptors/response.interceptor';

@Global()
@Module({
  imports: [LoggingModule],
  providers: [
    GlobalExceptionFilter,
    RequestLoggingInterceptor,
    ResponseInterceptor,
  ],
  exports: [
    LoggingModule,
    GlobalExceptionFilter,
    RequestLoggingInterceptor,
    ResponseInterceptor,
  ],
})
export class CommonModule {}
