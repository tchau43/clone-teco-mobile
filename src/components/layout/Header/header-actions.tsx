import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import React from 'react';

import { NotificationBadge, useNotificationStore } from '@/features/notifications';

import type { HeaderAction } from './variants/TabHeader';

const ICON_SIZE = 20;

export const createFavoriteAction = (): HeaderAction => ({
  key: 'favorite',
  icon: <Ionicons name="heart-outline" size={ICON_SIZE} color="black" />,
  onPress: () => {
    router.push('/(protected)/favourites');
  },
});

export const createNotificationAction = (): HeaderAction => {
  const unreadCount = useNotificationStore.getState().unreadCount;

  return {
    key: 'notification',
    icon: <Feather name="bell" size={ICON_SIZE} color="black" />,
    onPress: () => {
      router.push('/(protected)/notifications');
    },
    badge: unreadCount > 0 ? <NotificationBadge count={unreadCount} /> : undefined,
  };
};

// Utilities for header actions
export const headerActions = {
  createFavoriteAction,
  createNotificationAction,
};

export default headerActions;
