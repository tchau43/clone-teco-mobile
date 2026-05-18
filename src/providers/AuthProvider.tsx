import { useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';

import { useProfile } from '@/features/auth/hooks';
import {
  useAuthStore,
  useIsAuthenticated,
} from '@/features/auth/store/authStore';
import NotificationManager from '@/managers/NotificationManager';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const segments = useSegments();
  const isAuthenticated = useIsAuthenticated();
  const {
    user,
    isLoading: authLoading,
    loadTokens,
    setUser,
    setLoading,
    logout,
  } = useAuthStore();
  const [sessionInitialized, setSessionInitialized] = useState(false);

  const {
    data: profileData,
    isLoading: isProfileLoading,
    error: profileError,
  } = useProfile({
    enabled: isAuthenticated && !user && sessionInitialized,
  });

  useEffect(() => {
    const initializeSession = async () => {
      try {
        setLoading(true);
        await loadTokens();
      } catch (error) {
        console.error('[AuthProvider] Session init failed:', error);
      } finally {
        setLoading(false);
        setSessionInitialized(true);
      }
    };

    initializeSession();
  }, [loadTokens, setLoading]);

  useEffect(() => {
    NotificationManager.updateAuthStore(useAuthStore);
  }, []);

  useEffect(() => {
    if (isAuthenticated && user) {
      NotificationManager.initializeFCM();
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (profileData) {
      setUser(profileData);
    }
  }, [profileData, setUser]);

  useEffect(() => {
    if (profileError) {
      const axiosError = profileError as any;
      if (axiosError?.response?.status === 401) {
        logout();
      }
    }
  }, [profileError, logout]);

  const isLoading =
    authLoading ||
    !sessionInitialized ||
    (isAuthenticated && !user && isProfileLoading);

  useEffect(() => {
    if (!isLoading) {
      NotificationManager.start();
    }
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const inAuthGroup = segments[0] === '(auth)';
    const inProtectedGroup = segments[0] === '(protected)';
    if (segments[0] === 'splash-screen') {
      return;
    }

    if (!isAuthenticated && inProtectedGroup) {
      router.replace('/(auth)/sign-in');
      return;
    }

    if (isAuthenticated && user && inAuthGroup) {
      const kycStatus = user.kycStatus ?? 'approved';
      const inKycRoute = segments.some(seg => seg === '(kyc)');

      if (inKycRoute) {
        return;
      }

      if (kycStatus === 'incomplete' || kycStatus === 'pending') {
        router.replace('/(auth)/(kyc)/intro/customer');
      } else if (kycStatus === 'approved') {
        router.replace('/(protected)/(tabs)' as any);
      } else if (kycStatus === 'rejected') {
        router.replace('/(auth)/sign-in');
      }
    }
  }, [isAuthenticated, user, segments, isLoading, router]);

  return <>{children}</>;
}
