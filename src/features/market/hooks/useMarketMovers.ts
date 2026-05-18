import { useQuery } from '@tanstack/react-query';

import { getMarketMovers } from '../api/getMarketMovers';
import type { GetMarketMoversParams } from '../types/movers';

export const useMarketMovers = (params: GetMarketMoversParams) => {
  return useQuery({
    queryKey: ['market', 'MOVERS', params.marketType, params.top],
    queryFn: () => getMarketMovers(params),
  });
};
