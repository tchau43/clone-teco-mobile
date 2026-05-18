import APIManager from '@/managers/APIManager';

export const deleteNotification = (id: string) =>
  APIManager.DELETE<void>(`/api/v1/notifications/${id}`);
