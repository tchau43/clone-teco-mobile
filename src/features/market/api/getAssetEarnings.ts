import APIManager from '@/managers/APIManager';

import type { AssetEarningsResponse } from '../types';

export const getAssetEarnings = (symbol: string) =>
  APIManager.GET<AssetEarningsResponse>(`/api/v1/assets/${encodeURIComponent(symbol)}/earnings`);
