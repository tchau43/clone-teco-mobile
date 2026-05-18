import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

export type ApiMeta = {
  code: string;
  type: string;
  message: string;
  service_id?: string;
  extra_meta?: Record<string, unknown>;
};

export type ApiEnvelope<T> = {
  meta: ApiMeta;
  data: T | null;
};

export type APIGenericResponse<T> = {
  response?: ApiEnvelope<T>;
  error?: AxiosError;
};

export type RefreshTokenResponse = {
  token: string;
  refreshToken: string;
  tokenExpires: number;
  user: {
    id: string;
    email: string;
    phone: string | null;
    status: string;
    isVerified: boolean;
    isActive: boolean;
    roles: string[];
  };
};

export type ApiFnReturnType<FnType extends (...args: any) => Promise<any>> =
  Awaited<ReturnType<FnType>>;

export type QueryConfig<T extends (...args: any[]) => any> = Omit<
  ReturnType<T>,
  'queryKey' | 'queryFn'
>;

export type MutationConfig<
  MutationFnType extends (...args: any) => Promise<any>,
> = UseMutationOptions<
  ApiFnReturnType<MutationFnType>,
  Error,
  Parameters<MutationFnType>[0]
>;

export type PaginationMeta = {
  itemCount: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  nextCursor?: string;
  previousCursor?: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  meta: PaginationMeta;
};

export enum ApiErrorCode {
  EMAIL_REQUIRED = '1001',
  EMAIL_NOT_FOUND = '1002',
  INCORRECT_PASSWORD = '1003',
  WRONG_AUTH_PROVIDER = '1004',
  ACCOUNT_NOT_VERIFIED = '1005',
  ACCOUNT_DISABLED = '1006',
  TOO_MANY_ATTEMPTS = '1007',
  PASSWORD_REQUIRED = '1008',

  REG_EMAIL_REQUIRED = '1120',
  REG_PASSWORD_REQUIRED = '1121',
  PASSWORD_TOO_SHORT = '1122',
  INVALID_EMAIL_FORMAT = '1123',
  EMAIL_ALREADY_EXISTS = '1124',
  PASSWORD_TOO_WEAK = '1125',
  TOO_MANY_REGISTRATIONS = '1126',

  PHONE_REQUIRED = '1130',
  INVALID_PHONE_FORMAT = '1131',
  PHONE_ALREADY_EXISTS = '1132',
  MAX_ATTEMPTS_EXCEEDED = '2001',
  OTP_EXPIRED = '2002',
  OTP_INVALID = '2003',

  USER_ALREADY_EXISTS = '3001',
  USER_NOT_FOUND = '3002',

  TOKEN_EXPIRED = '1401',
  REFRESH_TOKEN_EXPIRED = '1406',
}

export const ApiErrorType = Object.fromEntries(
  Object.keys(ApiErrorCode).map(key => [key, key])
) as Record<keyof typeof ApiErrorCode, string>;
