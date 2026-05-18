import { msg } from '@lingui/core/macro';

export type KYCStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type InvestmentStep = 1 | 2 | 3 | 4 | 5;

export const KYC_STEP_TITLES: Record<KYCStep, any> = {
  1: msg`Create your customer profile`,
  2: msg`Add your birthday`,
  3: msg`What is your e-mail?`,
  4: msg`What is your residential address?`,
  5: msg`Where are you a citizen?`,
  6: msg`Are you a United States (US) person?`,
  7: msg`What is your Tax ID?`,
};

export const INVESTMENT_STEP_TITLES: Record<InvestmentStep, any> = {
  1: msg`What is the current total value of your cash and investments?`,
  2: msg`What is your main source of money you will use to invest on teko?`,
  3: msg`What is your employment status?`,
  4: msg`Tell us about your employment?`,
  5: msg`Are or were you, a family member, or close associate a politically exposed person?`,
};

export const INVESTMENT_VALUE_OPTIONS = [
  { value: 'Under $10,000', label: msg`Less than $20,000` },
  { value: '$10,000 - $25,000', label: msg`$20,000 to $49,999` },
  { value: '$25,000 - $100,000', label: msg`$50,000 to $99,999` },
  { value: '$100,000 - $500,000', label: msg`$100,000 to $499,999` },
  { value: 'Over $500,000', label: msg`> $ 500,000` },
];

export const MONEY_SOURCE_OPTIONS = [
  { value: 'savings', label: msg`Savings or personal income` },
  { value: 'investments', label: msg`Investments` },
  { value: 'inheritance', label: msg`Inheritance` },
  { value: 'business', label: msg`Business Ownership` },
  { value: 'family', label: msg`Family` },
];

export const EMPLOYMENT_STATUS_OPTIONS = [
  { value: 'employed', label: msg`Employed` },
  { value: 'self-employed', label: msg`Self-employed` },
  { value: 'unemployed', label: msg`Unemployed` },
  { value: 'retired', label: msg`Retired` },
  { value: 'student', label: msg`Student` },
];
