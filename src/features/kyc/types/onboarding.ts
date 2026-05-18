export enum OnboardingStep {
  VERIFY_IDENTITY = 'verify_identity',
  TAKE_QUESTIONNAIRE = 'take_questionnaire',
  DEPOSIT_FUNDS = 'deposit_funds',
  FIRST_INVESTMENT = 'first_investment',
}

export enum OnboardingStepStatus {
  COMPLETED = 'completed',
  IN_PROGRESS = 'in_progress',
  LOCKED = 'locked',
}

export type OnboardingStatus = {
  identityVerified: boolean;
  questionnaireCompleted: boolean;
  fundsDeposited: boolean;
  firstInvestmentMade: boolean;
};

export type OnboardingStepData = {
  step: OnboardingStep;
  status: OnboardingStepStatus;
  title: any;
  badgeText: any;
  route?: string;
  blockingStep?: OnboardingStep;
};

export type OnboardingState = {
  status: OnboardingStatus;
  steps: OnboardingStepData[];
  currentStep: OnboardingStep | null;
  isComplete: boolean;
};
