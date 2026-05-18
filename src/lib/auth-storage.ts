import * as SecureStore from 'expo-secure-store';

const STORAGE_KEYS = {
  AUTH_TOKENS: 'auth_tokens',
} as const;

type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export const secureStorage = {
  setAuthTokens: async (
    accessToken: string,
    refreshToken: string
  ): Promise<void> => {
    try {
      const tokens: AuthTokens = { accessToken, refreshToken };
      await SecureStore.setItemAsync(
        STORAGE_KEYS.AUTH_TOKENS,
        JSON.stringify(tokens)
      );
    } catch (error) {
      throw error;
    }
  },

  getAuthTokens: async (): Promise<AuthTokens | null> => {
    try {
      const value = await SecureStore.getItemAsync(STORAGE_KEYS.AUTH_TOKENS);
      return value ? (JSON.parse(value) as AuthTokens) : null;
    } catch (error) {
      return null;
    }
  },

  deleteAuthTokens: async (): Promise<void> => {
    try {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.AUTH_TOKENS);
    } catch (error) {
      throw error;
    }
  },
};
