import { faker } from '@faker-js/faker';

import type { BankAccount } from '@/features/cash/types/bankAccount';
import type { PaymentMethod } from '@/features/cash/types/paymentMethod';
import type { Transfer } from '@/features/cash/types/transfer';

import { BaseFactory } from './base.factory';

const BANK_NAMES: { name: string; logoUrl: string }[] = [
  {
    name: 'Chase',
    logoUrl: 'https://s2.coinmarketcap.com/static/img/coins/200x200/1543.png',
  },
  {
    name: 'Bank of America',
    logoUrl: 'https://s2.coinmarketcap.com/static/img/coins/200x200/1638.png',
  },
  {
    name: 'Wells Fargo',
    logoUrl: 'https://s2.coinmarketcap.com/static/img/coins/200x200/1720.png',
  },
  {
    name: 'Citibank',
    logoUrl: 'https://s2.coinmarketcap.com/static/img/coins/200x200/3408.png',
  },
  {
    name: 'US Bank',
    logoUrl: 'https://s2.coinmarketcap.com/static/img/coins/200x200/1816.png',
  },
];

class BankAccountFactory extends BaseFactory<BankAccount> {
  generateOne(overrides?: Partial<BankAccount>): BankAccount {
    const bank = faker.helpers.arrayElement(BANK_NAMES);
    const accountNumber = faker.finance.accountNumber(10);

    return {
      id: overrides?.id ?? this.generateId(),
      bankName: overrides?.bankName ?? bank.name,
      accountHolderName:
        overrides?.accountHolderName ?? faker.person.fullName(),
      accountNumberMasked:
        overrides?.accountNumberMasked ?? `XXXX ${accountNumber.slice(-4)}`,
      ...(overrides?.accountNumber && {
        accountNumber: overrides.accountNumber,
      }),
      logoUrl: overrides?.logoUrl ?? bank.logoUrl,
      isDefault: overrides?.isDefault ?? false,
      status: overrides?.status ?? 'active',
    };
  }

  generateDefault(): BankAccount {
    return this.generateOne({ isDefault: true });
  }
}

export const bankAccountFactory = new BankAccountFactory();

const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'viet-qr',
    title: 'VietQR',
    logoUrl: 'https://s2.coinmarketcap.com/static/img/coins/200x200/5426.png',
    processingFee: '0%',
    processingTime: 'Instant',
    accessibilityLabel: 'Pay with VietQR - Instant transfer, no fees',
  },
  {
    id: 'wire-transfer',
    title: 'Wire Transfer',
    logoUrl: 'https://s2.coinmarketcap.com/static/img/coins/200x200/5734.png',
    processingFee: '$25',
    processingTime: '1-3 business days',
    accessibilityLabel: 'Pay with Wire Transfer - $25 fee, 1-3 business days',
  },
  {
    id: 'bank-transfer',
    title: 'Bank Transfer (ACH)',
    logoUrl: 'https://s2.coinmarketcap.com/static/img/coins/200x200/3809.png',
    processingFee: '0%',
    processingTime: '3-5 business days',
    accessibilityLabel:
      'Pay with ACH Bank Transfer - No fees, 3-5 business days',
  },
];

export const paymentMethodFactory = {
  getAvailableMethods(): PaymentMethod[] {
    return PAYMENT_METHODS;
  },
};

export const transferFactory = {
  generateTransfer(amount: number, method: string): Transfer {
    return {
      id: faker.string.uuid(),
      amount,
      method,
      status: faker.helpers.arrayElement([
        'pending',
        'completed',
        'failed',
      ] as const),
      createdAt: new Date().toISOString(),
      estimatedCompletion: faker.date.future({ years: 0.01 }).toISOString(),
      reference: faker.string.alphanumeric(12).toUpperCase(),
    };
  },
};
