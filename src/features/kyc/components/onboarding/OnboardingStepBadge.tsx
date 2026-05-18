import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import CheckCircleIcon from '@/assets/icons/CheckCircleIcon';
import HourglassIcon from '@/assets/icons/HourglassIcon';
import LockIcon from '@/assets/icons/LockIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { Spacing } from '@/theme/spacing';

import { OnboardingStepStatus } from '../../types';


type Props = {
  status: OnboardingStepStatus;
  text: any;
};

export function OnboardingStepBadge({ status, text }: Props) {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const badgeColors = {
    [OnboardingStepStatus.COMPLETED]: colors.kycStepCompleted,
    [OnboardingStepStatus.IN_PROGRESS]: colors.kycStepInProgress,
    [OnboardingStepStatus.LOCKED]: colors.kycStepLocked,
  };
  const color = badgeColors[status];

  const getIcon = () => {
    const iconSize = 12;

    switch (status) {
      case OnboardingStepStatus.COMPLETED:
        return <CheckCircleIcon size={iconSize} color={color} />;
      case OnboardingStepStatus.IN_PROGRESS:
        return <HourglassIcon size={iconSize} color={color} />;
      case OnboardingStepStatus.LOCKED:
        return <LockIcon size={iconSize} color={color} />;
    }
  };

  return (
    <Box
      borderColor={color}
      borderWidth={1}
      rounded={12}
      px={Spacing.BASE}
      py={Spacing.BASE / 2}
      gap={Spacing.BASE / 2}
      mr={'auto'}
      flexDirection="row"
      alignItems="center"
    >
      {getIcon()}
      <Text fontSize={11} fontWeight="medium" color={color}>
        {i18n._(text)}
      </Text>
    </Box>
  );
}
