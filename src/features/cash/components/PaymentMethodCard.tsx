import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { memo } from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

import ChevronRightIcon from '@/assets/icons/ChevronRightIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { PaymentMethod } from '@/features/cash/types/paymentMethod';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

export interface PaymentMethodCardProps {
  data: PaymentMethod;
  onPress: (method: PaymentMethod) => void;
}

const ICON_CONTAINER_SIZE = 32;

export const PaymentMethodCard = memo<PaymentMethodCardProps>(
  function PaymentMethodCard({ data, onPress }) {
    const { colors } = useTheme();

    const handlePress = () => {
      onPress(data);
    };

    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.cardContainer,
          pressed && styles.pressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={data.accessibilityLabel || data.title}
      >
        <Box
          bgColor="white"
          borderRadius={Spacing.MARGIN}
          p={Spacing.PADDING}
          flex={1}
        >
          <Box flexDirection="row" alignItems="center" mb={12}>
            <Box
              width={ICON_CONTAINER_SIZE}
              height={ICON_CONTAINER_SIZE}
              borderRadius={ICON_CONTAINER_SIZE / 2}
              bgColor={colors.backgroundIconCard}
              alignItems="center"
              justifyContent="center"
              mr={12}
              style={styles.logoContainer}
            >
              {data.logoUrl ? (
                <Image source={{ uri: data.logoUrl }} style={styles.logo} />
              ) : (
                <Text
                  fontSize={FontSize.BASE}
                  fontWeight="medium"
                  color={colors.text}
                >
                  {data.title.charAt(0)}
                </Text>
              )}
            </Box>
            <Box flex={1}>
              <Text fontSize={FontSize.MEDIUM} fontWeight="medium">
                {data.title}
              </Text>
            </Box>
            <ChevronRightIcon size={16} color={colors.textSecondary} />
          </Box>
          <Box>
            <Box flexDirection="row" justifyContent="space-between" mb={4}>
              <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
                <Trans>Processing</Trans>
              </Text>
              <Text fontSize={FontSize.MEDIUM} fontWeight="medium">
                {data.processingTime}
              </Text>
            </Box>
            <Box flexDirection="row" justifyContent="space-between">
              <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
                <Trans>Fee</Trans>
              </Text>
              <Text fontSize={FontSize.MEDIUM} fontWeight="medium">
                {data.processingFee}
              </Text>
            </Box>
          </Box>
        </Box>
      </Pressable>
    );
  }
);

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
  },
  pressed: {
    opacity: 0.8,
  },
  logoContainer: {
    overflow: 'hidden',
  },
  logo: {
    width: ICON_CONTAINER_SIZE,
    height: ICON_CONTAINER_SIZE,
    borderRadius: ICON_CONTAINER_SIZE / 2,
  },
});
