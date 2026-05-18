import APIManager from '@/managers/APIManager';

import type { MostActivesResponse, MostActivesParams } from '../types/market';

export const getMostActives = (params?: MostActivesParams) =>
  APIManager.GET<MostActivesResponse>('/api/v1/market/most-actives', params as Record<string, unknown>);
