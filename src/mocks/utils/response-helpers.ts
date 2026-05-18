import type { AxiosRequestConfig } from 'axios';

import { ApiErrorCode } from '@/types/api';

export type MockApiResponse<T = unknown> = {
  meta: { code: string; type: string; message: string };
  data: T;
};

export function successResponse<T>(
  data: T,
  statusCode = 200
): MockApiResponse<T> {
  return {
    meta: { code: String(statusCode), type: 'SUCCESS', message: 'Success' },
    data,
  };
}

const MOCK_HTTP_STATUS: Record<string, number> = {
  [ApiErrorCode.EMAIL_REQUIRED]: 400,
  [ApiErrorCode.EMAIL_NOT_FOUND]: 404,
  [ApiErrorCode.INCORRECT_PASSWORD]: 401,
  [ApiErrorCode.WRONG_AUTH_PROVIDER]: 422,
  [ApiErrorCode.ACCOUNT_NOT_VERIFIED]: 403,
  [ApiErrorCode.ACCOUNT_DISABLED]: 403,
  [ApiErrorCode.TOO_MANY_ATTEMPTS]: 429,
  [ApiErrorCode.PASSWORD_REQUIRED]: 400,
  [ApiErrorCode.REG_EMAIL_REQUIRED]: 400,
  [ApiErrorCode.REG_PASSWORD_REQUIRED]: 400,
  [ApiErrorCode.PASSWORD_TOO_SHORT]: 400,
  [ApiErrorCode.INVALID_EMAIL_FORMAT]: 400,
  [ApiErrorCode.EMAIL_ALREADY_EXISTS]: 409,
  [ApiErrorCode.PASSWORD_TOO_WEAK]: 400,
  [ApiErrorCode.TOO_MANY_REGISTRATIONS]: 429,
  [ApiErrorCode.PHONE_REQUIRED]: 400,
  [ApiErrorCode.INVALID_PHONE_FORMAT]: 400,
  [ApiErrorCode.PHONE_ALREADY_EXISTS]: 409,
  [ApiErrorCode.MAX_ATTEMPTS_EXCEEDED]: 429,
  [ApiErrorCode.OTP_EXPIRED]: 410,
  [ApiErrorCode.OTP_INVALID]: 400,
  [ApiErrorCode.USER_ALREADY_EXISTS]: 409,
  [ApiErrorCode.USER_NOT_FOUND]: 404,
};

const ERROR_TYPE_NAME: Record<string, string> = Object.fromEntries(
  Object.entries(ApiErrorCode).map(([key, val]) => [val, key])
);

export function errorResponse(
  code: ApiErrorCode,
  message: string
): [number, MockApiResponse<null>] {
  return [
    MOCK_HTTP_STATUS[code] ?? 500,
    {
      meta: { code, type: ERROR_TYPE_NAME[code] ?? code, message },
      data: null,
    },
  ];
}

function genericError(
  httpStatus: number,
  code: string,
  message: string
): [number, MockApiResponse<null>] {
  return [httpStatus, { meta: { code, type: code, message }, data: null }];
}

export const CommonErrors = {
  unauthorized: () =>
    genericError(401, 'UNAUTHORIZED', 'Authentication required'),
  forbidden: () => genericError(403, 'FORBIDDEN', 'Access denied'),
  notFound: (resource: string) =>
    genericError(404, 'NOT_FOUND', `${resource} not found`),
  validation: (message: string) =>
    genericError(400, 'VALIDATION_ERROR', message),
  serverError: () => genericError(500, 'SERVER_ERROR', 'Internal server error'),

  incorrectPassword: () =>
    errorResponse(
      ApiErrorCode.INCORRECT_PASSWORD,
      'Incorrect email or password'
    ),
  emailNotFound: () =>
    errorResponse(ApiErrorCode.EMAIL_NOT_FOUND, 'Email not found'),
  emailAlreadyExists: () =>
    errorResponse(
      ApiErrorCode.EMAIL_ALREADY_EXISTS,
      'An account with this email already exists'
    ),
  accountNotVerified: () =>
    errorResponse(
      ApiErrorCode.ACCOUNT_NOT_VERIFIED,
      'Account has not been verified'
    ),
  accountDisabled: () =>
    errorResponse(ApiErrorCode.ACCOUNT_DISABLED, 'Account has been disabled'),
  tooManyAttempts: () =>
    errorResponse(
      ApiErrorCode.TOO_MANY_ATTEMPTS,
      'Too many attempts. Please try again later'
    ),
  phoneAlreadyExists: () =>
    errorResponse(
      ApiErrorCode.PHONE_ALREADY_EXISTS,
      'Phone number already exists'
    ),
  otpInvalid: () => errorResponse(ApiErrorCode.OTP_INVALID, 'Invalid OTP code'),
  otpExpired: () => errorResponse(ApiErrorCode.OTP_EXPIRED, 'OTP has expired'),
  userNotFound: () =>
    errorResponse(ApiErrorCode.USER_NOT_FOUND, 'User not found'),
} as const;

export function extractPagination(
  config: AxiosRequestConfig,
  defaults = { page: 1, limit: 10 }
): { page: number; limit: number } {
  const params = config.params || {};
  return {
    page: Number(params.page) || defaults.page,
    limit: Number(params.limit) || defaults.limit,
  };
}
