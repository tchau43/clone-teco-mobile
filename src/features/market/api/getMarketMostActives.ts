import APIManager from '@/managers/APIManager';

import {
  MarketMostActivesData,
  MarketMostActivesParams,
} from '../types/mostActives';

export const getMarketMostActives = async (params: MarketMostActivesParams) => {
  try {
    const { by, top } = params;
    const { response, error } = await APIManager.GET<MarketMostActivesData>(
      `/api/v1/market/most-actives`,
      {
        by,
        top,
      }
    );

    if (error || !response || !response.data) {
      throw APIManager.mapResponseToError(error!);
    }

    console.log(
      'RESONPSE MOST AACTIVE',
      JSON.stringify(response.data, null, 2)
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
