import APIManager from '@/managers/APIManager';

export const resetPasswordApi = (password: string, hash: string) =>
  APIManager.POST<null>('/v1/reset/password', { password, hash });
