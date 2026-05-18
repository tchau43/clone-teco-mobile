import { faker } from '@faker-js/faker';

import type { StockQuote, PricePoint } from '@/features/market/types/stock';

import { BaseFactory } from './base.factory';

const STOCK_SYMBOLS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corporation' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation' },
  { symbol: 'META', name: 'Meta Platforms Inc.' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway' },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.' },
  { symbol: 'V', name: 'Visa Inc.' },
];

class StockFactory extends BaseFactory<StockQuote> {
  generatePrice(basePrice = 100, volatility = 0.05): number {
    const change = basePrice * volatility * faker.number.float({ min: -1, max: 1 });
    return Number((basePrice + change).toFixed(2));
  }

  generateOne(overrides?: Partial<StockQuote>): StockQuote {
    const stockInfo = faker.helpers.arrayElement(STOCK_SYMBOLS);
    const basePrice = faker.number.float({
      min: 50,
      max: 500,
      fractionDigits: 2,
    });
    const change = faker.number.float({ min: -15, max: 15, fractionDigits: 2 });
    const changePercent = (change / basePrice) * 100;

    return {
      symbol: overrides?.symbol ?? stockInfo.symbol,
      name: overrides?.name ?? stockInfo.name,
      price: overrides?.price ?? basePrice,
      change: overrides?.change ?? change,
      changePercent:
        overrides?.changePercent ?? Number(changePercent.toFixed(2)),
      volume:
        overrides?.volume ??
        faker.number.int({ min: 1_000_000, max: 100_000_000 }),
      marketCap:
        overrides?.marketCap ??
        faker.number.int({ min: 10_000_000_000, max: 3_000_000_000_000 }),
      high52Week:
        overrides?.high52Week ?? (overrides?.price ?? basePrice) * 1.3,
      low52Week: overrides?.low52Week ?? (overrides?.price ?? basePrice) * 0.7,
    };
  }

  generateQuote(symbol: string): StockQuote {
    const stock = STOCK_SYMBOLS.find(s => s.symbol === symbol);
    return this.generateOne({
      symbol,
      name: stock?.name ?? `${symbol} Inc.`,
    });
  }

  generatePriceHistory(days = 30, basePrice = 100): PricePoint[] {
    let currentPrice = basePrice;
    const history: PricePoint[] = [];
    const now = new Date();

    for (let i = days; i > 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);

      const dailyChange = this.generatePrice(currentPrice, 0.02) - currentPrice;
      const open = currentPrice;
      const close = currentPrice + dailyChange;
      const high = Math.max(open, close) * (1 + faker.number.float({ min: 0, max: 0.015 }));
      const low = Math.min(open, close) * (1 - faker.number.float({ min: 0, max: 0.015 }));

      history.push({
        date: date.toISOString().split('T')[0],
        open: Number(open.toFixed(2)),
        close: Number(close.toFixed(2)),
        high: Number(high.toFixed(2)),
        low: Number(low.toFixed(2)),
        volume: faker.number.int({ min: 1_000_000, max: 50_000_000 }),
      });

      currentPrice = close;
    }

    return history;
  }

  searchStocks(query: string, limit = 10): StockQuote[] {
    const matches = STOCK_SYMBOLS.filter(
      s =>
        s.symbol.toLowerCase().includes(query.toLowerCase()) ||
        s.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, limit);

    return matches.map(s =>
      this.generateOne({ symbol: s.symbol, name: s.name })
    );
  }
}

export const stockFactory = new StockFactory();
