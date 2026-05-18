import { useTheme } from '@react-navigation/native';
import React, { useMemo } from 'react';
import type { ColorValue, TextProps as RNTextProps } from 'react-native';
import { Text as RNText } from 'react-native';

import { fonts } from '@/theme/fonts';

export type FontFamily = 'HelveticaNeue';
export type FontWeight =
  | 'thin'
  | 'light'
  | 'normal'
  | 'medium'
  | 'semibold'
  | 'bold';

export interface TextProps extends RNTextProps {
  fontSize?: number;
  fontFamily?: FontFamily;
  fontWeight?: FontWeight;
  italic?: boolean;
  underline?: boolean;
  align?: 'auto' | 'left' | 'right' | 'center' | undefined;
  color?: ColorValue;
}

export const getFontFamily = (
  family: FontFamily = 'HelveticaNeue',
  fontWeight: FontWeight = 'normal',
  italic = false
): string => {
  switch (fontWeight) {
    case 'thin':
      return fonts.HelveticaNeue.Thin;
    case 'light':
      return fonts.HelveticaNeue.Light;
    case 'normal':
      return fonts.HelveticaNeue.Regular;
    case 'medium':
      return fonts.HelveticaNeue.Medium;
    case 'semibold':
    case 'bold':
      return fonts.HelveticaNeue.Bold;
    default:
      return fonts.HelveticaNeue.Regular;
  }
};

const Text: React.FC<TextProps> = ({
  children,
  fontSize,
  fontFamily = 'HelveticaNeue',
  fontWeight,
  italic,
  underline,
  align = 'auto',
  color,
  style,
  ...props
}) => {
  const { colors } = useTheme();

  const computedFontFamily = useMemo(
    () => getFontFamily(fontFamily, fontWeight, italic),
    [fontFamily, fontWeight, italic]
  );

  return (
    <RNText
      style={[
        { fontFamily: computedFontFamily },
        { color: color ?? colors.text },
        { textAlign: align ?? align },
        { textDecorationLine: underline ? 'underline' : 'none' },
        fontSize
          ? {
              fontSize,
              lineHeight: fontSize * 1.25,
            }
          : undefined,
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

export default Text;
