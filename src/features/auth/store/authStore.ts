import { create } from 'zustand';

import { User } from '@/features/user/types';
import { secureStorage } from '@/lib/auth-storage';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isLoading: boolean;

  setTokens: (accessToken: string, refreshToken: string) => Promise<void>;
  setAccessToken: (accessToken: string) => void;
  setUser: (user: User) => void;
  loadTokens: () => Promise<void>;
  logout: () => Promise<void>;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>(set => ({
  accessToken: null,
  refreshToken: null,
  user: null,
  isLoading: false,

  setTokens: async (accessToken: string, refreshToken: string) => {
    try {
      await secureStorage.setAuthTokens(accessToken, refreshToken);
      set({
        accessToken,
        refreshToken,
      });
    } catch (error) {
      console.error('[AuthStore] Failed to set tokens:', error);
      throw error;
    }
  },
  setAccessToken: (accessToken: string) => {
    set({ accessToken });
  },
  setUser: (user: User) => {
    set({ user });
  },
  loadTokens: async () => {
    try {
      const tokens = await secureStorage.getAuthTokens();

      if (tokens) {
        set({
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        });
        return;
      }

      set({
        accessToken: null,
        refreshToken: null,
      });
    } catch (error) {
      console.error('[AuthStore] Failed to load tokens:', error);
      set({
        accessToken: null,
        refreshToken: null,
      });
    }
  },

  logout: async () => {
    try {
      try {
        const { authApi } = await import('../api');
        await authApi.logout();
      } catch (backendError) {
        console.warn('[AuthStore] Backend logout failed:', backendError);
      }

      await secureStorage.deleteAuthTokens();

      set({
        accessToken: null,
        refreshToken: null,
        user: null,
        isLoading: false,
      });
    } catch (error) {
      console.error('[AuthStore] Failed to logout:', error);
      throw error;
    }
  },

  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },
}));

export const useIsAuthenticated = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  return !!accessToken;
};

export const authSelectors = {
  getAccessToken: () => useAuthStore.getState().accessToken,

  isAuthenticated: () => !!useAuthStore.getState().accessToken,

  getUser: () => useAuthStore.getState().user,

  getRefreshToken: () => useAuthStore.getState().refreshToken,
};
