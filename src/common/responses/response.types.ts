export type SuccessPayload = {
  body?: unknown;
  message?: string;
};

export type ApiResponse = {
  AppName: string;
  Version: string;
  status: number;
  error: boolean;
  body: unknown;
  message: string;
};
