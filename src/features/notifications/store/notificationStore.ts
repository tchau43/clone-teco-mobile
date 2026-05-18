import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import type { Notification, NotificationStore } from '../types';

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set, get) => ({
      notifications: [],
      unreadCount: 0,
      updatedAt: 0,

      addNotification: notification => {
        const newNotification: Notification = {
          ...notification,
          id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        };

        set(state => ({
          notifications: [newNotification, ...state.notifications],
          unreadCount: state.unreadCount + (newNotification.isRead ? 0 : 1),
        }));
      },
      updateUpdatedAt: () => {
        set({ updatedAt: Date.now() });
      },
      removeNotification: id => {
        set(state => {
          const notification = state.notifications.find(n => n.id === id);
          const unreadDecrement = notification && !notification.isRead ? 1 : 0;

          return {
            notifications: state.notifications.filter(n => n.id !== id),
            unreadCount: Math.max(0, state.unreadCount - unreadDecrement),
          };
        });
      },

      markAsRead: id => {
        set(state => {
          const notification = state.notifications.find(n => n.id === id);
          if (!notification || notification.isRead) return state;

          return {
            notifications: state.notifications.map(n =>
              n.id === id ? { ...n, isRead: true } : n
            ),
            unreadCount: Math.max(0, state.unreadCount - 1),
          };
        });
      },

      markAllAsRead: () => {
        set(state => ({
          notifications: state.notifications.map(n => ({ ...n, isRead: true })),
          unreadCount: 0,
        }));
      },

      clearAll: () => {
        set({ notifications: [], unreadCount: 0 });
      },

      setUnreadCount: count => {
        set({ unreadCount: count });
      },
    }),
    {
      name: 'notification-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
