export enum AssetType {
  CASH = 'cash',
  STOCKS = 'stocks',
  ETFS = 'etfs',
}

export type Asset = {
  type: AssetType;
  name: string;
  value: number;
  formattedValue: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
};
