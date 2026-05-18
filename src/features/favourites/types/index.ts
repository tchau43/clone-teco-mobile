export type FavouriteStock = {
  id: string;
  ticker: string;
  name: string;
  value: number;
  changePercent: number;
  logoUrl?: string;
};


export type WatchlistAsset = {
  id: string;
  class: string;
  exchange: string;
  symbol: string;
  name: string;
  status: string;
  tradable: boolean;
  marginable: boolean;
  maintenance_margin_requirement: number;
  margin_requirement_long: string;
  margin_requirement_short: string;
  shortable: boolean;
  easy_to_borrow: boolean;
  fractionable: boolean;
  attributes: unknown;
};

export type WatchlistResponse = {
  id: string;
  account_id: string;
  created_at: string;
  updated_at: string;
  name: string;
  assets: WatchlistAsset[];
};

export type UpdateWatchlistBody = {
  symbols: string[];
};

export type UpdateWatchlistResponse = {
  watchlist: WatchlistResponse;
};

// DELETE response returns the watchlist directly (not wrapped in `watchlist` key)
export type DeleteWatchlistSymbolResponse = WatchlistResponse;
