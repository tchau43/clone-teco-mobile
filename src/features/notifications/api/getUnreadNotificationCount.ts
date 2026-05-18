import APIManager from '@/managers/APIManager';
import type { UnreadCountResponse } from '../types';

export const getUnreadNotificationCount = async () =>
  APIManager.GET<UnreadCountResponse>('/api/v1/notifications/unread-count');
