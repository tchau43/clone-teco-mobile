import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import React from 'react';

import Box from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

import HeaderIconButton from './elements/HeaderIconButton';
import NotificationIconWithBadge from './elements/NotificationIconWithBadge';
import { TabHeader } from './index';

const ICON_SIZE = 20;

const Header = () => {
  const handleAvatarPress = () => {};

  const handleFavoritePress = () => {
    router.push('/(protected)/favourites');
  };

  const rightContent = (
    <Box flexDirection="row" alignItems="center" gap={Spacing.GAP}>
      {/* Favorite icon with white background */}
      <HeaderIconButton
        icon={<Ionicons name="heart-outline" size={ICON_SIZE} color="black" />}
        onPress={handleFavoritePress}
      />
      {/* Notification icon with badge */}
      <NotificationIconWithBadge />
    </Box>
  );

  return (
    <TabHeader onAvatarPress={handleAvatarPress} rightContent={rightContent} />
  );
};

export default Header;
