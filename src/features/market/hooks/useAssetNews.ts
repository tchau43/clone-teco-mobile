import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import APIManager from '@/managers/APIManager';

import { getAssetNews } from '../api/getAssetNews';
import type { AssetNewsArticle } from '../types/news';

export const useAssetNews = (symbol: string) => {
  return useQuery({
    queryKey: queryKeys.market.assetNews(symbol),
    queryFn: async (): Promise<AssetNewsArticle[]> => {
      const result = await getAssetNews(symbol);

      if (APIManager.isSucceed(result)) {
        return result.response?.data?.articles ?? [];
      }

      return [];
    },
    staleTime: STALE.MINUTES.FIVE,
    enabled: !!symbol,
  });
};
