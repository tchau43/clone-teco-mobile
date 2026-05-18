import APIManager from '@/managers/APIManager';
import type { NotificationsParams, NotificationsResponse } from '../types';

export const getNotifications = (params?: NotificationsParams) =>
  APIManager.GET<NotificationsResponse>('/api/v1/notifications', params);
