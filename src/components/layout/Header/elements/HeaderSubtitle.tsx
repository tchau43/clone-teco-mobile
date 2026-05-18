import { useTheme } from '@react-navigation/native';
import { memo } from 'react';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';

export interface HeaderSubtitleProps {
  text: string;
}

export const HeaderSubtitle = memo<HeaderSubtitleProps>(function HeaderSubtitle({ text }) {
  const { colors } = useTheme();

  return (
    <Box mt={2}>
      <Text fontSize={FontSize.BASE} color={colors.textSecondary}>
        {text}
      </Text>
    </Box>
  );
});

export default HeaderSubtitle;
