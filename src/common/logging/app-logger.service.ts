import { Injectable, Logger } from '@nestjs/common';
import type { AppLogEvent, AppLogMetadata } from './app-log-event';

@Injectable()
export class AppLoggerService {
  private readonly logger = new Logger('Quplex');

  log(message: string, context?: string, metadata?: AppLogMetadata): void {
    this.write({ level: 'log', message, context, metadata });
  }

  warn(message: string, context?: string, metadata?: AppLogMetadata): void {
    this.write({ level: 'warn', message, context, metadata });
  }

  error(
    message: string,
    trace?: string,
    context?: string,
    metadata?: AppLogMetadata,
  ): void {
    this.write({ level: 'error', message, trace, context, metadata });
  }

  debug(message: string, context?: string, metadata?: AppLogMetadata): void {
    this.write({ level: 'debug', message, context, metadata });
  }

  write(event: AppLogEvent): void {
    const payload = this.serializeMetadata(event.metadata);
    const message = payload ? `${event.message} ${payload}` : event.message;

    if (event.level === 'error') {
      this.logger.error(message, event.trace, event.context);
      return;
    }

    if (event.level === 'warn') {
      this.logger.warn(message, event.context);
      return;
    }

    if (event.level === 'debug') {
      this.logger.debug(message, event.context);
      return;
    }

    this.logger.log(message, event.context);
  }

  private serializeMetadata(metadata?: AppLogMetadata): string {
    if (!metadata || Object.keys(metadata).length === 0) {
      return '';
    }

    return JSON.stringify(metadata);
  }
}
