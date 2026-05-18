const SECONDS = 1000;
const MINUTES = SECONDS * 60;
const HOURS = MINUTES * 60;

export const STALE = {
  SECONDS: {
    FIFTEEN: 15 * SECONDS,
    THIRTY: 30 * SECONDS,
  },
  MINUTES: {
    ONE: 1 * MINUTES,
    FIVE: 5 * MINUTES,
    TEN: 10 * MINUTES,
    THIRTY: 30 * MINUTES,
  },
  HOURS: {
    ONE: 1 * HOURS,
  },
  INFINITY: Infinity,
};

export const queryKeys = {
  auth: {
    all: ['auth'] as const,
    me: () => [...queryKeys.auth.all, 'me'] as const,
    profile: () => [...queryKeys.auth.all, 'profile'] as const,
  },
  transactions: {
    all: ['transactions'] as const,
    lists: () => [...queryKeys.transactions.all, 'list'] as const,
    list: (filters: Record<string, any>) =>
      [...queryKeys.transactions.lists(), filters] as const,
    details: () => [...queryKeys.transactions.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.transactions.details(), id] as const,
  },
  market: {
    all: ['market'] as const,
    mostActives: (params?: Record<string, unknown>) =>
      [...queryKeys.market.all, 'most-actives', params] as const,
    assetBars: (symbol: string, params?: Record<string, unknown>) =>
      [...queryKeys.market.all, 'asset-bars', symbol, params] as const,
    assetEarnings: (symbol: string) =>
      [...queryKeys.market.all, 'asset-earnings', symbol] as const,
    assetRecommendations: (symbol: string) =>
      [...queryKeys.market.all, 'asset-recommendations', symbol] as const,
    assetProfile: (symbol: string) =>
      [...queryKeys.market.all, 'asset-profile', symbol] as const,
    assetNews: (symbol: string) =>
      [...queryKeys.market.all, 'asset-news', symbol] as const,
    assetCommunity: (symbol: string) =>
      [...queryKeys.market.all, 'asset-community', symbol] as const,
    priceSnapshots: (symbols: string[]) =>
      [...queryKeys.market.all, 'price-snapshots', symbols.join(',')] as const,
  },
  watchlist: {
    all: ['watchlist'] as const,
    detail: () => [...queryKeys.watchlist.all, 'detail'] as const,
  },
};
