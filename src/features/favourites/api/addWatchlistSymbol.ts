import APIManager from '@/managers/APIManager';

import type { UpdateWatchlistResponse } from '../types';

export const addWatchlistSymbol = (symbol: string) =>
  APIManager.POST<UpdateWatchlistResponse>(
    `/api/v1/broker/account/watchlist/symbols/${symbol}`,
    { symbol }
  );
