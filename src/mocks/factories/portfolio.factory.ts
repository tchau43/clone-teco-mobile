import { faker } from '@faker-js/faker';

import type {
  Portfolio,
  PortfolioHolding,
} from '@/features/portfolio/types/portfolio';

import { BaseFactory } from './base.factory';
import { stockFactory } from './stock.factory';

class PortfolioFactory extends BaseFactory<Portfolio> {
  generateHolding(overrides?: Partial<PortfolioHolding>): PortfolioHolding {
    const quote = stockFactory.generateOne();
    const quantity = faker.number.int({ min: 1, max: 500 });
    const avgCost = stockFactory.generatePrice(quote.price, 0.15);
    const currentPrice = quote.price;
    const totalCost = quantity * avgCost;
    const totalValue = quantity * currentPrice;
    const profitLoss = totalValue - totalCost;
    const profitLossPercent = (profitLoss / totalCost) * 100;

    return {
      id: overrides?.id ?? this.generateId(),
      symbol: overrides?.symbol ?? quote.symbol,
      name: overrides?.name ?? quote.name,
      quantity: overrides?.quantity ?? quantity,
      avgCost: overrides?.avgCost ?? Number(avgCost.toFixed(2)),
      currentPrice: overrides?.currentPrice ?? Number(currentPrice.toFixed(2)),
      totalValue: overrides?.totalValue ?? Number(totalValue.toFixed(2)),
      totalCost: overrides?.totalCost ?? Number(totalCost.toFixed(2)),
      profitLoss: overrides?.profitLoss ?? Number(profitLoss.toFixed(2)),
      profitLossPercent:
        overrides?.profitLossPercent ?? Number(profitLossPercent.toFixed(2)),
    };
  }

  generateOne(overrides?: Partial<Portfolio>): Portfolio {
    const holdings =
      overrides?.holdings ??
      Array.from({ length: faker.number.int({ min: 3, max: 8 }) }, () =>
        this.generateHolding()
      );
    const cashBalance =
      overrides?.cashBalance ??
      faker.number.float({ min: 1000, max: 50000, fractionDigits: 2 });

    const totalValue =
      holdings.reduce((sum, h) => sum + h.totalValue, 0) + cashBalance;
    const totalCost = holdings.reduce((sum, h) => sum + h.totalCost, 0);
    const profitLoss = totalValue - totalCost - cashBalance;
    const profitLossPercent =
      totalCost > 0 ? (profitLoss / totalCost) * 100 : 0;

    return {
      id: overrides?.id ?? this.generateId(),
      name:
        overrides?.name ??
        faker.helpers.arrayElement([
          'Main Portfolio',
          'Growth Fund',
          'Tech Stocks',
          'Dividend Portfolio',
        ]),
      totalValue: overrides?.totalValue ?? Number(totalValue.toFixed(2)),
      totalCost: overrides?.totalCost ?? Number(totalCost.toFixed(2)),
      profitLoss: overrides?.profitLoss ?? Number(profitLoss.toFixed(2)),
      profitLossPercent:
        overrides?.profitLossPercent ?? Number(profitLossPercent.toFixed(2)),
      holdings,
      cashBalance,
      createdAt: overrides?.createdAt ?? this.generateTimestamp({ days: -365 }),
      updatedAt: overrides?.updatedAt ?? this.generateTimestamp({ days: -1 }),
    };
  }
}

export const portfolioFactory = new PortfolioFactory();
