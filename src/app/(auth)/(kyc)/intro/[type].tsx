import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import SplashBackground from '@/components/splash/SplashBackground';
import { StepIndicator } from '@/features/kyc/components/shared/StepIndicator';
import {
  CUSTOMER_INTRO,
  INVESTMENT_PROFILE_INTRO,
  REVIEW_AGREEMENTS_INTRO,
  IDENTIFICATION_INTRO,
} from '@/features/kyc/constants';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';



const IMAGE_SIZE = 250;

const INTRO_CONFIGS = {
  'customer': CUSTOMER_INTRO,
  'investment': INVESTMENT_PROFILE_INTRO,
  'review-agreements': REVIEW_AGREEMENTS_INTRO,
  'identification': IDENTIFICATION_INTRO,
};

const KYCIntroRoute = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const i18n = useLingui();
  const { type = 'customer' } = useLocalSearchParams<{
    type?: 'customer' | 'investment' | 'review-agreements' | 'identification';
  }>();
  const config = INTRO_CONFIGS[type] || CUSTOMER_INTRO;

  const handleClose = () => {
    router.replace('/(protected)/(tabs)');
  };

  const handleContinue = () => {
    router.push(config.nextRoute as any);
  };

  const stepIndicator = (
    <StepIndicator
      type={config.stepIndicatorType}
      totalSteps={4}
      completedSteps={config.completedSteps}
    />
  );

  return (
    <Box flex={1}>
      <SplashBackground />

      <Box flex={1} justifyContent="space-between">
        <Box alignItems="center" mt={48} pt={32}>
          <Box mt={80}>
            <Image
              source={config.imageSource as any}
              resizeMode="contain"
              style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
            />
          </Box>
        </Box>

        <Box
          pb={insets.bottom}
          px={Spacing.PADDING}
          pt={32}
          backgroundColor={colors.card}
          minHeight={400}
          style={{
            borderTopLeftRadius: BorderRadius.LARGE,
            borderTopRightRadius: BorderRadius.LARGE,
            shadowOffset: {
              width: 0,
              height: -2,
            },
            shadowOpacity: 0.05,
            shadowRadius: 15,
            elevation: 5,
          }}
        >
          <Box>
            {stepIndicator && <Box mb={20}>{stepIndicator}</Box>}

            <Text
              fontSize={FontSize.TITLE_LARGE}
              fontWeight="medium"
              color={colors.text}
              style={{ marginBottom: 16, width: '70%' }}
            >
              {i18n._(config.title)}
            </Text>

            <Text fontSize={16} color={colors.textSecondary}>
              {i18n._(config.description)}
            </Text>
          </Box>
          <Box flexDirection="row" gap={16} mt={'auto'}>
            {config.secondaryButtonText && (
              <Button
                text={i18n._(config.secondaryButtonText)}
                variant="tertiary"
                onPress={handleClose}
                style={{ flex: 1 }}
              />
            )}
            <Button
              text={i18n._(config.primaryButtonText)}
              variant="primary"
              onPress={handleContinue}
              style={{ flex: config.secondaryButtonText ? 1 : undefined }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default KYCIntroRoute;
