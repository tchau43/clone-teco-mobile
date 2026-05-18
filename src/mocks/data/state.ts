import type { BankAccount } from '@/features/cash/types/bankAccount';
import type { Transfer } from '@/features/cash/types/transfer';
import type { OnboardingStatus } from '@/features/kyc/types/onboarding';
import type { Order } from '@/features/market/types/order';
import type { Portfolio } from '@/features/portfolio/types/portfolio';
import { User } from '@/features/user/types';

type MockAuthState = {
  currentUser: User | null;
  accessToken: string | null;
  refreshToken: string | null;
};

type MockKYCState = {
  onboardingStatus: OnboardingStatus;
};

type MockCashState = {
  bankAccounts: BankAccount[];
  pendingTransfers: Transfer[];
};

export const mockState = {
  auth: {
    currentUser: null,
    accessToken: null,
    refreshToken: null,
  } as MockAuthState,

  kyc: {
    onboardingStatus: {
      identityVerified: false,
      questionnaireCompleted: false,
      fundsDeposited: false,
      firstInvestmentMade: false,
    },
  } as MockKYCState,

  cash: {
    bankAccounts: [],
    pendingTransfers: [],
  } as MockCashState,

  portfolios: [] as Portfolio[],
  orders: [] as Order[],

  reset() {
    this.auth = {
      currentUser: null,
      accessToken: null,
      refreshToken: null,
    };
    this.kyc = {
      onboardingStatus: {
        identityVerified: false,
        questionnaireCompleted: false,
        fundsDeposited: false,
        firstInvestmentMade: false,
      },
    };
    this.cash = {
      bankAccounts: [],
      pendingTransfers: [],
    };
    this.portfolios = [];
    this.orders = [];
  },
};
