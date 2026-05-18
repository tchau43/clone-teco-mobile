export type BankAccount = {
  id: string;
  bankName: string;
  accountHolderName: string;
  accountNumberMasked: string;
  accountNumber?: string;
  logoUrl?: string;
  isDefault?: boolean;
  status?: 'active' | 'inactive' | 'pending';
};
