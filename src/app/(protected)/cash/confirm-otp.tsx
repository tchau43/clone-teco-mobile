import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import React from 'react';

import ConfirmOTPScreen from '@/components/ConfirmOTPScreen';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';

type CashConfirmOTPParams = {
  amount?: string;
  type?: 'topup' | 'withdraw';
};

const CashConfirmOTPScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const params = useLocalSearchParams<CashConfirmOTPParams>();
  const { i18n } = useLingui();
  const { amount = '0', type = 'topup' } = params;

  const config = {
    topup: {
      title: i18n._(msg`Confirm Top-up`),
      buttonText: i18n._(msg`Confirm`),
    },
    withdraw: {
      title: i18n._(msg`Confirm Withdrawal`),
      buttonText: i18n._(msg`Confirm`),
    },
  };

  const currentConfig = config[type];

  const handleConfirm = async (_otp: string) => {
    await new Promise(resolve => setTimeout(resolve, 1500));

    router.replace('/(protected)/cash/transfer-sent');
  };

  const handleResendCode = async () => {};

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      backgroundColor="transparent"
    >
      <ConfirmOTPScreen
        header={<DetailHeader />}
        onConfirm={handleConfirm}
        onResendCode={handleResendCode}
        title={currentConfig.title}
      />
    </ScreenContainer>
  );
};

export default CashConfirmOTPScreen;
