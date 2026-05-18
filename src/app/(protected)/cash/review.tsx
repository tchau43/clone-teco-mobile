import { Ionicons } from '@expo/vector-icons';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Pressable } from 'react-native';

import Button from '@/components/common/Button';
import Checkbox from '@/components/common/Checkbox';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import Tooltip from '@/components/common/Tooltip';
import { DetailHeader, HeaderTitle } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { CountdownTimer } from '@/features/cash/components/CountdownTimer';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

const TIMER_SIZE = 200;

const AddBankAccountScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const [showTooltip, setShowTooltip] = useState(false);
  const [acceptFee, setAcceptFee] = useState(false);

  const withdrawalAmount = 1000.0;
  const fee = 0.1;
  const total = withdrawalAmount + fee;

  const handleConfirm = () => {
    router.back();
  };

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      header={
        <DetailHeader
          centerContent={<HeaderTitle title={i18n._(msg`Review`)} />}
        />
      }
    >
      <Box flex={1} p={Spacing.PADDING} pb={0}>
        <Box alignItems="center" mb={24}>
          <Box mb={8}>
            <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
              <Trans>To</Trans>
            </Text>
          </Box>
          <Box flexDirection="row" alignItems="center" gap={8}>
            <Box width={24} height={24} borderRadius={12} bgColor="#2563EB" />
            <Text
              fontSize={FontSize.MEDIUM}
              fontWeight="medium"
              color={colors.text}
            >
              <Trans>Bank A</Trans>
            </Text>
          </Box>
        </Box>
        <Box
          backgroundColor={colors.surface}
          borderRadius={Spacing.MARGIN}
          p={Spacing.PADDING}
          mb={24}
          style={getStyles(colors).card}
        >
          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            mb={16}
          >
            <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
              <Trans>Transfer type</Trans>
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.text}
              fontWeight="medium"
            >
              <Trans>Instant</Trans>
            </Text>
          </Box>
          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            mb={16}
          >
            <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
              <Trans>Withdrawal amount</Trans>
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.text}
              fontWeight="medium"
            >
              {withdrawalAmount.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          </Box>
          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            borderTopWidth={1}
            borderTopColor={colors.border}
            pt={16}
          >
            <Box flexDirection="row" alignItems="center" gap={4}>
              <Text fontSize={15} fontWeight="medium" color={colors.text}>
                <Trans>Total</Trans>
              </Text>
              <Tooltip
                visible={showTooltip}
                content={
                  <Text fontSize={FontSize.SMALL} color={colors.text}>
                    <Trans>Transaction fee — ${fee.toFixed(2)}</Trans>
                  </Text>
                }
                placement="top"
                onClose={() => setShowTooltip(false)}
                backgroundColor={colors.surface}
              >
                <Pressable
                  onPress={() => setShowTooltip(true)}
                  style={{ padding: 2 }}
                >
                  <Ionicons
                    name="information-circle-outline"
                    size={16}
                    color={colors.textSecondary}
                  />
                </Pressable>
              </Tooltip>
            </Box>
            <Text fontSize={15} fontWeight="medium" color={colors.text}>
              $
              {total.toLocaleString('en-US', {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </Text>
          </Box>
        </Box>
        <Checkbox
          checked={acceptFee}
          onPress={setAcceptFee}
          size={20}
          borderRadius={4}
          spacing={12}
          mb={24}
        >
          <Text fontSize={FontSize.LARGE} color={colors.textTertiary}>
            <Trans>
              Withdraw instantly for a $1 fee if you don&apos;t want to wait.
            </Trans>
          </Text>
        </Checkbox>

        <Box flex={1}>
          <CountdownTimer
            initialSeconds={20 * 60 + 50}
            description={i18n._(msg`Lorem ipsum dolor`)}
            size={200}
            strokeWidth={10}
          />
        </Box>

        <Box mb={24}>
          <Text
            fontSize={FontSize.SMALL}
            color={colors.textSecondary}
            align="center"
          >
            {i18n._(
              msg`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.`
            )}
          </Text>
        </Box>

        <Box mb={24}>
          <Button
            text={i18n._(msg`Confirm`)}
            variant="primary"
            size="default"
            rounded
            onPress={handleConfirm}
          />
        </Box>
      </Box>
    </ScreenContainer>
  );
};

const getStyles = (themeColors: any) =>
  StyleSheet.create({
    card: {
      shadowColor: themeColors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    timerCircle: {
      shadowColor: themeColors.text,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 4,
    },
  });

export default AddBankAccountScreen;
