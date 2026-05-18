/**
 * NotificationSectionHeader component
 * Section header for "New" and "Viewed" groups
 */

import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleProp, TextStyle } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

interface NotificationSectionHeaderProps {
  title: string;
  textStyle?: StyleProp<TextStyle>
}

export const NotificationSectionHeader: React.FC<
  NotificationSectionHeaderProps
> = ({ title, textStyle }) => {
  const { colors } = useTheme();

  return (
    <Box py={3} ml={Spacing.PADDING} backgroundColor={'transparent'}>
      <Text fontSize={FontSize.SMALL} color={colors.textSecondary} style={textStyle}>
        {title}
      </Text>
    </Box>
  );
};
