import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTheme } from '@react-navigation/native';
import React, { useEffect, useMemo, memo } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

const ICON_SIZE = 24;
const MARGIN_HORIZONTAL_PERCENT_BOTTOM_TAB = 5;
const AIM_DURATION = 300;

export const BOTTOM_TAB_HEIGHT =
  Spacing.BASE * 2 + ICON_SIZE + Spacing.BASE / 2 + 16;

type AnimatedTabItemProps = {
  isFocused: boolean;
  onPress: () => void;
  icon: React.ReactNode;
  label: string | ((props: any) => React.ReactNode);
  options: any;
  colors: any;
};

const formatPercentage = (number: number) => `${number}%`;

const AnimatedTabItem: React.FC<AnimatedTabItemProps> = memo(
  ({ isFocused, onPress, icon, label, options, colors }) => {
    const scale = useSharedValue(isFocused ? 1 : 0.9);

    useEffect(() => {
      scale.value = withTiming(isFocused ? 1 : 0.9, {
        duration: AIM_DURATION,
      });
    }, [isFocused, scale]);

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [{ scale: scale.value }],
      };
    });

    return (
      <Animated.View style={[styles.tab, animatedStyle]}>
        <Box
          width={'100%'}
          accessibilityRole="button"
          accessibilityState={isFocused ? { selected: true } : {}}
          accessibilityLabel={options.tabBarAccessibilityLabel}
          onPress={onPress}
          justifyContent={'center'}
          alignItems={'center'}
          paddingY={Spacing.BASE}
          paddingX={Spacing.RADIUS}
          gap={Spacing.BASE / 2}
          flex={1}
        >
          <Box alignItems="center" justifyContent="center">
            {icon}
          </Box>
          <Text
            color={
              isFocused ? colors.bottomTabActiveIcon : colors.bottomTabIcon
            }
            fontSize={FontSize.SMALL}
            align="center"
            numberOfLines={1}
          >
            {typeof label === 'string' ? label : ''}
          </Text>
        </Box>
      </Animated.View>
    );
  }
);

AnimatedTabItem.displayName = 'AnimatedTabItem';

const BottomTab: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const tabCount = state.routes.length;
  const itemWidth = useMemo(
    () =>
      (width - (width * MARGIN_HORIZONTAL_PERCENT_BOTTOM_TAB * 2) / 100) /
      state.routes.length,
    [width, state]
  );
  const activeIndex = useSharedValue(state.index);

  useEffect(() => {
    activeIndex.value = withTiming(state.index, {
      duration: AIM_DURATION,
    });
  }, [state.index, activeIndex]);

  const indicatorStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      activeIndex.value,
      [0, tabCount - 1],
      [0, itemWidth * (tabCount - 1)]
    );

    return {
      transform: [{ translateX }],
    };
  }, [tabCount, itemWidth]);

  return (
    <Box
      flexDirection="row"
      alignItems={'center'}
      backgroundColor={colors.bottomTab}
      position={'absolute'}
      bottom={insets.bottom}
      left={formatPercentage(MARGIN_HORIZONTAL_PERCENT_BOTTOM_TAB)}
      right={formatPercentage(MARGIN_HORIZONTAL_PERCENT_BOTTOM_TAB)}
      borderRadius={BorderRadius.FULL}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.activeTabIndicator,
          {
            width: itemWidth,
            backgroundColor: colors.bottomTabActive,
          },
          indicatorStyle,
        ]}
      />

      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const icon = options.tabBarIcon
          ? options.tabBarIcon({
              focused: isFocused,
              color: isFocused
                ? colors.bottomTabActiveIcon
                : colors.bottomTabIcon,
              size: ICON_SIZE,
            })
          : null;

        return (
          <AnimatedTabItem
            key={route.key}
            isFocused={isFocused}
            onPress={onPress}
            icon={icon}
            label={label}
            options={options}
            colors={colors}
          />
        );
      })}
    </Box>
  );
};

const styles = StyleSheet.create({
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.FULL,
    zIndex: 1,
  },
  activeTabIndicator: {
    position: 'absolute',
    height: '100%',
    borderRadius: BorderRadius.FULL,
    zIndex: 0,
  },
  container: {
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 14.2 / 2,
  },
});

export default BottomTab;
