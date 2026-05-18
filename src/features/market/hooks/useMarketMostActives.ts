import { useQuery } from '@tanstack/react-query';

import { getMarketMostActives } from '../api/getMarketMostActives';
import { MarketMostActivesParams } from '../types/mostActives';

export const useMarketMostActives = (params: MarketMostActivesParams) => {
  return useQuery({
    queryKey: ['MARKET', 'MOST-ACTIVES', params.by, params.top],
    queryFn: () => getMarketMostActives(params),
  });
};
