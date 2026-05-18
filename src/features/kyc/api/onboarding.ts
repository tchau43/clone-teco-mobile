import type { OnboardingStatus } from '../types/onboarding';

export async function fetchOnboardingStatus(): Promise<OnboardingStatus> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    identityVerified: true,
    questionnaireCompleted: false,
    fundsDeposited: false,
    firstInvestmentMade: false,
  };
}

export async function updateOnboardingStatus(
  status: Partial<OnboardingStatus>
): Promise<OnboardingStatus> {
  await new Promise(resolve => setTimeout(resolve, 300));

  const current = await fetchOnboardingStatus();
  return { ...current, ...status };
}
