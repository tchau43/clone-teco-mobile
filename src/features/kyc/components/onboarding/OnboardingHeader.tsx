import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';

export function OnboardingHeader() {
  const { colors } = useTheme();

  return (
    <Box px={20} mt={24} mb={16}>
      <Text
        fontSize={FontSize.EXTRA_EXTRA_LARGE}
        fontWeight="bold"
        color={colors.text}
      >
        <Trans>Steps to get started</Trans>
      </Text>
      <Box mt={8}>
        <Text
          fontSize={FontSize.SMALL}
          fontWeight="light"
          color={colors.textSecondary || colors.text}
        >
          <Trans>COMPLETE THESE STEPS TO START INVESTING.</Trans>
        </Text>
      </Box>
    </Box>
  );
}
