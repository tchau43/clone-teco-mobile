import type MockAdapter from 'axios-mock-adapter';

import type { Portfolio } from '@/features/portfolio/types/portfolio';

import { mockState } from '../data/state';
import { portfolioFactory } from '../factories/portfolio.factory';
import { successResponse, CommonErrors } from '../utils/response-helpers';

export function registerPortfolioHandlers(mock: MockAdapter): void {
  mock.onGet(/\/api\/portfolios$/).reply(() => {
    if (mockState.portfolios.length === 0) {
      mockState.portfolios = [
        portfolioFactory.generateOne({ name: 'Main Portfolio' }),
      ];
    }

    return [
      200,
      successResponse<Portfolio[]>(mockState.portfolios as Portfolio[]),
    ];
  });

  mock.onGet(/\/api\/portfolios\/[\w-]+$/).reply(config => {
    const id = config.url?.split('/').pop();

    const portfolio = (mockState.portfolios as Portfolio[]).find(
      p => p.id === id
    );
    if (!portfolio) {
      const newPortfolio = portfolioFactory.generateOne({ id });
      mockState.portfolios.push(newPortfolio);
      return [200, successResponse<Portfolio>(newPortfolio)];
    }

    return [200, successResponse<Portfolio>(portfolio)];
  });

  mock.onGet(/\/api\/portfolios\/[\w-]+\/holdings/).reply(config => {
    const pathParts = config.url?.split('/') ?? [];
    const id = pathParts[pathParts.indexOf('portfolios') + 1];

    const portfolio = (mockState.portfolios as Portfolio[]).find(
      p => p.id === id
    );
    if (!portfolio) return CommonErrors.notFound('Portfolio');

    return [200, successResponse(portfolio.holdings)];
  });

  mock.onPost(/\/api\/portfolios$/).reply(config => {
    try {
      const body = JSON.parse(config.data);
      const newPortfolio = portfolioFactory.generateOne({
        name: body.name ?? 'New Portfolio',
        holdings: [],
        cashBalance: body.initialDeposit ?? 0,
      });

      mockState.portfolios.push(newPortfolio);

      return [201, successResponse<Portfolio>(newPortfolio)];
    } catch (error) {
      if (__DEV__) console.error('[Mock] Create portfolio error:', error);
      return CommonErrors.validation('Invalid request body');
    }
  });

  if (__DEV__) {
    console.log('[Mock] Portfolio handlers registered (4 endpoints)');
  }
}
