import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React, { useMemo } from 'react';
import { FlatList } from 'react-native';

import { Box } from '@/components/common/Layout';
import { TitleSubtitleHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { PaymentMethodCard } from '@/features/cash/components/PaymentMethodCard';
import type { PaymentMethod } from '@/features/cash/types/paymentMethod';
import { Spacing } from '@/theme/spacing';

const PaymentMethodScreen = () => {
  const { i18n } = useLingui();
  const paymentMethods = useMemo<PaymentMethod[]>(
    () => [
      {
        id: 'viet-qr',
        name: 'viet_qr',
        title: i18n._(msg`Viet QR`),
        iconName: 'viet-qr',
        iconBackgroundColor: '#E63232',
        iconColor: '#FFFFFF',
        processingFee: '0%',
        processingTime: i18n._(msg`Instant`),
        accessibilityLabel: i18n._(msg`Viet QR payment method`),
      },
      {
        id: 'wire-transfer',
        name: 'wire_transfer',
        title: i18n._(msg`Wire Transfer`),
        iconName: 'wire-transfer',
        iconBackgroundColor: '#323232',
        iconColor: '#FFFFFF',
        processingFee: '0%',
        processingTime: i18n._(msg`1-3 days`),
        accessibilityLabel: i18n._(msg`Wire Transfer payment method`),
      },
    ],
    []
  );

  const handlePaymentMethodPress = (method: PaymentMethod) => {};

  const renderItem = ({ item }: { item: PaymentMethod }) => {
    return (
      <Box flex={1} mb={Spacing.GAP} px={Spacing.GAP / 2}>
        <PaymentMethodCard data={item} onPress={handlePaymentMethodPress} />
      </Box>
    );
  };

  return (
    <ScreenContainer
      withGradient
      header={
        <TitleSubtitleHeader
          title={i18n._(msg`Add money`)}
          subtitle={i18n._(msg`Choose payment method`)}
        />
      }
    >
      <Box flex={1} pt={8} px={Spacing.PADDING - Spacing.GAP / 2}>
        <FlatList
          data={paymentMethods}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          numColumns={2}
          scrollEnabled={false}
        />
      </Box>
    </ScreenContainer>
  );
};

export default PaymentMethodScreen;
