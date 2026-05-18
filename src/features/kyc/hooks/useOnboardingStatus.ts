import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

import { fetchOnboardingStatus } from '../api/onboarding';
import { useKYCStore } from '../store';

export function useOnboardingStatus() {
  const syncStatus = useKYCStore(state => state.syncOnboardingStatus);

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['user', 'onboarding-status'],
    queryFn: fetchOnboardingStatus,
    staleTime: 1000 * 60 * 5,
    retry: 2,
  });

  useEffect(() => {
    if (data) {
      syncStatus(data);
    }
  }, [data, syncStatus]);

  return {
    isLoading,
    error,
    refetch,
  };
}
