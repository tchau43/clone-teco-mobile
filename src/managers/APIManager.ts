import type {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosRequestHeaders,
  CancelToken,
  Method,
} from 'axios';
import axios, { isAxiosError } from 'axios';
import { isEmpty, isNil, startsWith } from 'lodash';

import type { useAuthStore } from '@/features/auth/store/authStore';
import type {
  ApiEnvelope,
  APIGenericResponse,
  RefreshTokenResponse,
} from '@/types/api';

interface QueuedRequest {
  resolve: (token: string | null) => void;
  reject: (error: Error) => void;
}

type ExtendedAxiosRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _skipAuthRefresh?: boolean;
};

export type AppError =
  | {
      type: 'API';
      code: string;
      message: string;
      statusCode?: number;
    }
  | {
      type: 'NETWORK';
      message: string;
    }
  | {
      type: 'UNKNOWN';
      message: string;
      originalError?: unknown;
    };

export const COMMON_ERROR_CODES = {
  TOO_MANY_ATTEMPTS: 'TOO_MANY_ATTEMPTS',
  NETWORK_ERROR: 'NETWORK_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  HTTP_ERROR: 'HTTP_ERROR',
} as const;

class APIManager {
  private _baseURL: string;
  private _accessToken?: string | null;
  private _refreshToken?: string | null;
  private _authStore?: typeof useAuthStore;
  private _axios: AxiosInstance;
  private _isRefreshingToken = false;
  private _queuedRequests: QueuedRequest[] = [];
  private _requestControllers: Map<string, AbortController> = new Map();

  constructor(baseUrl: string) {
    this._baseURL = baseUrl;
    this._axios = axios.create();

    this._setupInterceptors();
  }

  _parseMetaCode = (code?: string): number => {
    if (!code) return Infinity;

    const parsed = parseInt(code, 10);
    return isNaN(parsed) ? Infinity : parsed;
  };

  updateStore = (store: typeof useAuthStore) => {
    if (!store || this._authStore === store) {
      return;
    }

    this._authStore = store;
    const state = store.getState();
    this._accessToken = state.accessToken;
    this._refreshToken = state.refreshToken;

    this._subscribeToken();
  };

  setTokens = (accessToken?: string, refreshToken?: string) => {
    this._accessToken = accessToken;
    this._refreshToken = refreshToken;
  };

  signOut = () => {
    this._accessToken = undefined;
    this._refreshToken = undefined;
    this._isRefreshingToken = false;
    this._queuedRequests = [];
  };

  getAxiosInstance = (): AxiosInstance => {
    return this._axios;
  };

  isAuthenticated = () => {
    return !isEmpty(this._accessToken);
  };

  isError = <T>(response?: APIGenericResponse<T>): boolean => {
    if (!response || response.error) return true;
    if (!response.response?.meta) return true;
    return this._parseMetaCode(response.response.meta.code) >= 1000;
  };

  isSucceed = <T>(response?: APIGenericResponse<T>): boolean => {
    if (!response || response.error) return false;
    if (!response.response?.meta) return false;
    return this._parseMetaCode(response.response.meta.code) < 1000;
  };

  parseErrorMessage = ({
    error,
    response,
    defaultMessage = 'An error occurred, please try again later',
  }: {
    error?: AxiosError;
    response?: ApiEnvelope<unknown>;
    defaultMessage?: string;
  }): string => {
    if (!isNil(error)) {
      const errorData = error.response?.data as
        | ApiEnvelope<unknown>
        | undefined;

      if (errorData?.meta?.message) return errorData.meta.message;
    }

    if (!isNil(response) && response.meta?.message)
      return response.meta.message;

    return defaultMessage;
  };

  getErrorType = (error?: AxiosError): string | null => {
    if (!isNil(error)) {
      const errorData = error.response?.data as
        | ApiEnvelope<unknown>
        | undefined;

      if (errorData?.meta?.type) return errorData.meta.type;
    }

    return null;
  };

  createApiError = (
    code: string,
    message: string,
    statusCode?: number
  ): AppError => ({
    type: 'API',
    code,
    message,
    statusCode,
  });

  createNetworkError = (message: string): AppError => ({
    type: 'NETWORK',
    message,
  });

  createUnknownError = (
    message: string,
    originalError?: unknown
  ): AppError => ({
    type: 'UNKNOWN',
    message,
    originalError,
  });

