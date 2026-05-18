import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import ChevronRightIcon from '@/assets/icons/ChevronRightIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import { OnboardingStepBadge } from './OnboardingStepBadge';
import { OnboardingStepData } from '../../types';

type Props = {
  step: OnboardingStepData;
  onPress: () => void;
};

export function OnboardingStepItem({ step, onPress }: Props) {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  return (
    <Box
      onPress={onPress}
      bgColor={colors.card || '#FFFFFF'}
      rounded={20}
      p={16}
      mb={12}
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
    >
      <Box flex={1} gap={Spacing.BASE}>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight="medium"
          color={colors.text}
        >
          {i18n._(step.title)}
        </Text>

        <OnboardingStepBadge status={step.status} text={step.badgeText} />
      </Box>
      <ChevronRightIcon size={14} color={colors.onSurface} />
    </Box>
  );
}
