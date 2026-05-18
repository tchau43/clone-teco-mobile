import { faker } from '@faker-js/faker';

import type { CustomerProfile } from '@/features/kyc/types/customerProfile';
import type { InvestmentProfile } from '@/features/kyc/types/investmentProfile';
import {
  OnboardingStep,
  OnboardingStepStatus,
  type OnboardingStatus,
  type OnboardingStepData,
} from '@/features/kyc/types/onboarding';

const STEP_ORDER: OnboardingStep[] = [
  OnboardingStep.VERIFY_IDENTITY,
  OnboardingStep.TAKE_QUESTIONNAIRE,
  OnboardingStep.DEPOSIT_FUNDS,
  OnboardingStep.FIRST_INVESTMENT,
];

const STEP_FLAGS: Record<OnboardingStep, keyof OnboardingStatus> = {
  [OnboardingStep.VERIFY_IDENTITY]: 'identityVerified',
  [OnboardingStep.TAKE_QUESTIONNAIRE]: 'questionnaireCompleted',
  [OnboardingStep.DEPOSIT_FUNDS]: 'fundsDeposited',
  [OnboardingStep.FIRST_INVESTMENT]: 'firstInvestmentMade',
};

const STEP_TITLES: Record<OnboardingStep, string> = {
  [OnboardingStep.VERIFY_IDENTITY]: 'Verify Your Identity',
  [OnboardingStep.TAKE_QUESTIONNAIRE]: 'Complete Questionnaire',
  [OnboardingStep.DEPOSIT_FUNDS]: 'Deposit Funds',
  [OnboardingStep.FIRST_INVESTMENT]: 'Make Your First Investment',
};

const STEP_REQUIRED: Record<OnboardingStep, boolean> = {
  [OnboardingStep.VERIFY_IDENTITY]: true,
  [OnboardingStep.TAKE_QUESTIONNAIRE]: true,
  [OnboardingStep.DEPOSIT_FUNDS]: false,
  [OnboardingStep.FIRST_INVESTMENT]: false,
};

export const kycFactory = {
  generateOnboardingStatus(
    stage:
      | 'new'
      | 'verified'
      | 'questionnaire'
      | 'deposited'
      | 'complete' = 'new'
  ): OnboardingStatus {
    const stages: Record<string, OnboardingStatus> = {
      new: {
        identityVerified: false,
        questionnaireCompleted: false,
        fundsDeposited: false,
        firstInvestmentMade: false,
      },
      verified: {
        identityVerified: true,
        questionnaireCompleted: false,
        fundsDeposited: false,
        firstInvestmentMade: false,
      },
      questionnaire: {
        identityVerified: true,
        questionnaireCompleted: true,
        fundsDeposited: false,
        firstInvestmentMade: false,
      },
      deposited: {
        identityVerified: true,
        questionnaireCompleted: true,
        fundsDeposited: true,
        firstInvestmentMade: false,
      },
      complete: {
        identityVerified: true,
        questionnaireCompleted: true,
        fundsDeposited: true,
        firstInvestmentMade: true,
      },
    };
    const result = stages[stage];
    if (!result) {
      throw new Error(`Invalid onboarding stage: ${stage}`);
    }
    return result;
  },

  getStepStatus(
    status: OnboardingStatus,
    step: OnboardingStep
  ): OnboardingStepStatus {
    if (status[STEP_FLAGS[step]]) return OnboardingStepStatus.COMPLETED;

    const idx = STEP_ORDER.indexOf(step);
    if (idx === 0) return OnboardingStepStatus.IN_PROGRESS;
    const prevFlag = STEP_FLAGS[STEP_ORDER[idx - 1]];
    return status[prevFlag]
      ? OnboardingStepStatus.IN_PROGRESS
      : OnboardingStepStatus.LOCKED;
  },

  buildSteps(status: OnboardingStatus): OnboardingStepData[] {
    return STEP_ORDER.map((step, idx) => ({
      step,
      status: kycFactory.getStepStatus(status, step),
      title: STEP_TITLES[step],
      badgeText: status[STEP_FLAGS[step]]
        ? 'Complete'
        : STEP_REQUIRED[step]
          ? 'Required'
          : 'Optional',
      blockingStep:
        idx > 0 && !status[STEP_FLAGS[STEP_ORDER[idx - 1]]]
          ? STEP_ORDER[idx - 1]
          : undefined,
    }));
  },

  generateCustomerProfile(): CustomerProfile {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      middleName: faker.person.middleName(),
      birthday: faker.date
        .birthdate({ min: 18, max: 65, mode: 'age' })
        .toISOString()
        .split('T')[0],
      email: faker.internet.email(),
      phone: faker.phone.number(),
      address: {
        street: faker.location.streetAddress(),
        unit: faker.location.secondaryAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        postalCode: faker.location.zipCode(),
        country: 'United States',
      },
      citizenship: 'US',
      isUSPerson: true,
      taxId: faker.string.numeric(9),
    };
  },

  generateInvestmentProfile(): InvestmentProfile {
    return {
      investmentValue: faker.helpers.arrayElement([
        '$0-$10,000',
        '$10,001-$50,000',
        '$50,001-$100,000',
        '$100,001+',
      ]),
      moneySource: faker.helpers.arrayElement([
        'Salary',
        'Savings',
        'Investments',
        'Inheritance',
        'Business Income',
      ]),
      employmentStatus: faker.helpers.arrayElement([
        'Employed',
        'Self-Employed',
        'Unemployed',
        'Retired',
        'Student',
      ]),
      employer: faker.company.name(),
      occupation: faker.person.jobTitle(),
      isPEP: false,
    };
  },
};