  isAppError = (error: unknown): error is AppError => {
    return (
      typeof error === 'object' &&
      error !== null &&
      'type' in error &&
      ((error as AppError).type === 'API' ||
        (error as AppError).type === 'NETWORK' ||
        (error as AppError).type === 'UNKNOWN')
    );
  };

  isApiError = (
    error: AppError
  ): error is Extract<AppError, { type: 'API' }> => {
    return error.type === 'API';
  };

  isNetworkError = (
    error: unknown
  ): error is Extract<AppError, { type: 'NETWORK' }> => {
    return this.isAppError(error) && error.type === 'NETWORK';
  };

  mapResponseToError = (error: AxiosError): AppError => {
    console.log(error.response?.data);

    if (error && isAxiosError(error) && !error.response)
      return this.createNetworkError(error.message || 'Network error occurred');

    const responseData = error.response?.data as
      | ApiEnvelope<unknown>
      | undefined;

    if (responseData?.meta) {
      const errorType = this.getErrorType(error);

      const errorCode =
        errorType || responseData.meta.type || COMMON_ERROR_CODES.UNKNOWN_ERROR;
      const message = responseData.meta.message || 'An error occurred';
      const statusCode = error?.response?.status;

      return this.createApiError(errorCode, message, statusCode);
    }

    if (error && isAxiosError(error)) {
      const statusCode = error.response?.status;
      const message = error.message || 'API request failed';

      return this.createApiError(
        COMMON_ERROR_CODES.HTTP_ERROR,
        message,
        statusCode
      );
    }

    return this.createUnknownError('An unexpected error occurred', error);
  };

  GET = async <T>(
    path: string,
    params?: Record<string, unknown>,
    cancelToken?: CancelToken
  ): Promise<APIGenericResponse<T>> => {
    return await this.request<T>(
      'GET',
      path,
      undefined,
      params,
      null,
      cancelToken
    );
  };

  POST = async <T>(
    path: string,
    data?: unknown,
    cancelToken?: CancelToken
  ): Promise<APIGenericResponse<T>> => {
    return await this.request<T>(
      'POST',
      path,
      undefined,
      undefined,
      data,
      cancelToken
    );
  };

  PUT = async <T>(
    path: string,
    data?: unknown,
    cancelToken?: CancelToken
  ): Promise<APIGenericResponse<T>> => {
    return await this.request<T>(
      'PUT',
      path,
      undefined,
      undefined,
      data,
      cancelToken
    );
  };

  PATCH = async <T>(
    path: string,
    data?: unknown,
    cancelToken?: CancelToken
  ): Promise<APIGenericResponse<T>> => {
    return await this.request<T>(
      'PATCH',
      path,
      undefined,
      undefined,
      data,
      cancelToken
    );
  };

  DELETE = async <T>(
    path: string,
    data?: unknown,
    cancelToken?: CancelToken
  ): Promise<APIGenericResponse<T>> => {
    return await this.request<T>(
      'DELETE',
      path,
      undefined,
      undefined,
      data,
      cancelToken
    );
  };

  request = async <T>(
    method: Method,
    path: string,
    headers?: AxiosRequestHeaders,
    params?: Record<string, unknown>,
    data?: unknown,
    cancelToken?: CancelToken
  ): Promise<APIGenericResponse<T>> => {
    const requestId = this._generateRequestId(method, path);
    const abortController = new AbortController();

    try {
      this._requestControllers.set(requestId, abortController);

      const url = startsWith(path, 'http') ? path : `${this._baseURL}${path}`;

      const requestHeaders = (headers || {}) as AxiosRequestHeaders;

      if (this._accessToken && !requestHeaders.Authorization) {
        requestHeaders.Authorization = `Bearer ${this._accessToken}`;
      }

      if (method !== 'GET' && !isNil(data)) {
        requestHeaders['Content-Type'] =
          data instanceof FormData
            ? 'multipart/form-data'
            : 'application/json;charset=UTF-8';
      }

      let requestData: unknown = data;
      if (method !== 'GET' && !isNil(data)) {
        requestData = data instanceof FormData ? data : JSON.stringify(data);
      }

      const rawResponse = await this._axios.request<ApiEnvelope<T>>({
        url,
        method,
        headers: requestHeaders,
        params,
        data: requestData,
        cancelToken,
        signal: abortController.signal,
      });

      return { response: rawResponse.data };
    } catch (error) {
      return { error: error as AxiosError };
    } finally {
      this._requestControllers.delete(requestId);
    }
  };

  _generateRequestId = (method: Method, path: string): string => {
    return `${method}-${path}-${Date.now()}-${Math.random()}`;
  };

