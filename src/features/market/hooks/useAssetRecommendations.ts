import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import APIManager from '@/managers/APIManager';

import { getAssetRecommendations } from '../api/getAssetRecommendations';
import type { AssetRecommendation } from '../types';

export const useAssetRecommendations = (symbol: string) => {
  return useQuery({
    queryKey: queryKeys.market.assetRecommendations(symbol),
    queryFn: async (): Promise<AssetRecommendation[]> => {
      const result = await getAssetRecommendations(symbol);

      if (APIManager.isSucceed(result)) {
        return result.response?.data?.recommendations ?? [];
      }

      return [];
    },
    staleTime: STALE.HOURS.ONE,
    enabled: !!symbol,
  });
};
