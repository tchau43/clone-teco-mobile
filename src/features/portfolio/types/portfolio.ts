export type PortfolioHolding = {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  avgCost: number;
  currentPrice: number;
  totalValue: number;
  totalCost: number;
  profitLoss: number;
  profitLossPercent: number;
};

export type Portfolio = {
  id: string;
  name: string;
  totalValue: number;
  totalCost: number;
  profitLoss: number;
  profitLossPercent: number;
  holdings: PortfolioHolding[];
  cashBalance: number;
  createdAt: string;
  updatedAt: string;
};
