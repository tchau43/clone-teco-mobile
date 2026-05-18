import type { AxiosRequestConfig } from 'axios';
import type MockAdapter from 'axios-mock-adapter';

export type HandlerRegistrar = (mock: MockAdapter) => void;

export interface MockResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export type DynamicMockResponse<T = unknown> = (
  config: AxiosRequestConfig
) =>
  | [number, MockResponse<T>]
  | [number, MockResponse<T>, Record<string, string>];

export interface HandlerOptions {
  delay?: number;
  logging?: boolean;
  validator?: (config: AxiosRequestConfig) => boolean;
}
