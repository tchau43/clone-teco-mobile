import { faker } from '@faker-js/faker';

import type {
  Order,
  OrderPreview,
  OrderSide,
  OrderType,
} from '@/features/market/types/order';

import { BaseFactory } from './base.factory';
import { stockFactory } from './stock.factory';

const FEE_PERCENT = 0.001;

class OrderFactory extends BaseFactory<Order> {
  generatePreview(params: {
    symbol: string;
    side: OrderSide;
    type: OrderType;
    investmentType: 'amount' | 'shares';
    amount?: number;
    shares?: number;
  }): OrderPreview {
    const quote = stockFactory.generateQuote(params.symbol);
    const price = quote.price;

    let estimatedShares: number;
    let estimatedTotal: number;

    if (params.investmentType === 'amount' && params.amount) {
      estimatedShares = params.amount / price;
      estimatedTotal = params.amount;
    } else if (params.shares) {
      estimatedShares = params.shares;
      estimatedTotal = params.shares * price;
    } else {
      estimatedShares = 0;
      estimatedTotal = 0;
    }

    const fee = estimatedTotal * FEE_PERCENT;

    return {
      symbol: params.symbol,
      side: params.side,
      type: params.type,
      investmentType: params.investmentType,
      amount: params.amount,
      shares: params.shares,
      estimatedPrice: price,
      estimatedShares: Number(estimatedShares.toFixed(6)),
      estimatedTotal: Number(estimatedTotal.toFixed(2)),
      fee: Number(fee.toFixed(2)),
      feePercent: FEE_PERCENT * 100,
    };
  }

  generateOne(overrides?: Partial<Order>): Order {
    const symbol =
      overrides?.symbol ??
      faker.helpers.arrayElement(['AAPL', 'GOOGL', 'MSFT', 'AMZN']);
    const quote = stockFactory.generateQuote(symbol);

    const quantity =
      overrides?.quantity ?? faker.number.int({ min: 1, max: 100 });
    const price = overrides?.price ?? quote.price;
    const total = quantity * price;
    const fee = total * FEE_PERCENT;

    return {
      id: overrides?.id ?? this.generateId(),
      symbol,
      name: overrides?.name ?? quote.name,
      side:
        overrides?.side ?? faker.helpers.arrayElement(['buy', 'sell'] as const),
      type: overrides?.type ?? 'market',
      status: overrides?.status ?? 'filled',
      quantity,
      price,
      total: overrides?.total ?? Number(total.toFixed(2)),
      fee: overrides?.fee ?? Number(fee.toFixed(2)),
      filledQuantity: overrides?.filledQuantity ?? quantity,
      filledPrice: overrides?.filledPrice ?? price,
      createdAt: overrides?.createdAt ?? this.generateTimestamp({ days: -30 }),
      updatedAt: overrides?.updatedAt ?? this.generateTimestamp({ days: -1 }),
      executedAt: overrides?.executedAt ?? this.generateTimestamp({ days: -1 }),
    };
  }

  createFromPreview(preview: OrderPreview): Order {
    const quote = stockFactory.generateQuote(preview.symbol);
    const now = new Date().toISOString();

    return {
      id: this.generateId(),
      symbol: preview.symbol,
      name: quote.name,
      side: preview.side,
      type: preview.type,
      status: 'pending',
      quantity: preview.estimatedShares,
      price: preview.estimatedPrice,
      total: preview.estimatedTotal,
      fee: preview.fee,
      filledQuantity: 0,
      filledPrice: 0,
      createdAt: now,
      updatedAt: now,
    };
  }

  executeOrder(order: Order): Order {
    const slippage = 1 + faker.number.float({ min: -0.005, max: 0.005 });
    const executedPrice = Number((order.price * slippage).toFixed(2));
    const now = new Date().toISOString();

    return {
      ...order,
      status: 'filled',
      filledQuantity: order.quantity,
      filledPrice: executedPrice,
      total: Number((order.quantity * executedPrice).toFixed(2)),
      updatedAt: now,
      executedAt: now,
    };
  }
}

export const orderFactory = new OrderFactory();
