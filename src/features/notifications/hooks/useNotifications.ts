import { useInfiniteQuery } from '@tanstack/react-query';

import APIManager from '@/managers/APIManager';

import { getNotifications } from '../api/getNotifications';
import type { NotificationsParams } from '../types';

const NOTIFICATIONS_QUERY_KEY = 'notifications';
const DEFAULT_LIMIT = 20;

export function useNotifications(params?: Omit<NotificationsParams, 'cursor'>) {
  return useInfiniteQuery({
    queryKey: [NOTIFICATIONS_QUERY_KEY, params],
    queryFn: async ({ pageParam }) => {
      const result = await getNotifications({
        ...params,
        cursor: pageParam as string | undefined,
        limit: params?.limit ?? DEFAULT_LIMIT,
      });

      if (!APIManager.isSucceed(result)) {
        throw new Error('Failed to fetch notifications');
      }

      return result.response!.data!;
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: lastPage =>
      lastPage.hasMore ? lastPage.notifications.at(-1)?.id : undefined,
  });
}
