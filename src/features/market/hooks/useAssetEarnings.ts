import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import APIManager from '@/managers/APIManager';

import { getAssetEarnings } from '../api/getAssetEarnings';
import type { AssetEarning } from '../types';

export const useAssetEarnings = (symbol: string) => {
  return useQuery({
    queryKey: queryKeys.market.assetEarnings(symbol),
    queryFn: async (): Promise<AssetEarning[]> => {
      const result = await getAssetEarnings(symbol);

      if (APIManager.isSucceed(result)) {
        return result.response?.data?.earnings ?? [];
      }

      return [];
    },
    staleTime: STALE.HOURS.ONE,
    enabled: !!symbol,
  });
};
