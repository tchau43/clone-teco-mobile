import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/constants/cache';

import { addWatchlistSymbol } from '../api/addWatchlistSymbol';
import type { WatchlistAsset } from '../types';

export const useAddWatchlistSymbol = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (symbol: string) => addWatchlistSymbol(symbol),

    onMutate: async (symbol: string) => {
      await queryClient.cancelQueries({
        queryKey: queryKeys.watchlist.detail(),
      });

      const previous = queryClient.getQueryData<WatchlistAsset[]>(
        queryKeys.watchlist.detail()
      );

      // Optimistically append a placeholder asset
      if (previous) {
        const optimistic: WatchlistAsset = {
          id: `optimistic-${symbol}`,
          class: 'us_equity',
          exchange: '',
          symbol,
          name: symbol,
          status: 'active',
          tradable: true,
          marginable: false,
          maintenance_margin_requirement: 0,
          margin_requirement_long: '0',
          margin_requirement_short: '0',
          shortable: false,
          easy_to_borrow: false,
          fractionable: false,
          attributes: null,
        };
        queryClient.setQueryData(queryKeys.watchlist.detail(), [
          ...previous,
          optimistic,
        ]);
      }

      return { previous };
    },

    onSuccess: result => {
      const assets = result.response?.data?.watchlist?.assets;
      if (assets) {
        queryClient.setQueryData(queryKeys.watchlist.detail(), assets);
      }
    },

    onError: (_err, _symbol, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          queryKeys.watchlist.detail(),
          context.previous
        );
      }
    },
  });
};
