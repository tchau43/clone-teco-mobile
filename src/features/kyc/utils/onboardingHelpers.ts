import { msg } from '@lingui/core/macro';

import type { KYCStep, KYCStepStatus } from '../types';
import {
  OnboardingStep,
  OnboardingStepStatus,
  type OnboardingStatus,
  type OnboardingStepData,
} from '../types/onboarding';

export function computeOnboardingStatus(
  stepStatuses: Record<KYCStep, KYCStepStatus>
): Pick<OnboardingStatus, 'identityVerified' | 'questionnaireCompleted'> {
  const identityVerified =
    stepStatuses[1].isCompleted &&
    stepStatuses[2].isCompleted &&
    stepStatuses[3].isCompleted;

  const questionnaireCompleted =
    stepStatuses[4].isCompleted &&
    stepStatuses[5].isCompleted &&
    stepStatuses[6].isCompleted &&
    stepStatuses[7].isCompleted;

  return {
    identityVerified,
    questionnaireCompleted,
  };
}

export function getStepStatus(
  status: OnboardingStatus,
  step: OnboardingStep
): OnboardingStepStatus {
  switch (step) {
    case OnboardingStep.VERIFY_IDENTITY:
      return status.identityVerified
        ? OnboardingStepStatus.COMPLETED
        : OnboardingStepStatus.IN_PROGRESS;

    case OnboardingStep.TAKE_QUESTIONNAIRE:
      if (!status.identityVerified) {
        return OnboardingStepStatus.LOCKED;
      }
      return status.questionnaireCompleted
        ? OnboardingStepStatus.COMPLETED
        : OnboardingStepStatus.IN_PROGRESS;

    case OnboardingStep.DEPOSIT_FUNDS:
      if (!status.questionnaireCompleted) {
        return OnboardingStepStatus.LOCKED;
      }
      return status.fundsDeposited
        ? OnboardingStepStatus.COMPLETED
        : OnboardingStepStatus.IN_PROGRESS;

    case OnboardingStep.FIRST_INVESTMENT:
      if (!status.fundsDeposited) {
        return OnboardingStepStatus.LOCKED;
      }
      return status.firstInvestmentMade
        ? OnboardingStepStatus.COMPLETED
        : OnboardingStepStatus.LOCKED;
  }
}

export function getBlockingStep(
  step: OnboardingStep,
  status: OnboardingStatus
): OnboardingStep | null {
  switch (step) {
    case OnboardingStep.VERIFY_IDENTITY:
      return null;

    case OnboardingStep.TAKE_QUESTIONNAIRE:
      return status.identityVerified ? null : OnboardingStep.VERIFY_IDENTITY;

    case OnboardingStep.DEPOSIT_FUNDS:
      if (!status.identityVerified) {
        return OnboardingStep.VERIFY_IDENTITY;
      }
      if (!status.questionnaireCompleted) {
        return OnboardingStep.TAKE_QUESTIONNAIRE;
      }
      return null;

    case OnboardingStep.FIRST_INVESTMENT:
      if (!status.identityVerified) {
        return OnboardingStep.VERIFY_IDENTITY;
      }
      if (!status.questionnaireCompleted) {
        return OnboardingStep.TAKE_QUESTIONNAIRE;
      }
      if (!status.fundsDeposited) {
        return OnboardingStep.DEPOSIT_FUNDS;
      }
      return null;
  }
}

export function getBadgeText(
  status: OnboardingStepStatus,
  isCompleted: boolean
): any {
  if (isCompleted || status === OnboardingStepStatus.COMPLETED) {
    return msg`Completed`;
  }
  if (status === OnboardingStepStatus.IN_PROGRESS) {
    return msg`In progress`;
  }
  return msg`Locked`;
}

export function getCurrentOnboardingStep(
  status: OnboardingStatus
): OnboardingStep | null {
  if (!status.identityVerified) {
    return OnboardingStep.VERIFY_IDENTITY;
  }
  if (!status.questionnaireCompleted) {
    return OnboardingStep.TAKE_QUESTIONNAIRE;
  }
  if (!status.fundsDeposited) {
    return OnboardingStep.DEPOSIT_FUNDS;
  }
  if (!status.firstInvestmentMade) {
    return OnboardingStep.FIRST_INVESTMENT;
  }
  return null;
}

export function isOnboardingComplete(status: OnboardingStatus): boolean {
  return (
    status.identityVerified &&
    status.questionnaireCompleted &&
    status.fundsDeposited &&
    status.firstInvestmentMade
  );
}

export function buildOnboardingSteps(
  status: OnboardingStatus
): OnboardingStepData[] {
  const steps: OnboardingStepData[] = [
    {
      step: OnboardingStep.VERIFY_IDENTITY,
      status: getStepStatus(status, OnboardingStep.VERIFY_IDENTITY),
      title: msg`Verify your identity`,
      badgeText: getBadgeText(
        getStepStatus(status, OnboardingStep.VERIFY_IDENTITY),
        status.identityVerified
      ),
      route: '/(auth)/(kyc)/customer-profile',
      blockingStep:
        getBlockingStep(OnboardingStep.VERIFY_IDENTITY, status) || undefined,
    },
    {
      step: OnboardingStep.TAKE_QUESTIONNAIRE,
      status: getStepStatus(status, OnboardingStep.TAKE_QUESTIONNAIRE),
      title: msg`Take questionnaire`,
      badgeText: getBadgeText(
        getStepStatus(status, OnboardingStep.TAKE_QUESTIONNAIRE),
        status.questionnaireCompleted
      ),
      route: '/(auth)/(kyc)/customer-profile',
      blockingStep:
        getBlockingStep(OnboardingStep.TAKE_QUESTIONNAIRE, status) || undefined,
    },
    {
      step: OnboardingStep.DEPOSIT_FUNDS,
      status: getStepStatus(status, OnboardingStep.DEPOSIT_FUNDS),
      title: msg`Deposit funds`,
      badgeText: getBadgeText(
        getStepStatus(status, OnboardingStep.DEPOSIT_FUNDS),
        status.fundsDeposited
      ),
      route: undefined,
      blockingStep:
        getBlockingStep(OnboardingStep.DEPOSIT_FUNDS, status) || undefined,
    },
    {
      step: OnboardingStep.FIRST_INVESTMENT,
      status: getStepStatus(status, OnboardingStep.FIRST_INVESTMENT),
      title: msg`Make your first investment`,
      badgeText: getBadgeText(
        getStepStatus(status, OnboardingStep.FIRST_INVESTMENT),
        status.firstInvestmentMade
      ),
      route: undefined,
      blockingStep:
        getBlockingStep(OnboardingStep.FIRST_INVESTMENT, status) || undefined,
    },
  ];

  return steps;
}
