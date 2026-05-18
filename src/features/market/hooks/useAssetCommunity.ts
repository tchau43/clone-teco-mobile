import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import { getAssetCommunity } from '@/features/market/api/getAssetCommunity';

export const useAssetCommunity = (symbol: string) => {
  return useQuery({
    queryKey: queryKeys.market.assetCommunity(symbol),
    queryFn: () => getAssetCommunity(symbol),
    staleTime: STALE.MINUTES.FIVE,
    enabled: !!symbol,
  });
};
