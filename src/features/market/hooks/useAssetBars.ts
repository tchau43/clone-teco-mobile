import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import APIManager from '@/managers/APIManager';

import { getAssetBars } from '../api/getAssetBars';
import type { AssetBarsParams, AssetBar } from '../types';

export const useAssetBars = (symbol: string, params?: AssetBarsParams) => {
  return useQuery({
    queryKey: queryKeys.market.assetBars(symbol, params as Record<string, unknown>),
    queryFn: async (): Promise<AssetBar[]> => {
      const result = await getAssetBars(symbol, params);

      if (APIManager.isSucceed(result)) {
        return result.response?.data?.historical ?? [];
      }

      return [];
    },
    staleTime: STALE.MINUTES.ONE,
    enabled: !!symbol,
  });
};
