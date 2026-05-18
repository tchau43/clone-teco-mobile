import type MockAdapter from 'axios-mock-adapter';

import type { MostActivesResponse } from '@/features/home/types/market';
import type { AssetBar, AssetBarsResponse, AssetEarning, AssetEarningsResponse, AssetRecommendation, AssetRecommendationsResponse } from '@/features/market/types';

import { successResponse } from '../utils/response-helpers';

/** Generate deterministic mock bars for any symbol */
function generateMockBars(symbol: string, count: number): AssetBar[] {
  const bars: AssetBar[] = [];
  const seed = symbol.split('').reduce((s, c) => s + c.charCodeAt(0), 0);
  let price = 100 + (seed % 200);
  let randomSeed = seed;

  const seededRandom = () => {
    randomSeed = (randomSeed * 9301 + 49297) % 233280;
    return randomSeed / 233280;
  };

  const now = new Date();
  let currentDate = new Date(now);

  while (bars.length < count) {
    const date = new Date(currentDate);

    // Skip weekends
    if (date.getDay() !== 0 && date.getDay() !== 6) {
      const change = (seededRandom() - 0.48) * price * 0.04;
      const open = price;
      const close = price + change;
      const high = Math.max(open, close) + seededRandom() * price * 0.015;
      const low = Math.min(open, close) - seededRandom() * price * 0.015;
      const volume = Math.round(800000 + seededRandom() * 2000000);

      bars.push({
        symbol,
        open: Math.round(open * 1000) / 1000,
        high: Math.round(high * 1000) / 1000,
        low: Math.round(low * 1000) / 1000,
        close: Math.round(close * 1000) / 1000,
        volume,
        timestamp: date.toISOString(),
        tradeCount: Math.round(10000 + seededRandom() * 30000),
        vwap: Math.round(((open + close + high + low) / 4) * 1000) / 1000,
      });

      price = close;
    }

    // Move to previous day
    currentDate.setDate(currentDate.getDate() - 1);
  }

  // Reverse to have chronological order
  bars.reverse();

  return bars;
}

const PERIOD_TO_DAYS: Record<string, number> = {
  '1D': 1,
  '1W': 7,
  '1M': 30,
  '3M': 90,
  'YTD': 60,
  '1Y': 365,
  'ALL': 730,
};

const MOST_ACTIVES_DATA: MostActivesResponse = {
  mostActives: [
    { symbol: 'SOXS', volume: 426540912, tradeCount: 136182 },
    { symbol: 'EZRA', volume: 382240545, tradeCount: 346083 },
    { symbol: 'NVDA', volume: 196435134, tradeCount: 2998637 },
    { symbol: 'RIG', volume: 183262034, tradeCount: 333992 },
    { symbol: 'CCHH', volume: 177175785, tradeCount: 390093 },
    { symbol: 'ZSL', volume: 151835673, tradeCount: 59364 },
    { symbol: 'HIMS', volume: 144304475, tradeCount: 691076 },
    { symbol: 'MIMI', volume: 142224141, tradeCount: 225176 },
    { symbol: 'MSTX', volume: 126060197, tradeCount: 61858 },
    { symbol: 'UOKA', volume: 110013413, tradeCount: 718999 },
  ],
};

export function registerMarketHandlers(mock: MockAdapter): void {
  mock.onGet(/\/api\/v1\/market\/most-actives/).reply(config => {
    const by = config.params?.by ?? 'volume';
    const top = Number(config.params?.top) || 10;

    let sorted = [...MOST_ACTIVES_DATA.mostActives];

    if (by === 'trades') {
      sorted.sort((a, b) => b.tradeCount - a.tradeCount);
    } else {
      sorted.sort((a, b) => b.volume - a.volume);
    }

    sorted = sorted.slice(0, top);

    return [200, successResponse<MostActivesResponse>({ mostActives: sorted })];
  });

  // GET /api/v1/assets/:symbol/bars
  mock.onGet(/\/api\/v1\/assets\/[^/]+\/bars/).reply(config => {
    const urlMatch = config.url?.match(/\/assets\/([^/]+)\/bars/);
    const symbol = urlMatch?.[1] ?? 'UNKNOWN';
    const period = (config.params?.period as string) ?? '1M';
    const days = PERIOD_TO_DAYS[period] ?? 30;

    const historical = generateMockBars(symbol, days);

    return [200, successResponse<AssetBarsResponse>({ historical, current: null })];
  });

  // GET /api/v1/assets/:symbol/earnings
  mock.onGet(/\/api\/v1\/assets\/[^/]+\/earnings/).reply(config => {
    const urlMatch = config.url?.match(/\/assets\/([^/]+)\/earnings/);
    const sym = urlMatch?.[1] ?? 'UNKNOWN';

    const earnings: AssetEarning[] = [
      {
        symbol: sym,
        date: '2026-01-29T00:00:00.000Z',
        epsEstimate: 2.73,
        epsActual: 2.84,
        revenueEstimate: 141253997332,
        revenueActual: 143756000000,
        hour: 'amc',
        quarter: 1,
        year: 2026,
      },
      {
        symbol: sym,
        date: '2025-10-30T00:00:00.000Z',
        epsEstimate: 2.35,
        epsActual: 2.41,
        revenueEstimate: 128500000000,
        revenueActual: 131200000000,
        hour: 'amc',
        quarter: 4,
        year: 2025,
      },
    ];

    return [200, successResponse<AssetEarningsResponse>({ earnings })];
  });

  // GET /api/v1/assets/:symbol/recommendations
  mock.onGet(/\/api\/v1\/assets\/[^/]+\/recommendations/).reply(config => {
    const urlMatch = config.url?.match(/\/assets\/([^/]+)\/recommendations/);
    const sym = urlMatch?.[1] ?? 'UNKNOWN';

    const recommendations: AssetRecommendation[] = [
      { symbol: sym, date: null, strongBuy: 14, buy: 21, hold: 16, sell: 2, strongSell: 0, period: '2026-01-01' },
      { symbol: sym, date: null, strongBuy: 15, buy: 23, hold: 16, sell: 2, strongSell: 0, period: '2025-12-01' },
      { symbol: sym, date: null, strongBuy: 15, buy: 23, hold: 17, sell: 2, strongSell: 0, period: '2025-11-01' },
    ];

    return [200, successResponse<AssetRecommendationsResponse>({ recommendations })];
  });

  if (__DEV__) {
    console.log('[Mock] Market handlers registered (4 endpoints)');
  }
}
