import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Image, StyleSheet, ViewStyle } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import { OnboardingStepItem } from './OnboardingStepItem';
import { useKYCStore } from '../../store';
import { OnboardingStepStatus } from '../../types';

interface OnboardingScreenProps {
  style: ViewStyle;
}

export function OnboardingScreen({ style }: OnboardingScreenProps) {
  const router = useRouter();
  const { colors } = useTheme();

  const onboardingStatus = useKYCStore(state => state.onboardingStatus);

  const getOnboardingSteps = useKYCStore(state => state.getOnboardingSteps);
  const steps = useMemo(() => getOnboardingSteps(), [onboardingStatus]);

  const handleStepPress = (step: (typeof steps)[0]) => {
    if (step.status === OnboardingStepStatus.LOCKED && step.blockingStep) {
      const blockingStepData = steps.find(s => s.step === step.blockingStep);

      if (blockingStepData?.route) {
        router.push(blockingStepData.route as any);
      }
      return;
    }

    if (step.route) {
      router.push(step.route as any);
    } else {
      console.warn(`No route defined for step: ${step.step}`);
    }
  };

  return (
    <Box style={style}>
      <Box px={Spacing.PADDING} mt={Spacing.BASE} gap={12}>
        <Image
          source={require('@/assets/images/todo-list.png')}
          style={styles.image}
        />
        <Text
          fontSize={FontSize.TITLE_LARGE}
          fontWeight="medium"
          color={colors.text}
        >
          <Trans>Steps to get started</Trans>
        </Text>

        <Text
          fontSize={FontSize.SMALL}
          fontWeight="normal"
          color={colors.textTertiary}
        >
          <Trans>COMPLETE THESE STEPS TO START INVESTING.</Trans>
        </Text>
      </Box>

      <Box px={Spacing.PADDING} mt={Spacing.MARGIN} mb={12}>
        <Text
          fontSize={FontSize.SMALL}
          fontWeight="normal"
          color={colors.textSecondary || colors.text}
        >
          <Trans>HOW IT WORKS</Trans>
        </Text>
      </Box>

      <Box px={Spacing.PADDING}>
        {steps.map(step => (
          <OnboardingStepItem
            key={step.step}
            step={step}
            onPress={() => handleStepPress(step)}
          />
        ))}
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 88,
    height: 80,
  },
});
