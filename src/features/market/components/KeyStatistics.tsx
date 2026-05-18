import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import type { ViewStyle } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


export interface KeyStatisticsData {
  volume: string;
  fiftyTwoWeekHigh: string;
  fiftyTwoWeekLow: string;
  previousClose: string;
  open: string;
  dayRange: string;
}

interface KeyStatisticsProps {
  data: KeyStatisticsData;
  style?: ViewStyle;
}

interface StatItemProps {
  label: string;
  value: string;
}

const StatItem: React.FC<StatItemProps> = ({ label, value }) => {
  const { colors } = useTheme();

  return (
    <Box gap={4}>
      <Text
        fontSize={FontSize.EXTRA_SMALL}
        fontWeight="normal"
        color={colors.textSecondary}
      >
        {label}
      </Text>
      <Text fontSize={FontSize.MEDIUM} fontWeight="medium">
        {value}
      </Text>
    </Box>
  );
};

const KeyStatistics: React.FC<KeyStatisticsProps> = ({ data, style }) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  return (
    <Box
      padding={Spacing.PADDING}
      backgroundColor={colors.card}
      borderRadius={Spacing.RADIUS * 2}
      style={style}
    >
      <Text
        fontSize={FontSize.MEDIUM}
        fontWeight="medium"
        style={{ marginBottom: Spacing.PADDING }}
      >
        <Trans>Key Statistics</Trans>
      </Text>

      <Box flexDirection="row" gap={Spacing.PADDING}>
        <Box flex={1} gap={Spacing.GAP}>
          <StatItem label={i18n._(msg`Volume`)} value={data.volume} />
          <StatItem
            label={i18n._(msg`52-Week Low`)}
            value={data.fiftyTwoWeekLow}
          />
          <StatItem label={i18n._(msg`Open`)} value={data.open} />
        </Box>

        <Box flex={1} gap={Spacing.GAP}>
          <StatItem
            label={i18n._(msg`52-Week High`)}
            value={data.fiftyTwoWeekHigh}
          />
          <StatItem
            label={i18n._(msg`Previous Close`)}
            value={data.previousClose}
          />
          <StatItem label={i18n._(msg`Day's Range`)} value={data.dayRange} />
        </Box>
      </Box>
    </Box>
  );
};

export default KeyStatistics;
