import { useMutation } from '@tanstack/react-query';

import APIManager from '@/managers/APIManager';

import { register } from '../api/register';
import type { RegisterInput, RegisterResponse } from '../types';

export const useRegister = () => {
  return useMutation({
    mutationFn: async (userData: RegisterInput): Promise<RegisterResponse> => {
      const { response, error } = await register(userData);

      if (error || !APIManager.isSucceed({ response, error })) {
        throw APIManager.mapResponseToError(error!);
      }

      return response!.data!;
    },
    retry: (failureCount, error) => {
      return APIManager.isNetworkError(error) && failureCount < 1;
    },
  });
};
