import { msg } from '@lingui/core/macro';

export type IntroScreen = {
  imageSource: NodeRequire;
  title: any;
  description: any;
  stepIndicatorType: 'initial' | 'completed' | 'partial';
  completedSteps?: number;
  primaryButtonText: any;
  secondaryButtonText?: any;
  nextRoute: string;
};

export const CUSTOMER_INTRO: IntroScreen = {
  imageSource: require('@/assets/images/auth/id-card.png'),
  title: msg`Tell us about yourself`,
  description: msg`We are required by law to collect certain information about you. The information helps us set up your tax status and verify your identity when you login in to teko.`,
  stepIndicatorType: 'initial',
  primaryButtonText: msg`Continue`,
  secondaryButtonText: msg`Close`,
  nextRoute: '/(auth)/(kyc)/customer-profile',
};

export const INVESTMENT_PROFILE_INTRO: IntroScreen = {
  imageSource: require('@/assets/images/auth/invest-profile.png'),
  title: msg`Answer a few questions about investing`,
  description: msg`We need to ask a few questions about you and your investing experience for regulatory purposes.`,
  stepIndicatorType: 'completed',
  primaryButtonText: msg`Continue`,
  secondaryButtonText: msg`Close`,
  nextRoute: '/(auth)/(kyc)/investment-profile',
};

export const REVIEW_AGREEMENTS_INTRO: IntroScreen = {
  imageSource: require('@/assets/images/review-tax.png'),
  title: msg`Review agreements`,
  description: msg`Review your account agreements that cover important information about the services we offer.`,
  stepIndicatorType: 'partial',
  completedSteps: 2,
  primaryButtonText: msg`Continue`,
  secondaryButtonText: msg`Close`,
  nextRoute: '/(auth)/(kyc)/review-agreements',
};

export const IDENTIFICATION_INTRO: IntroScreen = {
  imageSource: require('@/assets/images/identification-process.png'),
  title: msg`Please start your identification process`,
  description: msg`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
  stepIndicatorType: 'partial',
  completedSteps: 3,
  primaryButtonText: msg`Continue`,
  secondaryButtonText: msg`Close`,
  nextRoute: '/(tabs)',
};
