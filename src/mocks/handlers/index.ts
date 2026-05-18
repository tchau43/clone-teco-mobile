import type MockAdapter from 'axios-mock-adapter';

import { registerAuthHandlers } from './auth.handlers';
import { registerCashHandlers } from './cash.handlers';
import { registerKYCHandlers } from './kyc.handlers';
import { registerMarketHandlers } from './market.handlers';
import { registerOrderHandlers } from './order.handlers';
import { registerPortfolioHandlers } from './portfolio.handlers';
import { registerStockHandlers } from './stock.handlers';
import { registerUserHandlers } from './user.handlers';

export function registerAllHandlers(mock: MockAdapter): void {
  registerAuthHandlers(mock);
  registerUserHandlers(mock);
  registerPortfolioHandlers(mock);
  registerStockHandlers(mock);
  registerKYCHandlers(mock);
  registerCashHandlers(mock);
  registerOrderHandlers(mock);
  registerMarketHandlers(mock);

  if (__DEV__) {
    console.log('[Mock] All handlers registered (34 endpoints total)');
  }
}
