import APIManager from '@/managers/APIManager';
import type { APIGenericResponse } from '@/types/api';

import type { AssetNewsResponse } from '../types/news';

export const getAssetNews = async (
  symbol: string
): Promise<APIGenericResponse<AssetNewsResponse>> => {
  return APIManager.GET<AssetNewsResponse>(`/api/v1/assets/${symbol}/news`);
};
