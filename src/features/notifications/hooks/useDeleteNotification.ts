import { useMutation, useQueryClient } from '@tanstack/react-query';

import APIManager from '@/managers/APIManager';

import { deleteNotification } from '../api/deleteNotification';
import { useNotificationStore } from '../store/notificationStore';

export function useDeleteNotification() {
  const queryClient = useQueryClient();
  const removeNotification = useNotificationStore(
    state => state.removeNotification
  );

  return useMutation({
    mutationFn: (id: string) => deleteNotification(id),
    onSuccess: (result, id) => {
      if (!APIManager.isSucceed(result)) return;
      removeNotification(id);
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}
