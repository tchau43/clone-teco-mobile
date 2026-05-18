import { useRouter } from 'expo-router';
import React, { useCallback } from 'react';

import AnimatedSplashScreen from '@/components/splash/AnimatedSplashScreen';
import {
  useAuthStore,
  useIsAuthenticated,
} from '@/features/auth/store/authStore';

export default function SplashScreen() {
  const router = useRouter();
  const isAuthenticated = useIsAuthenticated();
  const { isLoading, user } = useAuthStore();

  const handleAnimationComplete = useCallback(() => {
    if (!isAuthenticated) {
      router.replace('/(auth)/sign-in');
      return;
    }

    if (user) {
      const kycStatus = user.kycStatus ?? 'approved';
      if (kycStatus === 'incomplete' || kycStatus === 'pending') {
        router.replace('/(auth)/(kyc)/intro/customer');
      } else if (kycStatus === 'approved') {
        router.replace('/(protected)/(tabs)' as any);
      } else {
        router.replace('/(auth)/sign-in');
      }
    }
  }, [isAuthenticated, user, router]);

  return (
    <AnimatedSplashScreen
      showAuthOptions={!isAuthenticated && !isLoading}
      duration={3000}
      isLoading={isLoading}
      onAnimationComplete={handleAnimationComplete}
    />
  );
}
