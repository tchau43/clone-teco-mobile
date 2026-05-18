import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';

import { getPriceSnapshots } from '../api/getPriceSnapshots';
import type { SymbolPriceData } from '../types/market';

export const usePriceSnapshots = (symbols: string[]) => {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.market.priceSnapshots(symbols),
    queryFn: async (): Promise<Record<string, SymbolPriceData>> => {
      const snapshots = await getPriceSnapshots(symbols);

      const prices: Record<string, SymbolPriceData> = {};

      for (const symbol of symbols) {
        const snapshot = snapshots[symbol];
        if (!snapshot) continue;

        const currentClose = snapshot.dailyBar?.close ?? 0;
        const previousClose = snapshot.previousDailyBar?.close ?? 0;
        const changePercent =
          previousClose > 0
            ? ((currentClose - previousClose) / previousClose) * 100
            : 0;

        prices[symbol] = {
          symbol,
          price: currentClose,
          changePercent: Math.round(changePercent * 100) / 100,
        };
      }

      return prices;
    },
    enabled: symbols.length > 0,
    staleTime: STALE.SECONDS.THIRTY,
  });

  return { prices: data ?? {}, isLoading };
};
