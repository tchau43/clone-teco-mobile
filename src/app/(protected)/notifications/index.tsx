import { Feather } from '@expo/vector-icons';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import HeaderIconButton from '@/components/layout/Header/elements/HeaderIconButton';
import DetailHeader from '@/components/layout/Header/variants/DetailHeader';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { NotificationList } from '@/features/notifications';
import type { Notification } from '@/features/notifications';
import NotificationManager from '@/managers/NotificationManager';

export default function NotificationsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const searchScale = useSharedValue(1);

  useEffect(() => {
    NotificationManager.syncUnreadCount();
  }, []);

  const handleNotificationPress = (_notification: Notification) => {};

  const handleSearchPress = () => {
    router.push('/notifications/search');
    searchScale.value = withSpring(0.9, { damping: 15 });
    setTimeout(() => {
      searchScale.value = 1;
    }, 100);
  };

  const searchIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: searchScale.value }],
  }));

  const renderListHeader = (
    <DetailHeader
      title={i18n._(msg`Notifications`)}
      showBackButton={true}
      rightContent={
        <Animated.View style={searchIconStyle}>
          <HeaderIconButton
            icon={<Feather name="search" size={20} color={colors.text} />}
            onPress={handleSearchPress}
          />
        </Animated.View>
      }
    />
  );

  return (
    <ScreenContainer
      scrollable={false}
      withGradient={true}
      backgroundColor={colors.background}
    >
      <NotificationList
        onNotificationPress={handleNotificationPress}
        header={renderListHeader}
      />
    </ScreenContainer>
  );
}
