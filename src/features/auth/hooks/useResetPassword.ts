import { useMutation } from '@tanstack/react-query';

const FAKE_DELAY = 500;

export const useResetPassword = () => {
  return useMutation({
    mutationFn: async ({
      password: _password,
      hash: _hash,
    }: {
      password: string;
      hash: string;
    }): Promise<void> => {
      await new Promise(resolve => setTimeout(resolve, FAKE_DELAY));
    },
  });
};
