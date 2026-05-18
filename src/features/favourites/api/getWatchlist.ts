import APIManager from '@/managers/APIManager';

import type { WatchlistResponse } from '../types';

export const getWatchlist = () =>
  APIManager.GET<WatchlistResponse>('/api/v1/broker/account/watchlist');
