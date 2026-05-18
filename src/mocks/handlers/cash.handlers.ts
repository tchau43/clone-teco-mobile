import type MockAdapter from 'axios-mock-adapter';

import type { BankAccount } from '@/features/cash/types/bankAccount';
import type { Portfolio } from '@/features/portfolio/types/portfolio';

import { mockState } from '../data/state';
import {
  bankAccountFactory,
  paymentMethodFactory,
  transferFactory,
} from '../factories/cash.factory';
import { successResponse, CommonErrors } from '../utils/response-helpers';

export function registerCashHandlers(mock: MockAdapter): void {
  mock.onGet(/\/api\/cash\/bank-accounts$/).reply(() => {
    if (mockState.cash.bankAccounts.length === 0) {
      mockState.cash.bankAccounts = [bankAccountFactory.generateDefault()];
    }

    return [200, successResponse<BankAccount[]>(mockState.cash.bankAccounts)];
  });

  mock.onPost(/\/api\/cash\/bank-accounts/).reply(config => {
    try {
      const body = JSON.parse(config.data);
      const newAccount = bankAccountFactory.generateOne({
        bankName: body.bankName,
        accountHolderName: body.accountHolderName,
        accountNumber: body.accountNumber,
        accountNumberMasked: `XXXX ${body.accountNumber?.slice(-4) ?? '0000'}`,
      });

      mockState.cash.bankAccounts.push(newAccount);

      return [201, successResponse<BankAccount>(newAccount)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Add bank account error:', error);
      return CommonErrors.validation('Invalid bank account data');
    }
  });

  mock.onDelete(/\/api\/cash\/bank-accounts\/[\w-]+/).reply(config => {
    const id = config.url?.split('/').pop();

    const index = mockState.cash.bankAccounts.findIndex(a => a.id === id);
    if (index === -1) return CommonErrors.notFound('Bank account');

    mockState.cash.bankAccounts.splice(index, 1);

    return [200, successResponse({ deleted: true })];
  });

  mock.onPut(/\/api\/cash\/bank-accounts\/[\w-]+\/default/).reply(config => {
    const pathParts = config.url?.split('/') ?? [];
    const id = pathParts[pathParts.indexOf('bank-accounts') + 1];

    const account = mockState.cash.bankAccounts.find(a => a.id === id);
    if (!account) return CommonErrors.notFound('Bank account');

    mockState.cash.bankAccounts = mockState.cash.bankAccounts.map(a => ({
      ...a,
      isDefault: a.id === id,
    }));

    return [200, successResponse<BankAccount>({ ...account, isDefault: true })];
  });

  mock.onGet(/\/api\/cash\/payment-methods/).reply(() => {
    return [200, successResponse(paymentMethodFactory.getAvailableMethods())];
  });

  mock.onPost(/\/api\/cash\/transfers/).reply(config => {
    try {
      const body = JSON.parse(config.data);

      if (!body.amount || body.amount <= 0) {
        return CommonErrors.validation('Amount must be positive');
      }

      const transfer = transferFactory.generateTransfer(
        body.amount,
        body.method
      );
      mockState.cash.pendingTransfers.push(transfer);

      mockState.kyc.onboardingStatus.fundsDeposited = true;

      return [201, successResponse(transfer)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Initiate transfer error:', error);
      return CommonErrors.validation('Invalid transfer request');
    }
  });

  mock.onGet(/\/api\/cash\/transfers$/).reply(() => {
    return [200, successResponse(mockState.cash.pendingTransfers)];
  });

  mock.onGet(/\/api\/cash\/balance/).reply(() => {
    const totalCash = (mockState.portfolios as Portfolio[]).reduce(
      (sum, p) => sum + (p.cashBalance ?? 0),
      0
    );

    const pending = mockState.cash.pendingTransfers.reduce(
      (sum, t) => (t.status === 'pending' ? sum + t.amount : sum),
      0
    );

    return [
      200,
      successResponse({
        available: totalCash,
        pending,
        total: totalCash,
      }),
    ];
  });

  if (__DEV__) {
    console.log('[Mock] Cash handlers registered (8 endpoints)');
  }
}
