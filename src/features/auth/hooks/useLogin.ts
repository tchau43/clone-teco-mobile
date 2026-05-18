import { useMutation } from '@tanstack/react-query';

import APIManager from '@/managers/APIManager';
import { MutationConfig } from '@/types/api';

import { login } from '../api/login';
import { useAuthStore } from '../store/authStore';

type UseLoginOptions = {
  mutationConfig?: MutationConfig<typeof login>;
};

export const useLogin = ({ mutationConfig }: UseLoginOptions = {}) => {
  const { setTokens, setUser } = useAuthStore();

  return useMutation({
    mutationFn: login,
    retry: (failureCount, error) => {
      return APIManager.isNetworkError(error) && failureCount < 1;
    },
    onSuccess: async data => {
      await setTokens(data.token, data.refreshToken);
      setUser(data.user);
    },
  });
};
