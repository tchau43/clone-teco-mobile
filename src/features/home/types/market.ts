export type MostActiveItem = {
  symbol: string;
  volume: number;
  tradeCount: number;
};

export type SnapshotBar = {
  symbol: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  timestamp: string;
  tradeCount: number;
  vwap: number;
};

export type SnapshotTrade = {
  symbol: string;
  price: number;
  size: number;
  timestamp: string;
  tradeId: number;
  exchange: string;
};

export type SnapshotQuote = {
  symbol: string;
  askPrice: number;
  askSize: number;
  bidPrice: number;
  bidSize: number;
  timestamp: string;
};

export type SymbolSnapshot = {
  symbol: string;
  latestTrade: SnapshotTrade;
  latestQuote: SnapshotQuote;
  minuteBar: SnapshotBar;
  dailyBar: SnapshotBar;
  previousDailyBar: SnapshotBar;
};

export type SnapshotsResponse = Record<string, SymbolSnapshot>;

export type SymbolPriceData = {
  symbol: string;
  price: number;
  changePercent: number;
};

export type MostActivesResponse = {
  mostActives: MostActiveItem[];
};

export type MostActivesFilterBy = 'volume' | 'trades';

export type MostActivesParams = {
  by?: MostActivesFilterBy;
  top?: number;
};
