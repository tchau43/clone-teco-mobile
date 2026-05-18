import APIManager from '@/managers/APIManager';

import type { UnreadCountResponse } from '../types';

export const markNotificationAsRead = async (id: string) =>
  APIManager.PATCH<UnreadCountResponse>(`/api/v1/notifications/${id}`);
