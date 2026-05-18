import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';

export const Step6USPerson: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Box>
      <Text
        fontSize={FontSize.LARGE}
        color={colors.textTertiary}
        style={{ lineHeight: 18 }}
      >
        <Trans>
          We are required by law to collect certain information about you. The
          information helps us set up your tax status and verify your identity
          when you login in to teko.
        </Trans>
      </Text>
    </Box>
  );
};
