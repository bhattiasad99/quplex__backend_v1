export const ENV_FILE_PATHS = [
  '.env.local',
  `.env.${process.env.NODE_ENV ?? 'development'}`,
  '.env',
];

export const REQUIRED_ENV_KEYS = ['DB_URL'] as const;
