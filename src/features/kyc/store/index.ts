import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { secureStorage } from '@/lib/secure-storage';

import type {
  KYCData,
  KYCStep,
  KYCStepStatus,
  PersonalInfo,
  BirthdayInfo,
  ContactInfo,
  AddressInfo,
  CitizenshipInfo,
  TaxInfo,
  OnboardingStatus,
  OnboardingStepData,
  OnboardingStep,
} from '../types';
import {
  computeOnboardingStatus,
  buildOnboardingSteps,
  getCurrentOnboardingStep,
  isOnboardingComplete as checkOnboardingComplete,
} from '../utils/onboardingHelpers';

interface KYCStore {
  currentStep: KYCStep;
  isFlowComplete: boolean;

  kycData: KYCData;

  stepStatuses: Record<KYCStep, KYCStepStatus>;

  setCurrentStep: (step: KYCStep) => void;

  setPersonalInfo: (info: PersonalInfo) => void;
  setBirthdayInfo: (info: BirthdayInfo) => void;
  setContactInfo: (info: ContactInfo) => void;
  setAddressInfo: (info: AddressInfo) => void;
  setCitizenshipInfo: (info: CitizenshipInfo) => void;
  setTaxInfo: (info: TaxInfo) => void;

  resetKYCFlow: () => void;

  onboardingStatus: OnboardingStatus;

  getOnboardingSteps: () => OnboardingStepData[];
  isOnboardingComplete: () => boolean;
  getCurrentOnboardingStep: () => OnboardingStep | null;

  setFundsDeposited: (deposited: boolean) => void;
  setFirstInvestmentMade: (made: boolean) => void;

  syncOnboardingStatus: (status: OnboardingStatus) => void;
}

const initialKYCData: KYCData = {
  personalInfo: {
    lastName: '',
    firstName: '',
    middleName: '',
  },
  birthday: {
    day: '',
    month: '',
    year: '',
  },
  contactInfo: {
    email: '',
  },
  addressInfo: {
    streetAddress: '',
    unit: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
  },
  citizenshipInfo: {
    country: '',
    countryCode: '',
    countryName: '',
  },
  taxInfo: {
    taxId: '',
  },
  completed: false,
};

const initialStepStatuses: Record<KYCStep, KYCStepStatus> = {
  1: { step: 1, isCompleted: false, isValid: false },
  2: { step: 2, isCompleted: false, isValid: false },
  3: { step: 3, isCompleted: false, isValid: false },
  4: { step: 4, isCompleted: false, isValid: false },
  5: { step: 5, isCompleted: false, isValid: false },
  6: { step: 6, isCompleted: false, isValid: true },
  7: { step: 7, isCompleted: false, isValid: true },
};

const initialOnboardingStatus: OnboardingStatus = {
  identityVerified: false,
  questionnaireCompleted: false,
  fundsDeposited: false,
  firstInvestmentMade: false,
};

export const useKYCStore = create<KYCStore>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      isFlowComplete: false,
      kycData: initialKYCData,
      stepStatuses: initialStepStatuses,
      onboardingStatus: initialOnboardingStatus,

      setCurrentStep: step => {
        set({ currentStep: step });
      },

      setPersonalInfo: info => {
        set(state => ({
          kycData: {
            ...state.kycData,
            personalInfo: { ...state.kycData.personalInfo, ...info },
          },
        }));
      },

      setBirthdayInfo: info => {
        set(state => ({
          kycData: {
            ...state.kycData,
            birthday: { ...state.kycData.birthday, ...info },
          },
        }));
      },

      setContactInfo: info => {
        set(state => ({
          kycData: {
            ...state.kycData,
            contactInfo: { ...state.kycData.contactInfo, ...info },
          },
        }));
      },

      setAddressInfo: info => {
        set(state => ({
          kycData: {
            ...state.kycData,
            addressInfo: { ...state.kycData.addressInfo, ...info },
          },
        }));
      },

      setCitizenshipInfo: info => {
        set(state => ({
          kycData: {
            ...state.kycData,
            citizenshipInfo: { ...state.kycData.citizenshipInfo, ...info },
          },
        }));
      },

      setTaxInfo: info => {
        set(state => ({
          kycData: {
            ...state.kycData,
            taxInfo: { ...state.kycData.taxInfo, ...info },
          },
        }));
      },

      resetKYCFlow: () => {
        set({
          currentStep: 1,
          isFlowComplete: false,
          kycData: initialKYCData,
          stepStatuses: initialStepStatuses,
        });
      },

      // Onboarding methods
      getOnboardingSteps: () => {
        const state = get();
        // Auto-compute from KYC steps
        const computed = computeOnboardingStatus(state.stepStatuses);
        const status: OnboardingStatus = {
          ...computed,
          fundsDeposited: state.onboardingStatus.fundsDeposited,
          firstInvestmentMade: state.onboardingStatus.firstInvestmentMade,
        };
        return buildOnboardingSteps(status);
      },

      isOnboardingComplete: () => {
        const state = get();
        const computed = computeOnboardingStatus(state.stepStatuses);
        const status: OnboardingStatus = {
          ...computed,
          fundsDeposited: state.onboardingStatus.fundsDeposited,
          firstInvestmentMade: state.onboardingStatus.firstInvestmentMade,
        };
        return checkOnboardingComplete(status);
      },

      getCurrentOnboardingStep: () => {
        const state = get();
        const computed = computeOnboardingStatus(state.stepStatuses);
        const status: OnboardingStatus = {
          ...computed,
          fundsDeposited: state.onboardingStatus.fundsDeposited,
          firstInvestmentMade: state.onboardingStatus.firstInvestmentMade,
        };
        return getCurrentOnboardingStep(status);
      },

      setFundsDeposited: deposited => {
        set(state => ({
          onboardingStatus: {
            ...state.onboardingStatus,
            fundsDeposited: deposited,
          },
        }));
      },

      setFirstInvestmentMade: made => {
        set(state => ({
          onboardingStatus: {
            ...state.onboardingStatus,
            firstInvestmentMade: made,
          },
        }));
      },

      syncOnboardingStatus: status => {
        set({ onboardingStatus: status });
      },
    }),
    {
      name: 'kyc-storage',
      storage: createJSONStorage(() => secureStorage),
      partialize: state => ({
        kycData: state.kycData,
        currentStep: state.currentStep,
        stepStatuses: state.stepStatuses,
        onboardingStatus: state.onboardingStatus,
      }),
    }
  )
);
