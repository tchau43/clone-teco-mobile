import APIManager from '@/managers/APIManager';

import type { UpdateWatchlistBody, UpdateWatchlistResponse } from '../types';

export const updateWatchlist = (body: UpdateWatchlistBody) =>
  APIManager.PUT<UpdateWatchlistResponse>(
    '/api/v1/watchlists/default/symbols/default',
    body
  );
