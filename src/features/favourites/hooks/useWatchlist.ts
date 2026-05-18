import { useQuery, useQueries } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import { getPriceSnapshots } from '@/features/home/api/getPriceSnapshots';
import { getAssetProfile } from '@/features/market/api/getAssetProfile';
import APIManager from '@/managers/APIManager';

import { getWatchlist } from '../api/getWatchlist';
import type { FavouriteStock, WatchlistAsset } from '../types';

const useWatchlistAssets = () =>
  useQuery({
    queryKey: queryKeys.watchlist.detail(),
    queryFn: async (): Promise<WatchlistAsset[]> => {
      const result = await getWatchlist();
      if (!APIManager.isSucceed(result)) return [];
      return result.response?.data?.assets ?? [];
    },
    staleTime: STALE.MINUTES.FIVE,
  });

export const useWatchlist = (): {
  items: FavouriteStock[];
  isLoading: boolean;
} => {
  const { data: assets = [], isLoading: isLoadingWatchlist } =
    useWatchlistAssets();

  const symbols = assets.map(a => a.symbol);

  const { data: snapshots, isLoading: isLoadingPrices } = useQuery({
    queryKey: queryKeys.market.priceSnapshots(symbols),
    queryFn: async () => {
      if (symbols.length === 0) return {};
      try {
        return await getPriceSnapshots(symbols);
      } catch {
        return {};
      }
    },
    enabled: symbols.length > 0,
    staleTime: STALE.SECONDS.THIRTY,
  });

  const profileQueries = useQueries({
    queries: assets.map(asset => ({
      queryKey: queryKeys.market.assetProfile(asset.symbol),
      queryFn: async (): Promise<string | null> => {
        const result = await getAssetProfile(asset.symbol);
        if (!APIManager.isSucceed(result)) return null;
        return result.response?.data?.profile?.logo ?? null;
      },
      staleTime: STALE.HOURS.ONE,
    })),
  });

  const isLoadingProfiles = profileQueries.some(q => q.isLoading);

  const items: FavouriteStock[] = assets.map((asset, index) => {
    const snapshot = snapshots?.[asset.symbol];
    const currentClose = snapshot?.dailyBar?.close ?? 0;
    const previousClose = snapshot?.previousDailyBar?.close ?? 0;
    const changePercent =
      previousClose > 0
        ? Math.round(((currentClose - previousClose) / previousClose) * 10000) /
          100
        : 0;

    return {
      id: asset.id,
      ticker: asset.symbol,
      name: asset.name,
      value: currentClose,
      changePercent,
      logoUrl: profileQueries[index]?.data ?? undefined,
    };
  });

  return {
    items,
    isLoading: isLoadingWatchlist || isLoadingPrices || isLoadingProfiles,
  };
};
