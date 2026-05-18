import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import APIManager from '@/managers/APIManager';

import { getAssetProfile } from '../api/getAssetProfile';
import type { AssetProfile } from '../types';

export const useAssetProfile = (symbol: string) => {
  return useQuery({
    queryKey: queryKeys.market.assetProfile(symbol),
    queryFn: async (): Promise<AssetProfile | null> => {
      const result = await getAssetProfile(symbol);

      if (APIManager.isSucceed(result)) {
        return result.response?.data?.profile ?? null;
      }

      return null;
    },
    staleTime: STALE.MINUTES.FIVE,
    enabled: !!symbol,
  });
};
