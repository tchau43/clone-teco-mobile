import MockAdapter from 'axios-mock-adapter';

import APIManager from '@/managers/APIManager';

import { mockConfig } from './config';
import { registerAllHandlers } from './handlers';

let mockInstance: MockAdapter | null = null;
let isInitialized = false;

export function initializeMocks(): MockAdapter | null {
  if (!__DEV__) {
    console.warn('[Mock] Mocking is disabled in production builds');
    return null;
  }

  if (isInitialized) {
    console.warn('[Mock] Already initialized, returning existing instance');
    return mockInstance;
  }

  if (!mockConfig.enabled) {
    console.log('[Mock] API mocking disabled via EXPO_PUBLIC_USE_MOCK_API');
    return null;
  }

  try {
    const axiosInstance = APIManager.getAxiosInstance();
    mockInstance = new MockAdapter(axiosInstance, {
      delayResponse: mockConfig.delay,
      onNoMatch: mockConfig.onNoMatch,
    });

    registerAllHandlers(mockInstance);

    isInitialized = true;
    console.log(`[Mock] ✓ API mocking enabled (delay: ${mockConfig.delay}ms)`);
    return mockInstance;
  } catch (error) {
    console.error('[Mock] Failed to initialize:', error);
    return null;
  }
}

export function getMockInstance(): MockAdapter | null {
  return mockInstance;
}

export function resetMocks(): void {
  mockInstance?.reset();
}

export function restoreMocks(): void {
  if (mockInstance) {
    mockInstance.restore();
    mockInstance = null;
    isInitialized = false;
    console.log('[Mock] API mocking restored');
  }
}
