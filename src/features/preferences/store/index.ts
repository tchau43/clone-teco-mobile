import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { secureStorage } from '@/lib/secure-storage';
import { activateLocale } from '@/locale/i18n';
import { AppLanguage, DEFAULT_APP_LANGUAGE } from '@/locale/languages';

type PreferencesState = {
  language: AppLanguage;
  isLoading: boolean;
};

type PreferencesActions = {
  setLanguage: (language: AppLanguage) => void;
  setLoading: (loading: boolean) => void;
};

export const usePreferencesStore = create<
  PreferencesState & PreferencesActions
>()(
  persist(
    set => ({
      language: DEFAULT_APP_LANGUAGE,
      isLoading: true,

      setLanguage: (language: AppLanguage) => {
        activateLocale(language);
        set({ language });
      },

      setLoading: (loading: boolean) => set({ isLoading: loading }),
    }),
    {
      name: 'preferences-storage',
      storage: createJSONStorage(() => secureStorage),
      partialize: state => ({
        language: state.language,
      }),
      onRehydrateStorage: () => state => {
        if (state) {
          activateLocale(state.language);
          state.setLoading(false);
        }
      },
    }
  )
);
