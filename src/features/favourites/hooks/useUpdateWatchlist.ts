import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/constants/cache';

import { updateWatchlist } from '../api/updateWatchlist';
import type { WatchlistAsset } from '../types';

interface UseUpdateWatchlistOptions {
  onSuccess?: () => void;
}

export const useUpdateWatchlist = (options?: UseUpdateWatchlistOptions) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (symbols: string[]) => updateWatchlist({ symbols }),
    onMutate: async (symbols: string[]) => {
      await queryClient.cancelQueries({
        queryKey: queryKeys.watchlist.detail(),
      });

      const previous = queryClient.getQueryData<WatchlistAsset[]>(
        queryKeys.watchlist.detail()
      );

      if (previous) {
        const assetMap = new Map(previous.map(a => [a.symbol, a]));
        const optimistic = symbols
          .map(s => assetMap.get(s))
          .filter((a): a is WatchlistAsset => a !== undefined);
        queryClient.setQueryData(queryKeys.watchlist.detail(), optimistic);
      }

      return { previous };
    },
    onSuccess: result => {
      const assets = result.response?.data?.watchlist?.assets;
      if (assets) {
        queryClient.setQueryData(queryKeys.watchlist.detail(), assets);
      }
      options?.onSuccess?.();
    },
    onError: (_err, _symbols, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          queryKeys.watchlist.detail(),
          context.previous
        );
      }
    },
  });
};
