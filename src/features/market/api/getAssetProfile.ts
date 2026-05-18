import APIManager from '@/managers/APIManager';

import type { AssetProfileResponse } from '../types';

export const getAssetProfile = (symbol: string) =>
  APIManager.GET<AssetProfileResponse>(`/api/v1/assets/${encodeURIComponent(symbol)}/profile`);
