export type OrderSide = 'buy' | 'sell';
export type OrderType = 'market' | 'limit';
export type OrderStatus = 'pending' | 'filled' | 'partial' | 'cancelled' | 'rejected';

export type OrderPreview = {
  symbol: string;
  side: OrderSide;
  type: OrderType;
  investmentType: 'amount' | 'shares';
  amount?: number;
  shares?: number;
  estimatedPrice: number;
  estimatedShares: number;
  estimatedTotal: number;
  fee: number;
  feePercent: number;
};

export type Order = {
  id: string;
  symbol: string;
  name: string;
  side: OrderSide;
  type: OrderType;
  status: OrderStatus;
  quantity: number;
  price: number;
  total: number;
  fee: number;
  filledQuantity: number;
  filledPrice: number;
  createdAt: string;
  updatedAt: string;
  executedAt?: string;
};
