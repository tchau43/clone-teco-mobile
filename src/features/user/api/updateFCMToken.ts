import APIManager from '@/managers/APIManager';

export const updateFCMToken = async (token: string) =>
  APIManager.PUT<void>('/api/v1/users/fcm-token', {
    token,
  });
