import APIManager from '@/managers/APIManager';

import type { GetMarketMoversParams, MarketMoversData } from '../types/movers';

export const getMarketMovers = async (
  params: GetMarketMoversParams
): Promise<MarketMoversData> => {
  try {
    const { marketType, top = 20 } = params;

    const { response, error } = await APIManager.GET<MarketMoversData>(
      '/api/v1/market/movers',
      {
        marketType,
        top,
      }
    );

    if (error || !response || !response.data) {
      throw APIManager.mapResponseToError(error!);
    }

    return response.data;
  } catch (err) {
    throw err;
  }
};
