import { faker } from '@faker-js/faker';

import { User, Role, KycStatus } from '@/features/user/types';

import { BaseFactory } from './base.factory';

class UserFactory extends BaseFactory<User> {
  generateOne(overrides?: Partial<User>): User {
    const firstName = overrides?.firstName ?? faker.person.firstName();
    const lastName = overrides?.lastName ?? faker.person.lastName();

    return {
      id: overrides?.id ?? this.generateId(),
      email: overrides?.email ?? faker.internet.email({ firstName, lastName }),
      provider: overrides?.provider ?? 'email',
      socialId: overrides?.socialId ?? null,
      firstName,
      lastName,
      role: overrides?.role ?? this.generateRole(),
      kycStatus: overrides?.kycStatus ?? this.generateKycStatus(),
      createdAt:
        overrides?.createdAt ??
        new Date(this.generateTimestamp({ days: -365 })),
      updatedAt:
        overrides?.updatedAt ?? new Date(this.generateTimestamp({ days: -30 })),
      deletedAt: overrides?.deletedAt,
    };
  }

  generateRole(): Role {
    return {
      id: this.generateId(),
      name: 'user',
    };
  }

  generateKycStatus(): KycStatus {
    return faker.helpers.arrayElement<KycStatus>([
      'incomplete',
      'pending',
      'approved',
      'rejected',
    ]);
  }
}

export const userFactory = new UserFactory();
