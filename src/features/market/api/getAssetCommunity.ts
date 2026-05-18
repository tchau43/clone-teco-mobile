import type { AssetCommunityResponse } from '@/features/market/types/stock';
import APIManager from '@/managers/APIManager';

export const getAssetCommunity = async (symbol: string): Promise<AssetCommunityResponse> => {
  const result = await APIManager.GET<AssetCommunityResponse>(
    `/api/v1/assets/${symbol}/community`,
    { include: ['friends', 'related_assets'] }
  );

  if (!APIManager.isSucceed(result)) {
    throw APIManager.mapResponseToError(result.error!);
  }

  return result.response!.data!;
};
