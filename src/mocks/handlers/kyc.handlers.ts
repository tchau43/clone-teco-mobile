import type MockAdapter from 'axios-mock-adapter';

import {
  OnboardingStepStatus,
  type OnboardingStatus,
} from '@/features/kyc/types/onboarding';

import { mockState } from '../data/state';
import { kycFactory } from '../factories/kyc.factory';
import { successResponse, CommonErrors } from '../utils/response-helpers';


export function registerKYCHandlers(mock: MockAdapter): void {
  mock.onGet(/\/api\/kyc\/onboarding\/status/).reply(() => {
    const status = mockState.kyc.onboardingStatus;
    const steps = kycFactory.buildSteps(status);
    const isComplete =
      status.identityVerified &&
      status.questionnaireCompleted &&
      status.fundsDeposited &&
      status.firstInvestmentMade;

    return [
      200,
      successResponse({
        status,
        steps,
        isComplete,
        currentStep:
          steps.find(s => s.status === OnboardingStepStatus.IN_PROGRESS)
            ?.step ?? null,
      }),
    ];
  });

  mock.onPatch(/\/api\/kyc\/onboarding\/status/).reply(config => {
    try {
      const updates: Partial<OnboardingStatus> = JSON.parse(config.data);

      mockState.kyc.onboardingStatus = {
        ...mockState.kyc.onboardingStatus,
        ...updates,
      };

      return [200, successResponse(mockState.kyc.onboardingStatus)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Update onboarding status error:', error);
      return CommonErrors.validation('Invalid request body');
    }
  });

  mock.onPost(/\/api\/kyc\/customer-profile/).reply(config => {
    try {
      const profile = JSON.parse(config.data);

      mockState.kyc.onboardingStatus.identityVerified = true;

      return [
        200,
        successResponse({
          ...profile,
          verified: true,
          submittedAt: new Date().toISOString(),
        }),
      ];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Submit customer profile error:', error);
      return CommonErrors.validation('Invalid profile data');
    }
  });

  mock.onPost(/\/api\/kyc\/investment-profile/).reply(config => {
    try {
      const profile = JSON.parse(config.data);

      mockState.kyc.onboardingStatus.questionnaireCompleted = true;

      return [
        200,
        successResponse({
          ...profile,
          completed: true,
          submittedAt: new Date().toISOString(),
        }),
      ];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Submit investment profile error:', error);
      return CommonErrors.validation('Invalid profile data');
    }
  });

  if (__DEV__) {
    console.log('[Mock] KYC handlers registered (4 endpoints)');
  }
}
