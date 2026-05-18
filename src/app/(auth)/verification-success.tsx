import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';

import VerificationSuccess from '@/components/common/VerificationSuccess';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';

type VerificationSuccessParams = {
  type: 'email' | 'phone';
  title?: string;
  description?: string;
  buttonText?: string;
};

export default function VerificationSuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<VerificationSuccessParams>();
  const [isLoading, setIsLoading] = useState(false);

  const { type = 'email', title, description, buttonText } = params;

  const handleContinue = async () => {
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      router.replace('/(auth)/(kyc)');
    } catch {
      // Navigation error - handle silently
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      backgroundColor="transparent"
      header={<DetailHeader />}
    >
      <VerificationSuccess
        type={type}
        title={title}
        description={description}
        buttonText={buttonText}
        onContinue={handleContinue}
        loading={isLoading}
      />
    </ScreenContainer>
  );
}
