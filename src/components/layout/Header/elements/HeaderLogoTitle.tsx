import Image from '@d11/react-native-fast-image';
import React from 'react';
import { StyleSheet } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

const LOGO_SIZE = 32;

export interface HeaderLogoTitleProps {
  logoUri: string;
  title: string;
  subtitle?: string;
  logoSize?: number;
  titleFontSize?: number;
  titleFontWeight?: 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  gap?: number;
}

const HeaderLogoTitle: React.FC<HeaderLogoTitleProps> = ({
  logoUri,
  title,
  subtitle,
  logoSize = LOGO_SIZE,
  titleFontSize = FontSize.EXTRA_EXTRA_LARGE,
  titleFontWeight = 'medium',
  gap = Spacing.GAP,
}) => {
  return (
    <Box flexDirection="row" alignItems="center" gap={gap}>
      <Image
        source={{ uri: logoUri }}
        style={[
          styles.logo,
          {
            width: logoSize,
            height: logoSize,
          },
        ]}
      />
      <Box>
        <Text fontSize={titleFontSize} fontWeight={titleFontWeight}>
          {title}
        </Text>
        {subtitle && (
          <Text fontSize={FontSize.SMALL} color="gray">
            {subtitle}
          </Text>
        )}
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  logo: {
    borderRadius: 4,
  },
});

export default HeaderLogoTitle;
