import type MockAdapter from 'axios-mock-adapter';

import type {
  LoginInput,
  LoginResponse,
  RegisterInput,
} from '@/features/auth/types';
import { ApiErrorCode } from '@/types/api';

import { mockState } from '../data/state';
import { authFactory } from '../factories/auth.factory';
import {
  successResponse,
  errorResponse,
  CommonErrors,
} from '../utils/response-helpers';


export function registerAuthHandlers(mock: MockAdapter): void {
  mock.onPost(/\/v1\/email\/login/).reply(config => {
    try {
      const body: LoginInput = JSON.parse(config.data);

      if (!body.email)
        return errorResponse(ApiErrorCode.EMAIL_REQUIRED, 'Email is required');
      if (!body.password)
        return errorResponse(
          ApiErrorCode.PASSWORD_REQUIRED,
          'Password is required'
        );

      if (body.email === 'invalid@test.com')
        return CommonErrors.incorrectPassword();
      if (body.email === 'notfound@test.com')
        return CommonErrors.emailNotFound();

      const loginData = authFactory.generateLoginResponse(body.email);
      mockState.auth.currentUser = loginData.user;
      mockState.auth.accessToken = loginData.token;
      mockState.auth.refreshToken = loginData.refreshToken;

      return [200, successResponse<LoginResponse>(loginData)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Login error:', error);
      return CommonErrors.serverError();
    }
  });

  mock.onPost(/\/v1\/email\/register/).reply(config => {
    try {
      const body: RegisterInput = JSON.parse(config.data);

      if (!body.email)
        return errorResponse(
          ApiErrorCode.REG_EMAIL_REQUIRED,
          'Email is required'
        );
      if (!body.password)
        return errorResponse(
          ApiErrorCode.REG_PASSWORD_REQUIRED,
          'Password is required'
        );
      if (body.password.length < 6)
        return errorResponse(
          ApiErrorCode.PASSWORD_TOO_SHORT,
          'Password must be at least 6 characters'
        );
      if (body.email === 'existing@test.com')
        return CommonErrors.emailAlreadyExists();

      const loginData = authFactory.generateLoginResponse(body.email);
      if (body.firstName) loginData.user.firstName = body.firstName;
      if (body.lastName) loginData.user.lastName = body.lastName;

      mockState.auth.currentUser = loginData.user;
      mockState.auth.accessToken = loginData.token;
      mockState.auth.refreshToken = loginData.refreshToken;

      return [201, successResponse<LoginResponse>(loginData, 201)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Register error:', error);
      return CommonErrors.serverError();
    }
  });

  mock.onPost(/\/auth\/refresh/).reply(() => {
    if (!mockState.auth.refreshToken) return CommonErrors.incorrectPassword();

    const refreshData = authFactory.generateRefreshResponse();
    mockState.auth.accessToken = refreshData.token;
    mockState.auth.refreshToken = refreshData.refreshToken;

    return [
      200,
      successResponse({
        accessToken: refreshData.token,
        refreshToken: refreshData.refreshToken,
      }),
    ];
  });

  mock.onPost(/\/v1\/logout/).reply(() => {
    mockState.auth.currentUser = null;
    mockState.auth.accessToken = null;
    mockState.auth.refreshToken = null;

    return [200, successResponse({ message: 'Logged out successfully' })];
  });

  mock.onGet(/\/api\/v1\/auth\/me/).reply(() => {
    if (!mockState.auth.accessToken) {
      return CommonErrors.unauthorized();
    }

    if (!mockState.auth.currentUser) {
      return CommonErrors.unauthorized();
    }

    return [200, successResponse(mockState.auth.currentUser)];
  });

  if (__DEV__) {
    console.log('[Mock] Auth handlers registered (5 endpoints)');
  }
}
