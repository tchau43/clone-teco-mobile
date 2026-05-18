import { useMutation } from '@tanstack/react-query';

const FAKE_DELAY = 300;

export const useLogout = () => {
  return useMutation({
    mutationFn: async (): Promise<void> => {
      await new Promise(resolve => setTimeout(resolve, FAKE_DELAY));
    },
  });
};
