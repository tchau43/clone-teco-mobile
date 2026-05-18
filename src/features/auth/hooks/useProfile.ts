import { useQuery } from '@tanstack/react-query';

import { queryKeys, STALE } from '@/constants/cache';
import type { User } from '@/features/user/types';
import APIManager from '@/managers/APIManager';

import { getProfile } from '../api/getProfile';

export const useProfile = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: queryKeys.auth.profile(),
    queryFn: async (): Promise<User | null> => {
      const result = await getProfile();

      if (APIManager.isSucceed(result)) {
        return result.response?.data ?? null;
      }

      if (result.error?.response?.status === 401) {
        throw result.error;
      }

      return null;
    },
    staleTime: STALE.MINUTES.FIVE,
    retry: (failureCount, error: any) => {
      if (error?.response?.status === 401) {
        return false;
      }
      return failureCount < 2;
    },
    ...options,
  });
};

export const useCurrentUser = useProfile;