  _refreshAccessToken = async (): Promise<RefreshTokenResponse | null> => {
    try {
      if (!this._refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await this._axios.post<
        ApiEnvelope<RefreshTokenResponse>
      >(
        `${this._baseURL}/api/v1/auth/refresh`,
        { refreshToken: this._refreshToken },
        {
          _skipAuthRefresh: true,
        } as ExtendedAxiosRequestConfig
      );

      const envelope = response.data;
      const code = this._parseMetaCode(envelope?.meta?.code);

      if (!envelope?.data) {
        throw new Error('Token refresh failed');
      }

      return envelope.data;
    } catch {
      return null;
    }
  };

  _processQueue = (error: Error | null, token: string | null = null) => {
    this._queuedRequests.forEach(request => {
      if (error) {
        request.reject(error);
      } else {
        request.resolve(token);
      }
    });

    this._queuedRequests = [];
  };

  _handleTokenRefreshSuccess = (
    tokens: RefreshTokenResponse,
    config: ExtendedAxiosRequestConfig
  ) => {
    this._accessToken = tokens.token;
    this._refreshToken = tokens.refreshToken;

    if (this._authStore) {
      this._authStore.getState().setTokens(tokens.token, tokens.refreshToken);
    }

    this._processQueue(null, tokens.token);

    config.headers.Authorization = `Bearer ${tokens.token}`;
    return this._axios(config);
  };

  _handleTokenRefreshFailure = (error: Error) => {
    this._processQueue(error, null);

    // if (this._authStore) {
    //   this._authStore.getState().logout();
    // }

    this.signOut();
  };

  _queueRequestWhileRefreshing = (config: ExtendedAxiosRequestConfig) => {
    return new Promise<string | null>((resolve, reject) => {
      this._queuedRequests.push({ resolve, reject });
    })
      .then(token => {
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return this._axios(config);
      })
      .catch(err => Promise.reject(err));
  };

  _attemptTokenRefresh = async (
    config: ExtendedAxiosRequestConfig,
    originalError: AxiosError
  ) => {
    this._isRefreshingToken = true;

    try {
      const response = await this._refreshAccessToken();

      if (!response) {
        throw new Error('Token refresh failed');
      }

      return await this._handleTokenRefreshSuccess(response, config);
    } catch (error) {
      this._handleTokenRefreshFailure(error as Error);

      return Promise.reject(originalError);
    } finally {
      this._isRefreshingToken = false;
    }
  };

  _setupInterceptors = () => {
    this._setupRequestInterceptor();
    this._setupResponseInterceptor();
  };

  _setupRequestInterceptor = () => {
    this._axios.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const customConfig = config as ExtendedAxiosRequestConfig;

        if (customConfig._skipAuthRefresh || customConfig._retry) {
          if (
            customConfig._retry &&
            this._accessToken &&
            !config.headers.Authorization
          )
            config.headers.Authorization = `Bearer ${this._accessToken}`;

          return config;
        }

        if (this._isRefreshingToken) {
          await new Promise<string | null>((resolve, reject) => {
            this._queuedRequests.push({ resolve, reject });
          }).catch(() => {});
        }

        if (this._accessToken && !config.headers.Authorization) {
          config.headers.Authorization = `Bearer ${this._accessToken}`;
        }

        return config;
      },
      error => Promise.reject(error)
    );
  };

  _setupResponseInterceptor = () => {
    this._axios.interceptors.response.use(
      response => response,
      async (error: AxiosError) => {
        const config = error.config as ExtendedAxiosRequestConfig | undefined;

        if (!config || config._skipAuthRefresh || config._retry) {
          return Promise.reject(error);
        }

        const responseData = error.response?.data as
          | ApiEnvelope<unknown>
          | undefined;
        const isTokenExpired =
          responseData?.meta?.type === 'TOKEN_EXPIRED' &&
          responseData?.meta?.code === '1401';

        if (!isTokenExpired) {
          return Promise.reject(error);
        }

        config._retry = true;

        if (this._isRefreshingToken) {
          return this._queueRequestWhileRefreshing(config);
        }

        return this._attemptTokenRefresh(config, error);
      }
    );
  };

  _handleStateChange = () => {
    const state = this._authStore?.getState();
    this._accessToken = state?.accessToken;
    this._refreshToken = state?.refreshToken;
  };

  _subscribeToken = () => {
    this._authStore?.subscribe(this._handleStateChange.bind(this));
  };
}

export default new APIManager(process.env.EXPO_PUBLIC_API_URL as string);
