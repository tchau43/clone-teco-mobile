import APIManager from '@/managers/APIManager';

import type { DeleteWatchlistSymbolResponse } from '../types';

export const deleteWatchlistSymbol = (symbol: string) =>
  APIManager.DELETE<DeleteWatchlistSymbolResponse>(
    `/api/v1/broker/account/watchlist/symbols/${symbol}`
  );
