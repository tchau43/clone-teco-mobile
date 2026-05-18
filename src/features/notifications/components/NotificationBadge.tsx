/**
 * NotificationBadge component
 * Displays unread notification count as a red badge
 */

import React from 'react';
import { StyleSheet } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';

interface NotificationBadgeProps {
  count: number;
  size?: number;
}

export const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  count,
  size = 18,
}) => {
  if (count === 0) return null;

  const displayCount = count > 99 ? '99+' : count.toString();
  const fontSize = count > 99 ? 9 : 11;

  return (
    <Box
      position="absolute"
      top={-2}
      right={-2}
      minWidth={size}
      height={size}
      backgroundColor="#EF4444"
      borderRadius={size / 2}
      alignItems="center"
      justifyContent="center"
      px={count > 9 ? 1 : 0}
      style={styles.badge}
    >
      <Text
        fontSize={fontSize}
        fontWeight="bold"
        color="#FFFFFF"
        style={styles.badgeText}
      >
        {displayCount}
      </Text>
    </Box>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  badgeText: {
    lineHeight: 14,
  },
});
