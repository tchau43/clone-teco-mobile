import { faker } from '@faker-js/faker';

import type { LoginResponse, RefreshResponseDto } from '@/features/auth/types';

import { userFactory } from './user.factory';

export const authFactory = {
  generateTokens() {
    return {
      token: `mock-access-${faker.string.alphanumeric(32)}`,
      refreshToken: `mock-refresh-${faker.string.alphanumeric(32)}`,
    };
  },

  generateLoginResponse(email?: string): LoginResponse {
    const tokens = this.generateTokens();
    const user = userFactory.generateOne({
      email: email ?? faker.internet.email(),
      kycStatus: 'approved',
    });

    return {
      ...tokens,
      user,
    };
  },

  generateRefreshResponse(): RefreshResponseDto {
    return this.generateTokens();
  },
};
