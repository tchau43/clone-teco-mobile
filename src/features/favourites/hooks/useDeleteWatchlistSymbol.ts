import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/constants/cache';

import { deleteWatchlistSymbol } from '../api/deleteWatchlistSymbol';
import type { WatchlistAsset } from '../types';

export const useDeleteWatchlistSymbol = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (symbol: string) => deleteWatchlistSymbol(symbol),

    onMutate: async (symbol: string) => {
      await queryClient.cancelQueries({
        queryKey: queryKeys.watchlist.detail(),
      });

      const previous = queryClient.getQueryData<WatchlistAsset[]>(
        queryKeys.watchlist.detail()
      );

      // Optimistically remove the symbol
      if (previous) {
        queryClient.setQueryData(
          queryKeys.watchlist.detail(),
          previous.filter(a => a.symbol !== symbol)
        );
      }

      return { previous };
    },

    onSuccess: result => {
      const assets = result.response?.data?.assets;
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
