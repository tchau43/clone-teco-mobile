import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useMemo } from 'react';
import type { ReactElement } from 'react';
import {
  SectionList,
  StyleSheet,
  StyleProp,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';

import { EmptyNotifications } from './EmptyNotifications';
import { NotificationItem } from './NotificationItem';
import { NotificationListSkeleton } from './NotificationListSkeleton';
import { NotificationSectionHeader } from './NotificationSectionHeader';
import { useMarkNotificationAsRead } from '../hooks/useMarkNotificationAsRead';
import { useNotifications } from '../hooks/useNotifications';
import type { Notification } from '../types';

interface NotificationListProps {
  onNotificationPress?: (notification: Notification) => void;
  header?: ReactElement;
}

type NotificationSection = {
  title: string;
  data: Notification[];
  textStyle?: StyleProp<TextStyle>;
};

export const NotificationList: React.FC<NotificationListProps> = ({
  onNotificationPress,
  header,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
    isRefetching,
  } = useNotifications();

  const { mutate: markAsRead } = useMarkNotificationAsRead();

  const notifications = useMemo(
    () => data?.pages.flatMap(page => page.notifications) ?? [],
    [data]
  );

  const sections = useMemo<NotificationSection[]>(() => {
    const newNotifications = notifications.filter(n => !n.isRead);
    const viewedNotifications = notifications.filter(n => n.isRead);

    const result: NotificationSection[] = [];

    if (newNotifications.length > 0) {
      result.push({
        title: i18n._(msg`New`),
        data: newNotifications,
        textStyle: { color: colors.text },
      });
    }

    if (viewedNotifications.length > 0) {
      result.push({
        title: i18n._(msg`Viewed`),
        data: viewedNotifications,
        textStyle: { color: colors.textSecondary },
      });
    }

    return result;
  }, [notifications, i18n, colors]);

  const handlePress = useCallback(
    (notification: Notification) => {
      if (!notification.isRead) {
        markAsRead(notification.id);
      }
      onNotificationPress?.(notification);
    },
    [markAsRead, onNotificationPress]
  );

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderItem = useCallback(
    ({ item }: { item: Notification }) => (
      <NotificationItem notification={item} onPress={handlePress} />
    ),
    [handlePress]
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: NotificationSection }) => (
      <NotificationSectionHeader
        title={section.title}
        textStyle={section.textStyle}
      />
    ),
    []
  );

  const renderListEmptyComponent = useCallback(
    () => (isLoading ? null : <EmptyNotifications />),
    [isLoading]
  );

  const renderListFooter = useCallback(
    () =>
      isFetchingNextPage ? (
        <View style={styles.footer}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : null,
    [isFetchingNextPage, colors.primary]
  );

  const keyExtractor = useCallback((item: Notification) => item.id, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        {header}
        <NotificationListSkeleton />
      </View>
    );
  }

  return (
    <SectionList
      sections={sections}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.contentContainer}
      stickySectionHeadersEnabled={false}
      ListHeaderComponent={header}
      ListEmptyComponent={renderListEmptyComponent}
      ListFooterComponent={renderListFooter}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.3}
      removeClippedSubviews={true}
      maxToRenderPerBatch={10}
      windowSize={10}
      initialNumToRender={15}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingTop: 8,
    paddingBottom: 16,
  },
  loadingContainer: {
    flex: 1,
  },
  footer: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});
