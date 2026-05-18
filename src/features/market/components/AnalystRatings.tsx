import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { useMemo } from 'react';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { AssetRecommendation } from '@/features/market/types';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

interface AnalystRatingsProps {
  recommendations: AssetRecommendation[];
}

const AnalystRatings: React.FC<AnalystRatingsProps> = React.memo(
  ({ recommendations }) => {
    const { colors } = useTheme();
    const { i18n } = useLingui();

    const { buyPct, holdPct, sellPct } = useMemo(() => {
      if (recommendations.length === 0) {
        return { buyPct: 0, holdPct: 0, sellPct: 0 };
      }
      const latest = recommendations[0];
      const total =
        latest.strongBuy +
        latest.buy +
        latest.hold +
        latest.sell +
        latest.strongSell;
      if (total === 0) return { buyPct: 0, holdPct: 0, sellPct: 0 };

      return {
        buyPct: Math.round(((latest.strongBuy + latest.buy) / total) * 100),
        holdPct: Math.round((latest.hold / total) * 100),
        sellPct: Math.round(((latest.sell + latest.strongSell) / total) * 100),
      };
    }, [recommendations]);

    return (
      <Box
        flex={1}
        padding={Spacing.PADDING}
        backgroundColor={colors.card}
        borderRadius={Spacing.RADIUS * 2}
      >
        <Text fontSize={FontSize.MEDIUM} fontWeight={'medium'}>
          {i18n._(msg`Analysts`)}
        </Text>
        <Text
          fontSize={FontSize.EXTRA_SMALL}
          fontWeight={'normal'}
          color={colors.textSecondary}
        >
          {i18n._(msg`Recommendations`)}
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
              {i18n._(msg`Buy`)}
            </Text>
            <Text
              fontSize={FontSize.BASE}
              fontWeight={'medium'}
              color={colors.primary}
            >
              {buyPct}%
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
              {i18n._(msg`Hold`)}
            </Text>
            <Text
              fontSize={FontSize.BASE}
              fontWeight={'medium'}
              color={colors.warning}
            >
              {holdPct}%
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
              {i18n._(msg`Sell`)}
            </Text>
            <Text
              fontSize={FontSize.BASE}
              fontWeight={'medium'}
              color={colors.error}
            >
              {sellPct}%
            </Text>
          </Box>
        </Box>
      </Box>
    );
  }
);
AnalystRatings.displayName = 'AnalystRatings';

export default AnalystRatings;
