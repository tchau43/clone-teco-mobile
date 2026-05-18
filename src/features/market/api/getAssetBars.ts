import APIManager from '@/managers/APIManager';

import type { AssetBarsResponse, AssetBarsParams } from '../types';

export const getAssetBars = (symbol: string, params?: AssetBarsParams) =>
  APIManager.GET<AssetBarsResponse>(
    `/api/v1/assets/${encodeURIComponent(symbol)}/bars`,
    params as Record<string, unknown>,
  );
