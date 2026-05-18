import APIManager from '@/managers/APIManager';

import type { SnapshotsResponse } from '../types/market';

export const getPriceSnapshots = async (symbols: string[]): Promise<SnapshotsResponse> => {
  const result = await APIManager.GET<SnapshotsResponse>('/api/v1/price-data/snapshots', {
    symbols: symbols.join(','),
  });

  if (!APIManager.isSucceed(result)) {
    throw APIManager.mapResponseToError(result.error!);
  }

  return result.response!.data!;
};
