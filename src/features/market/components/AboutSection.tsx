import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import type { ViewStyle } from 'react-native';

import AssetIcon from '@/assets/icons/AssetIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { AssetProfile } from '@/features/market/types/stock';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

export interface AboutSectionData {
  symbol: string;
  name: string;
  sector: string;
  description: string;
}

interface AboutSectionProps {
  profile?: AssetProfile | null;
  style?: ViewStyle;
}

const AboutSection: React.FC<AboutSectionProps> = React.memo(
  ({ profile, style }) => {
    const { colors } = useTheme();

    if (!profile) return null;

    return (
      <Box
        padding={Spacing.PADDING}
        borderRadius={Spacing.RADIUS * 2}
        style={style}
      >
        <Text
          fontSize={FontSize.EXTRA_SMALL}
          fontWeight="normal"
          color={colors.textSecondary}
          style={{ marginBottom: Spacing.BASE }}
        >
          <Trans>ABOUT</Trans>
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight="semibold"
          style={{ marginBottom: Spacing.GAP }}
        >
          {`${profile.name} (${profile.symbol})`}
        </Text>

        {profile.sector && (
          <Box
            flexDirection="row"
            alignItems="center"
            gap={6}
            paddingY={6}
            borderRadius={Spacing.RADIUS * 2}
            alignSelf="flex-start"
            style={{ marginBottom: Spacing.PADDING }}
          >
            <AssetIcon />
            <Text
              fontSize={FontSize.SMALL}
              fontWeight="normal"
              color={colors.textSecondary}
            >
              {profile.sector}
            </Text>
          </Box>
        )}

        {profile.description && (
          <Text
            fontSize={FontSize.SMALL}
            fontWeight="normal"
            color={colors.textSecondary}
            style={{ lineHeight: FontSize.SMALL * 1.5 }}
          >
            {profile.description}
          </Text>
        )}
      </Box>
    );
  }
);
AboutSection.displayName = 'AboutSection';

export default AboutSection;
