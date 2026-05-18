import { useTheme } from '@react-navigation/native';
import React, { useEffect, useMemo } from 'react';
import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import Box from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';

export interface PillTab<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface PillTabSelectorProps<T extends string = string> {
  selected: T;
  onSelect: (value: T) => void;
  tabs: PillTab<T>[];
  widthMode?: 'full' | 'dynamic';
  itemWidth?: number;
  backgroundColor?: string;
  activeColor?: string;
  selectedTextColor?: string;
  unselectedTextColor?: string;
  fontSize?: number;
  fontWeight?: 'regular' | 'medium' | 'semiBold' | 'bold';
  containerPadding?: number;
  containerHeight?: number;
}

const ANIMATION_DURATION = 300;
const CONTAINER_PADDING = 4;
const CONTAINER_HEIGHT = 40;

export const PillTabSelector = <T extends string = string>({
  selected,
  onSelect,
  tabs,
  widthMode = 'dynamic',
  itemWidth: customItemWidth,
  backgroundColor,
  activeColor = '#f0fe91',
  selectedTextColor = '#000000',
  unselectedTextColor = '#666666',
  fontSize = FontSize.MEDIUM,
  fontWeight = 'medium',
  containerPadding = 16,
  containerHeight = CONTAINER_HEIGHT,
}: PillTabSelectorProps<T>) => {
  const { colors } = useTheme();
  const tabCount = tabs.length;

  const selectedIndex = useMemo(
    () => tabs.findIndex(tab => tab.value === selected),
    [tabs, selected]
  );

  const activeIndex = useSharedValue(selectedIndex >= 0 ? selectedIndex : 0);

  useEffect(() => {
    if (selectedIndex >= 0 && selectedIndex < tabCount) {
      activeIndex.value = withTiming(selectedIndex, {
        duration: ANIMATION_DURATION,
      });
    }
  }, [selectedIndex, activeIndex, tabCount]);

  const { calculatedItemWidth, calculatedContainerWidth } = useMemo(() => {
    if (widthMode === 'full') {
      const screenWidth = Dimensions.get('window').width;
      const padding = containerPadding * 2;
      const availableWidth = screenWidth - padding;
      const itemW = (availableWidth - CONTAINER_PADDING * 2) / tabCount;

      return {
        calculatedItemWidth: itemW,
        calculatedContainerWidth: availableWidth,
      };
    } else {
      const defaultItemWidth = customItemWidth ?? 52;
      return {
        calculatedItemWidth: defaultItemWidth,
        calculatedContainerWidth:
          defaultItemWidth * tabCount + CONTAINER_PADDING * 2,
      };
    }
  }, [widthMode, tabCount, containerPadding, customItemWidth]);

  const indicatorStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      activeIndex.value,
      [0, tabCount - 1],
      [0, calculatedItemWidth * (tabCount - 1)],
      'clamp'
    );

    return {
      transform: [{ translateX }],
    };
  }, [tabCount, calculatedItemWidth]);

  const containerBackgroundColor = backgroundColor ?? colors.card;

  const itemHeight = containerHeight - 8;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: containerBackgroundColor,
          width: calculatedContainerWidth,
          height: containerHeight,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.activeIndicator,
          {
            width: calculatedItemWidth,
            backgroundColor: activeColor,
            height: itemHeight,
            top: (containerHeight - itemHeight) / 2,
          },
          indicatorStyle,
        ]}
      />

      {tabs.map(tab => {
        const isSelected = selected === tab.value;
        return (
          <TouchableOpacity
            key={tab.value}
            onPress={() => onSelect(tab.value)}
            style={[
              styles.button,
              { width: calculatedItemWidth, height: itemHeight },
            ]}
            activeOpacity={0.7}
          >
            <Box flexDirection="row" alignItems="center" gap={6}>
              <Text
                fontSize={fontSize}
                fontWeight={fontWeight as 'medium' | 'bold'}
                color={isSelected ? selectedTextColor : unselectedTextColor}
              >
                {tab.label}
              </Text>
              {tab.icon}
            </Box>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: BorderRadius.FULL,
    paddingHorizontal: CONTAINER_PADDING,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    left: CONTAINER_PADDING,
    borderRadius: BorderRadius.FULL,
    zIndex: 0,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
});

export default PillTabSelector;
