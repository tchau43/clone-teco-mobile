import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React, { useMemo } from 'react';
import type { ViewStyle } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { AssetEarning } from '@/features/market/types';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';



interface EventsProps {
  data: AssetEarning[];
  style?: ViewStyle;
}

interface EventItemProps {
  data: AssetEarning;
}

const EventItem: React.FC<EventItemProps> = React.memo(
  ({ data: earning }) => {
    const { colors } = useTheme();
    const { i18n } = useLingui();

    const { day, formattedDate } = useMemo(() => {
      const d = new Date(earning.date);
      return {
        day: String(d.getDate()),
        formattedDate: d.toLocaleDateString(i18n.locale, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
      };
    }, [earning.date, i18n.locale]);

    return (
      <Box flexDirection="row" alignItems="center" gap={Spacing.GAP}>
        <Box
          width={40}
          height={40}
          rounded={BorderRadius.FULL}
          backgroundColor={colors.background}
          justifyContent="center"
          alignItems="center"
        >
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight="bold"
            color={colors.primaryDark}
          >
            {day}
          </Text>
        </Box>

        <Box flex={1} gap={4}>
          <Box
            paddingX={Spacing.GAP}
            paddingY={6}
            backgroundColor={colors.primary}
            borderRadius={Spacing.RADIUS * 2}
            alignSelf="flex-start"
          >
            <Text
              fontSize={FontSize.EXTRA_SMALL}
              fontWeight="semibold"
              color={colors.textInverse}
            >
              <Trans>EARNINGS</Trans>
            </Text>
          </Box>

          <Text
            fontSize={FontSize.SMALL}
            fontWeight="normal"
            color={colors.textSecondary}
          >
            {formattedDate}
          </Text>
        </Box>
      </Box>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.data.date === nextProps.data.date;
  }
);
EventItem.displayName = 'EventItem';

const Events: React.FC<EventsProps> = React.memo(({ data: earnings, style }) => {
  const { colors } = useTheme();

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
        <Trans>Events</Trans>
      </Text>

      <Box gap={Spacing.GAP}>
        {earnings.map((earning, index) => (
          <EventItem key={`${earning.date}-${index}`} data={earning} />
        ))}
      </Box>
    </Box>
  );
});
Events.displayName = 'Events';

export default Events;
