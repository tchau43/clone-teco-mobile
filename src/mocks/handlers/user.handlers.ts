import type MockAdapter from 'axios-mock-adapter';

import type { UpdateUserDto } from '@/features/auth/types';
import { User } from '@/features/user/types';
import { ApiErrorCode } from '@/types/api';

import { mockState } from '../data/state';
import {
  successResponse,
  errorResponse,
  CommonErrors,
} from '../utils/response-helpers';


export function registerUserHandlers(mock: MockAdapter): void {
  mock.onGet(/\/v1\/me/).reply(() => {
    if (!mockState.auth.currentUser) return CommonErrors.unauthorized();

    return [200, successResponse<User>(mockState.auth.currentUser)];
  });

  mock.onPatch(/\/v1\/me/).reply(config => {
    if (!mockState.auth.currentUser) return CommonErrors.unauthorized();

    try {
      const updates: UpdateUserDto = JSON.parse(config.data);

      if (updates.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(updates.email)) {
          return errorResponse(
            ApiErrorCode.INVALID_EMAIL_FORMAT,
            'Invalid email format'
          );
        }
      }

      const updatedUser: User = {
        ...mockState.auth.currentUser,
        firstName: updates.firstName ?? mockState.auth.currentUser.firstName,
        lastName: updates.lastName ?? mockState.auth.currentUser.lastName,
        email: updates.email ?? mockState.auth.currentUser.email,
        updatedAt: new Date(),
      };

      mockState.auth.currentUser = updatedUser;

      return [200, successResponse<User>(updatedUser)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Update user error:', error);
      return CommonErrors.serverError();
    }
  });

  if (__DEV__) {
    console.log('[Mock] User handlers registered (2 endpoints)');
  }
}
