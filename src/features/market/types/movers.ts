export interface MoverItem {
  symbol: string;
  price: number;
  change: number;
  percentChange: number;
}

export interface MarketMoversData {
  gainers: MoverItem[];
  losers: MoverItem[];
}

export interface MarketMoversResponse {
  meta: {
    code: string;
    type: string;
    message: string;
    extra_meta: Record<string, unknown>;
  };
  data: MarketMoversData;
}

export type MarketType = 'crypto' | 'stock' | 'etf';

export interface GetMarketMoversParams {
  marketType: MarketType;
  top?: number;
}
