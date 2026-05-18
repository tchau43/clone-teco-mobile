import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useRouter } from 'expo-router';
import React from 'react';

import ConfirmOTPScreen from '@/components/ConfirmOTPScreen';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';

const AuthConfirmOTPScreen = () => {
  const router = useRouter();
  const { i18n } = useLingui();

  const handleConfirm = async (_otp: string) => {
    await new Promise(resolve => setTimeout(resolve, 1500));

    router.push({
      pathname: '/(auth)/verification-success',
      params: {
        type: 'email',
        title: i18n._(msg`Email Verified!`),
        description: i18n._(msg`Your email has been successfully verified`),
        buttonText: i18n._(msg`Continue`),
      },
    });
  };

  const handleResendCode = () => {};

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
      />
    </ScreenContainer>
  );
};

export default AuthConfirmOTPScreen;
