import APIManager from '@/managers/APIManager';

import type { AssetRecommendationsResponse } from '../types';

export const getAssetRecommendations = (symbol: string) =>
  APIManager.GET<AssetRecommendationsResponse>(`/api/v1/assets/${encodeURIComponent(symbol)}/recommendations`);
