import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { memo } from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

import ChevronRightIcon from '@/assets/icons/ChevronRightIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { BankAccount } from '@/features/cash/types/bankAccount';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

export interface BankAccountCardProps {
  data: BankAccount;
  onPress: (account: BankAccount) => void;
}

const ICON_CONTAINER_SIZE = 48;

export const BankAccountCard = memo<BankAccountCardProps>(
  function BankAccountCard({ data, onPress }) {
    const { colors } = useTheme();
    const { i18n } = useLingui();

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
        accessibilityLabel={i18n._(
          msg`${data.bankName} account ending in ${data.accountNumberMasked}`
        )}
      >
        <Box
          bgColor="white"
          borderRadius={Spacing.MARGIN}
          p={Spacing.PADDING}
          flex={1}
        >
          <Box
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
            mb={12}
          >
            <Box flexDirection="row" alignItems="center" flex={1}>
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
                    fontSize={FontSize.MEDIUM}
                    fontWeight="medium"
                    color={colors.text}
                  >
                    {data.bankName.charAt(0)}
                  </Text>
                )}
              </Box>
              <Text fontSize={FontSize.MEDIUM} fontWeight="medium">
                {data.bankName}
              </Text>
            </Box>
            <ChevronRightIcon size={16} color={colors.textSecondary} />
          </Box>
          <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
            {data.accountNumberMasked}
          </Text>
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
