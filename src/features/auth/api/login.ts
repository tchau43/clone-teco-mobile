import APIManager from '@/managers/APIManager';

import type { LoginInput, LoginResponse } from '../types';

export const login = async (
  credentials: LoginInput
): Promise<LoginResponse> => {
  const { response, error } = await APIManager.POST<LoginResponse>(
    '/api/v1/auth/email/login',
    credentials
  );

  if (error || !APIManager.isSucceed({ response, error })) {
    throw APIManager.mapResponseToError(error!);
  }

  return response!.data!;
};
