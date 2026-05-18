export interface MostActivesItem {
  symbol: string;
  volume: number;
  tradeCount: number;
}

export interface MarketMostActivesData {
  mostActives: MostActivesItem[];
}

export interface MarketMostActivesResponse {
  meta: {
    code: string;
    type: string;
    message: string;
    extra_meta: Record<string, unknown>;
  };
  data: MarketMostActivesData;
}
export type MostActivesType = 'volume' | 'trades';

export interface MarketMostActivesParams {
  by: MostActivesType;
  top: number;
}
