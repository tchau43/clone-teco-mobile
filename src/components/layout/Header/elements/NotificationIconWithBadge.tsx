import Feather from '@expo/vector-icons/Feather';
import { router } from 'expo-router';
import React from 'react';

import { Box } from '@/components/common/Layout';
import {
  NotificationBadge,
  useNotificationStore,
} from '@/features/notifications';

import HeaderIconButton from './HeaderIconButton';

const ICON_SIZE = 20;

const NotificationIconWithBadge: React.FC = () => {
  const unreadCount = useNotificationStore(state => state.unreadCount);

  const handlePress = () => {
    router.push('/(protected)/notifications');
  };

  return (
    <Box position="relative">
      <HeaderIconButton
        icon={<Feather name="bell" size={ICON_SIZE} color="black" />}
        onPress={handlePress}
      />
      <NotificationBadge count={unreadCount} />
    </Box>
  );
};

export default NotificationIconWithBadge;
