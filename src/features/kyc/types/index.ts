export type PersonalInfo = {
  lastName: string;
  firstName: string;
  middleName?: string;
};

export type BirthdayInfo = {
  day: string;
  month: string;
  year: string;
  fullDate?: Date;
};

// Contact Information
export type ContactInfo = {
  email: string;
};

// Address Information
export type AddressInfo = {
  streetAddress: string;
  unit?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type CitizenshipInfo = {
  country: string;
  countryCode: string;
  countryName: string;
};

// Tax Information
export type TaxInfo = {
  taxId: string;
};

export type KYCData = {
  personalInfo: PersonalInfo;
  birthday: BirthdayInfo;
  contactInfo: ContactInfo;
  addressInfo: AddressInfo;
  citizenshipInfo: CitizenshipInfo;
  taxInfo: TaxInfo;
  completed: boolean;
  submittedAt?: Date;
};

// KYC Step Types
export type KYCStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type KYCStepStatus = {
  step: KYCStep;
  isCompleted: boolean;
  isValid: boolean;
};

// Validation Types
export type ValidationError = {
  field: string;
  message: string;
};

export type ValidationState = {
  isValid: boolean;
  errors: ValidationError[];
};

// Country data type
export type Country = {
  name: string;
  code: string;
  flag: string;
};

// NFC Scan Result type
export type NFCScanResult = {
  firstName?: string;
  lastName?: string;
  middleName?: string;
  dateOfBirth?: string;
  documentNumber?: string;
  nationality?: string;
};

// Onboarding types - Export all types from onboarding.ts
export {
  OnboardingStep,
  OnboardingStepStatus,
  type OnboardingStatus,
  type OnboardingStepData,
  type OnboardingState,
} from './onboarding';

export type { CustomerProfile } from './customerProfile';
export type { InvestmentProfile } from './investmentProfile';
