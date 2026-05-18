import { LinearGradient } from 'expo-linear-gradient';
import { usePathname } from 'expo-router';
import React from 'react';
import type { ReactNode } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import type { ScrollViewProps, StyleProp, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Box from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

import { BOTTOM_TAB_HEIGHT } from './BottomTab';
import RadialGradientBackground from './RadialGradientBackground';

export interface ScreenContainerProps {
  children: ReactNode;
  header?: ReactNode;
  scrollable?: boolean;
  scrollViewProps?: Omit<ScrollViewProps, 'children'>;
  withGradient?: boolean;
  gradientHeightMultiplier?: number;
  gradientBounceHeight?: number;
  bottomPadding?: number;
  bottomSpacing?: number;
  backgroundColor?: string;
  disableSafeAreaTop?: boolean;
  includeSafeAreaBottom?: boolean;
  floatingBottom?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

const useIsTabScreen = (): boolean => {
  const pathname = usePathname();

  const tabRoutes = ['/', '/invest', '/portfolio', '/academy'];

  return tabRoutes.includes(pathname);
};

const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  header,
  scrollable = true,
  scrollViewProps,
  withGradient = true,
  gradientHeightMultiplier = 2,
  gradientBounceHeight = 200,
  bottomPadding,
  bottomSpacing = Spacing.MARGIN,
  backgroundColor = '#f1f5f8',
  disableSafeAreaTop = false,
  includeSafeAreaBottom = false,
  floatingBottom,
  style,
}) => {
  const insets = useSafeAreaInsets();
  const isTabScreen = useIsTabScreen();

  const calculatedBottomPadding = !scrollable
    ? 0
    : (bottomPadding ??
      (isTabScreen
        ? BOTTOM_TAB_HEIGHT + insets.bottom + bottomSpacing
        : bottomSpacing));

  const ContentWrapper = scrollable ? ScrollView : View;

  return (
    <Box flex={1} backgroundColor={backgroundColor} style={style}>
      <ContentWrapper
        style={styles.contentWrapper}
        {...(scrollable ? scrollViewProps : {})}
      >
        {withGradient && (
          <RadialGradientBackground
            scrollable={scrollable}
            heightMultiplier={gradientHeightMultiplier}
            bounceExtraHeight={gradientBounceHeight}
          />
        )}

        <Box
          flex={1}
          marginTop={disableSafeAreaTop ? 0 : insets.top}
          paddingBottom={includeSafeAreaBottom ? insets.bottom : 0}
        >
          {header}

          {children}

          <Box height={calculatedBottomPadding} />
        </Box>
      </ContentWrapper>

      {floatingBottom && (
        <Box style={styles.floatingBottom}>{floatingBottom}</Box>
      )}

      {scrollable && (
        <LinearGradient
          start={{ x: 1, y: 0 }}
          end={{ x: 1, y: 1 }}
          colors={['hsla(0,0%,100%,0)', '#ffffff']}
          style={[
            styles.bottomFade,
            { height: insets.bottom + Spacing.PADDING },
          ]}
          pointerEvents="none"
        />
      )}
    </Box>
  );
};

const styles = StyleSheet.create({
  contentWrapper: {
    flex: 1,
  },
  floatingBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    paddingHorizontal: Spacing.PADDING,
    marginBottom: Spacing.PADDING,
  },
  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
});

export default ScreenContainer;
