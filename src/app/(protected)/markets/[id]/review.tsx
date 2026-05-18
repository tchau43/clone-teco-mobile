import Image from '@d11/react-native-fast-image';
import { Ionicons } from '@expo/vector-icons';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState, useRef } from 'react';
import { StyleSheet, Pressable } from 'react-native';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import Tooltip from '@/components/common/Tooltip';
import { DetailHeader, HeaderTitle } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import {
  OrderPlacedBottomSheet,
  type OrderPlacedBottomSheetRef,
} from '@/features/market/components/OrderPlacedBottomSheet';
import { FontSize } from '@/theme/fonts';


type ReviewScreenParams = {
  id: string;
  name: string;
  amount: string;
  action: 'buy' | 'sell';
};

const ASSET_IMAGE_SIZE = 40;

const ReviewScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const params = useLocalSearchParams<ReviewScreenParams>();
  const { name = 'SOL', amount = '0', action = 'buy' } = params;
  const [showTooltip, setShowTooltip] = useState(false);
  const orderPlacedBottomSheetRef = useRef<OrderPlacedBottomSheetRef>(null);

  const amountValue = parseFloat(amount.replace(/,/g, '')) || 0;
  const pricePerShare = 277.55;
  const estimatedShares = amountValue / pricePerShare;
  const transactionFee = 0.5;
  const total = amountValue + transactionFee;

  const actionTitle = action === 'buy' ? i18n._(msg`Buy`) : i18n._(msg`Sell`);
  const actionStatus =
    action === 'buy' ? i18n._(msg`Buying`) : i18n._(msg`Selling`);

  const handleConfirm = () => {
    orderPlacedBottomSheetRef.current?.present({
      assetName: name,
      amount: amountValue.toFixed(2),
      action,
    });
  };

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      header={
        <DetailHeader
          centerContent={
            <HeaderTitle title={i18n._(msg`Review ${actionTitle}`)} />
          }
          rightContent={
            <Image
              source={{
                uri: 'https://s2.coinmarketcap.com/static/img/coins/200x200/5426.png',
              }}
              style={{
                width: ASSET_IMAGE_SIZE,
                height: ASSET_IMAGE_SIZE,
                borderRadius: ASSET_IMAGE_SIZE / 2,
              }}
              resizeMode="cover"
            />
          }
        />
      }
    >
      <Box flex={1} p={24} pb={0}>
        {/* Status and Asset Name */}
        <Box alignItems="center" mt={16} mb={32}>
          <Box mb={8}>
            <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
              {actionStatus}
            </Text>
          </Box>
          <Text fontSize={36} fontWeight="bold" color={colors.text}>
            {name}
          </Text>
        </Box>

        {/* Order Details Card */}
        <Box
          backgroundColor={colors.surface}
          borderRadius={16}
          p={20}
          mb={24}
          style={getStyles(colors).card}
        >
          {/* Order Type */}
          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            mb={16}
          >
            <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
              <Trans>Order Type</Trans>
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.text}
              fontFamily="HelveticaNeue"
            >
              <Trans>Market</Trans>
            </Text>
          </Box>

          {/* Estimated shares */}
          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            mb={16}
          >
            <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
              <Trans>Estimated shares</Trans>
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.text}
              fontWeight="medium"
            >
              {estimatedShares.toFixed(6)}
            </Text>
          </Box>

          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            mb={16}
          >
            <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
              <Trans>Amount</Trans>
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.text}
              fontWeight="medium"
            >
              ${amountValue.toFixed(2)}
            </Text>
          </Box>

          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            mb={16}
          >
            <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
              <Trans>Price per share</Trans>
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.text}
              fontWeight="medium"
            >
              ${pricePerShare.toFixed(2)}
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
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight="bold"
                color={colors.text}
              >
                <Trans>Total</Trans>
              </Text>
              <Tooltip
                visible={showTooltip}
                content={
                  <Text fontSize={FontSize.SMALL} color={colors.text}>
                    <Trans>
                      Transaction fee — ${transactionFee.toFixed(2)}
                    </Trans>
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
            <Text
              fontSize={FontSize.MEDIUM}
              fontWeight="bold"
              color={colors.text}
            >
              ${total.toFixed(2)}
            </Text>
          </Box>
        </Box>

        <Box flex={1} />

        <Box mb={24}>
          <Text
            fontSize={FontSize.SMALL}
            color={colors.textSecondary}
            align="center"
          >
            <Trans>
              By placing this order, you agree to our terms and conditions.
              Market orders are executed at the current market price and may
              vary from the estimated price shown above.
            </Trans>
          </Text>
        </Box>

        <Box mb={24}>
          <Button
            text={actionTitle}
            variant="secondary"
            size="default"
            rounded
            onPress={handleConfirm}
          />
        </Box>
      </Box>

      <OrderPlacedBottomSheet ref={orderPlacedBottomSheetRef} />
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
  });

export default ReviewScreen;
