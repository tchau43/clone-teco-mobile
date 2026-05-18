import 'react-native-reanimated';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { FloatingDevTools } from '@react-buoy/core';
import { ThemeProvider } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import FontLoader from '@/components/common/FontLoader';
import { ToastProvider } from '@/components/common/Toast';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useNotificationStore } from '@/features/notifications';
import { usePreferencesStore } from '@/features/preferences/store';
import { handleGlobalError } from '@/lib/error-handler';
import { queryClient } from '@/lib/react-query';
import { DEFAULT_LOCALE } from '@/locale/i18n';
import { I18nProvider } from '@/locale/i18nProvider';
import APIManager from '@/managers/APIManager';
import NotificationManager from '@/managers/NotificationManager';
import { AuthProvider } from '@/providers/AuthProvider';
import { lightTheme } from '@/theme';

if (__DEV__) require('@/mocks').initializeMocks();

APIManager.updateStore(useAuthStore);

NotificationManager.initialize();
NotificationManager.updateStore(useNotificationStore);

function RootNavigator() {
  return (
    <Stack screenOptions={{ headerShown: false }} initialRouteName="index">
      <Stack.Screen
        name="index"
        options={{ headerShown: false, animation: 'none' }}
      />
      <Stack.Screen
        name="splash-screen"
        options={{ headerShown: false, animation: 'none' }}
      />
      <Stack.Screen name="choose-language" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen
        name="(protected)"
        options={{ headerShown: false, animation: 'fade' }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const currentLanguage = usePreferencesStore(state => state.language);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ErrorBoundary onError={handleGlobalError}>
        <FontLoader>
          <QueryClientProvider client={queryClient}>
            <KeyboardProvider>
              <I18nProvider locale={currentLanguage || DEFAULT_LOCALE}>
                <ThemeProvider value={lightTheme}>
                  <BottomSheetModalProvider>
                    <AuthProvider>
                      <ToastProvider>
                        {process.env.NODE_ENV === 'development' && (
                          <FloatingDevTools
                            environment="local"
                            userRole="admin"
                          />
                        )}
                        <RootNavigator />
                        <StatusBar style="auto" />
                      </ToastProvider>
                    </AuthProvider>
                  </BottomSheetModalProvider>
                </ThemeProvider>
              </I18nProvider>
            </KeyboardProvider>
          </QueryClientProvider>
        </FontLoader>
      </ErrorBoundary>
    </GestureHandlerRootView>
  );
}
