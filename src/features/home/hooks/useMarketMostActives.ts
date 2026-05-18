import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import APIManager from '@/managers/APIManager';

import { getMostActives } from '../api/getHighlightMarket';
import type { MostActivesParams, MostActiveItem } from '../types/market';

export const useMarketMostActives = (params?: MostActivesParams) => {
  return useQuery({
    queryKey: queryKeys.market.mostActives(params as Record<string, unknown>),
    queryFn: async (): Promise<MostActiveItem[]> => {
      const result = await getMostActives(params);

      if (APIManager.isSucceed(result)) {
        return result.response?.data?.mostActives ?? [];
      }

      return [];
    },
    staleTime: STALE.MINUTES.ONE,
  });
};
