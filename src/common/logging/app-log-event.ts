export type AppLogLevel = 'log' | 'warn' | 'error' | 'debug';

export type AppLogMetadata = Record<string, unknown>;

export type AppLogEvent = {
  level: AppLogLevel;
  message: string;
  context?: string;
  metadata?: AppLogMetadata;
  trace?: string;
};
