import type MockAdapter from 'axios-mock-adapter';

import type { StockQuote, PricePoint } from '@/features/market/types/stock';

import { stockFactory } from '../factories/stock.factory';
import { successResponse, CommonErrors } from '../utils/response-helpers';

export function registerStockHandlers(mock: MockAdapter): void {
  mock.onGet(/\/api\/stocks\/[A-Z.]+\/quote/).reply(config => {
    const symbol = config.url?.match(/\/stocks\/([A-Z.]+)/)?.[1];
    if (!symbol) return CommonErrors.validation('Invalid symbol');

    const quote = stockFactory.generateQuote(symbol);
    return [200, successResponse<StockQuote>(quote)];
  });

  mock.onGet(/\/api\/stocks\/[A-Z.]+\/history/).reply(config => {
    const symbol = config.url?.match(/\/stocks\/([A-Z.]+)/)?.[1];
    const days = Number(config.params?.days) || 30;

    if (!symbol) return CommonErrors.validation('Invalid symbol');

    const basePrice = stockFactory.generateQuote(symbol).price;
    const history = stockFactory.generatePriceHistory(days, basePrice);

    return [
      200,
      successResponse<{ symbol: string; history: PricePoint[] }>({
        symbol,
        history,
      }),
    ];
  });

  mock.onGet(/\/api\/stocks\/search/).reply(config => {
    const query = config.params?.q ?? config.params?.query ?? '';
    const limit = Number(config.params?.limit) || 10;

    const results = stockFactory.searchStocks(query, limit);

    return [200, successResponse<StockQuote[]>(results)];
  });

  mock.onGet(/\/api\/market\/summary/).reply(() => {
    const topGainers = stockFactory.generateList(5);
    const topLosers = stockFactory.generateList(5).map(s => ({
      ...s,
      change: -Math.abs(s.change),
      changePercent: -Math.abs(s.changePercent),
    }));
    const mostActive = stockFactory.generateList(5);

    return [
      200,
      successResponse({
        topGainers,
        topLosers,
        mostActive,
        marketStatus: 'open',
        lastUpdated: new Date().toISOString(),
      }),
    ];
  });

  if (__DEV__) {
    console.log('[Mock] Stock handlers registered (4 endpoints)');
  }
}
