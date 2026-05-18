export type StockQuote = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  high52Week: number;
  low52Week: number;
};

export type PricePoint = {
  date: string;
  open: number;
  close: number;
  high: number;
  low: number;
  volume: number;
};

export type AssetBar = {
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

export type AssetBarsResponse = {
  historical: AssetBar[];
  current: AssetBar | null;
};

export type AssetBarsParams = {
  timeframe?: string;
  period?: string;
};

export type AssetEarning = {
  symbol: string;
  date: string;
  epsEstimate: number;
  epsActual: number;
  revenueEstimate: number;
  revenueActual: number;
  hour: string;
  quarter: number;
  year: number;
};

export type AssetEarningsResponse = {
  earnings: AssetEarning[];
};

export type AssetRecommendation = {
  symbol: string;
  date: string | null;
  strongBuy: number;
  buy: number;
  hold: number;
  sell: number;
  strongSell: number;
  period: string;
};

export type AssetRecommendationsResponse = {
  recommendations: AssetRecommendation[];
};

export type AssetProfile = {
  symbol: string;
  name: string;
  description: string;
  country: string;
  currency: string;
  exchange: string;
  industry: string;
  sector: string;
  logo: string;
  weburl: string;
  phone: string;
  marketCapitalization: number;
  shareOutstanding: number;
  ipoDate: string;
};

export type AssetProfileResponse = {
  profile: AssetProfile;
};

export type AssetCommunityStats = {
  bought: number;
  watchlisted: number;
  sold: number;
};

export type AssetCommunityResponse = {
  stats: AssetCommunityStats;
  friends: unknown[];
  relatedAssets: unknown[];
};
