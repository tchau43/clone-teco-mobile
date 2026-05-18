import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { Spacing } from '@/theme/spacing';

export const Step5PoliticallyExposed: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Box>
      <Text
        fontSize={16}
        color={colors.textSecondary}
        style={{ marginTop: Spacing.BASE, lineHeight: 24 }}
      >
        teko is required by law to collect this information to help mitigate potential financial crime risk.
      </Text>
    </Box>
  );
};

