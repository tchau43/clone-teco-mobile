import type MockAdapter from 'axios-mock-adapter';

import type { Order, OrderPreview } from '@/features/market/types/order';

import { mockState } from '../data/state';
import { orderFactory } from '../factories/order.factory';
import { successResponse, CommonErrors } from '../utils/response-helpers';

export function registerOrderHandlers(mock: MockAdapter): void {
  mock.onPost(/\/api\/orders\/preview$/).reply(config => {
    try {
      const body = JSON.parse(config.data);

      if (!body.symbol) return CommonErrors.validation('Symbol is required');

      const preview = orderFactory.generatePreview({
        symbol: body.symbol,
        side: body.side ?? 'buy',
        type: body.type ?? 'market',
        investmentType: body.investmentType ?? 'amount',
        amount: body.amount,
        shares: body.shares,
      });

      return [200, successResponse<OrderPreview>(preview)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Order preview error:', error);
      return CommonErrors.validation('Invalid preview request');
    }
  });

  mock.onPost(/\/api\/orders\/review$/).reply(config => {
    try {
      const body = JSON.parse(config.data);

      if (!body.symbol) return CommonErrors.validation('Symbol is required');

      const preview = orderFactory.generatePreview({
        symbol: body.symbol,
        side: body.side ?? 'buy',
        type: body.type ?? 'market',
        investmentType: body.investmentType ?? 'amount',
        amount: body.amount,
        shares: body.shares,
      });

      return [
        200,
        successResponse({
          ...preview,
          reviewId: `review-${Date.now()}`,
          expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
          termsAccepted: false,
        }),
      ];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Order review error:', error);
      return CommonErrors.validation('Invalid review request');
    }
  });

  mock.onPost(/\/api\/orders$/).reply(config => {
    try {
      const body = JSON.parse(config.data);

      if (!body.symbol || (body.amount == null && body.shares == null)) {
        return CommonErrors.validation(
          'Symbol and amount or shares are required'
        );
      }

      if (
        (body.amount != null && body.amount <= 0) ||
        (body.shares != null && body.shares <= 0)
      ) {
        return CommonErrors.validation('Amount or shares must be positive');
      }

      const preview = orderFactory.generatePreview({
        symbol: body.symbol,
        side: body.side ?? 'buy',
        type: body.type ?? 'market',
        investmentType: body.investmentType ?? 'amount',
        amount: body.amount,
        shares: body.shares,
      });

      let order = orderFactory.createFromPreview(preview);

      if (order.type === 'market') {
        order = orderFactory.executeOrder(order);

        if (order.status === 'filled') {
          mockState.kyc.onboardingStatus.firstInvestmentMade = true;
        }
      }

      mockState.orders.push(order);

      return [201, successResponse<Order>(order)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Order execution error:', error);
      return CommonErrors.validation('Order execution failed');
    }
  });

  mock.onGet(/\/api\/orders$/).reply(config => {
    const statusFilter = config.params?.status as string | undefined;
    const symbolFilter = config.params?.symbol as string | undefined;
    const limit = Number(config.params?.limit) || 20;

    let orders: Order[] = [...mockState.orders];

    if (statusFilter) {
      orders = orders.filter(o => o.status === statusFilter);
    }

    if (symbolFilter) {
      orders = orders.filter(o => o.symbol === symbolFilter);
    }

    orders.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return [200, successResponse<Order[]>(orders.slice(0, limit))];
  });

  mock.onGet(/\/api\/orders\/[\w-]+$/).reply(config => {
    const id = config.url?.split('/').pop();

    const order = mockState.orders.find(o => o.id === id);
    if (!order) return CommonErrors.notFound('Order');

    return [200, successResponse<Order>(order)];
  });

  mock.onDelete(/\/api\/orders\/[\w-]+$/).reply(config => {
    const id = config.url?.split('/').pop();

    const index = mockState.orders.findIndex(o => o.id === id);
    if (index === -1) return CommonErrors.notFound('Order');

    const order = mockState.orders[index];
    if (order.status !== 'pending') {
      return CommonErrors.validation('Only pending orders can be cancelled');
    }

    mockState.orders[index] = {
      ...order,
      status: 'cancelled',
      updatedAt: new Date().toISOString(),
    };

    return [200, successResponse({ cancelled: true })];
  });

  if (__DEV__) {
    console.log('[Mock] Order handlers registered (6 endpoints)');
  }
}
