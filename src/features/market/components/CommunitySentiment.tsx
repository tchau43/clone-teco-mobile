import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { AssetCommunityStats } from '@/features/market/types/stock';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


type CommunitySentimentProps = {
  data?: AssetCommunityStats | null;
};

const CommunitySentiment = ({ data: stats }: CommunitySentimentProps) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const boughtCount = stats?.bought ?? 0;
  const watchlistedCount = stats?.watchlisted ?? 0;
  const soldCount = stats?.sold ?? 0;

  const total = boughtCount + watchlistedCount + soldCount;
  const boughtPercent =
    total > 0 ? ((boughtCount / total) * 100).toFixed(0) : '0';
  const watchlistedPercent =
    total > 0 ? ((watchlistedCount / total) * 100).toFixed(0) : '0';
  const soldPercent = total > 0 ? ((soldCount / total) * 100).toFixed(0) : '0';
  return (
    <Box
      flex={1}
      padding={Spacing.PADDING}
      backgroundColor={colors.card}
      borderRadius={Spacing.RADIUS * 2}
    >
      <Text fontSize={FontSize.MEDIUM} fontWeight={'medium'}>
        {i18n._(msg`Community`)}
      </Text>
      <Text
        fontSize={FontSize.EXTRA_SMALL}
        fontWeight={'normal'}
        color={colors.textSecondary}
      >
        {i18n._(msg`This week`)}
      </Text>
      <Box gap={2} mt={14}>
        <Box
          flexDirection={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
          gap={Spacing.BASE / 2}
        >
          <Text
            fontSize={FontSize.BASE}
            fontWeight={'medium'}
            color={colors.textSecondary}
          >
            {i18n._(msg`Bought`)}
          </Text>
          <Text fontSize={FontSize.BASE} fontWeight={'medium'}>
            {boughtPercent}%
          </Text>
        </Box>
        <Box
          flexDirection={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
          gap={Spacing.BASE / 2}
        >
          <Text
            fontSize={FontSize.BASE}
            fontWeight={'medium'}
            color={colors.textSecondary}
          >
            {i18n._(msg`Watchlisted`)}
          </Text>
          <Text fontSize={FontSize.BASE} fontWeight={'medium'}>
            {watchlistedPercent}%
          </Text>
        </Box>
        <Box
          flexDirection={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
          gap={Spacing.BASE / 2}
        >
          <Text
            fontSize={FontSize.BASE}
            fontWeight={'medium'}
            color={colors.textSecondary}
          >
            {i18n._(msg`Sold`)}
          </Text>
          <Text fontSize={FontSize.BASE} fontWeight={'medium'}>
            {soldPercent}%
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default CommunitySentiment;
