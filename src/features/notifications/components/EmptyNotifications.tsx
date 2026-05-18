import { useTheme } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

export const EmptyNotifications: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Box flex={1} alignItems="center" justifyContent="center" mt={100}>

      <Image source={require('@/assets/images/notification-bell.png')} style={styles.image} />


      <Box mb={Spacing.BASE}>
        <Text fontSize={FontSize.TITLE_LARGE} color={colors.text} fontWeight='medium'>
          No notifications yet
        </Text>
      </Box>

      <Text fontSize={FontSize.SMALL} color={colors.textTertiary} style={styles.description}>
        We’ll notify you about important updates
      </Text>
    </Box>
  );
};

const styles = StyleSheet.create({
  image: {
    width: 132,
    height: 120
  }
  ,
  description: {
    textAlign: 'center',
    textTransform: 'uppercase'
  },
});
