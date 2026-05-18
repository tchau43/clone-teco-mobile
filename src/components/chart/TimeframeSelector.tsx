import { useTheme } from '@react-navigation/native';
import React, { useEffect, useMemo } from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';


export type Timeframe = '1D' | '1W' | '1M' | 'YTD' | '1Y' | 'ALL';

interface TimeframeSelectorProps {
  selected: Timeframe;
  onSelect: (timeframe: Timeframe) => void;
  options?: Timeframe[];
  fullWidth?: boolean;
}

const defaultTimeframes: Timeframe[] = ['1D', '1W', '1M', 'YTD', '1Y', 'ALL'];
const ANIMATION_DURATION = 300;
const CONTAINER_PADDING = 4;
const ITEM_HEIGHT = 32;
const CONTAINER_HEIGHT = 40;

const TimeframeSelector: React.FC<TimeframeSelectorProps> = React.memo(({
  selected,
  onSelect,
  options,
  fullWidth = false,
}) => {
  const timeframes = options ?? defaultTimeframes;
  const { colors } = useTheme();
  const timeframeCount = timeframes.length;

  const selectedIndex = useMemo(
    () => timeframes.findIndex(tf => tf === selected),
    [timeframes, selected]
  );

  const activeIndex = useSharedValue(selectedIndex);

  useEffect(() => {
    activeIndex.value = withTiming(selectedIndex, {
      duration: ANIMATION_DURATION,
    });
  }, [selectedIndex, activeIndex]);

  // Calculate dynamic item width based on full width option
  const { itemWidth, containerWidth } = useMemo(() => {
    if (fullWidth) {
      const screenWidth = Dimensions.get('window').width;
      const padding = 32; // 16px on each side
      const availableWidth = screenWidth - padding;
      const calculatedItemWidth = (availableWidth - CONTAINER_PADDING * 2) / timeframeCount;

      return {
        itemWidth: calculatedItemWidth,
        containerWidth: availableWidth,
      };
    } else {
      const defaultItemWidth = 52;
      return {
        itemWidth: defaultItemWidth,
        containerWidth: defaultItemWidth * timeframeCount + CONTAINER_PADDING * 2,
      };
    }
  }, [fullWidth, timeframeCount]);

  const indicatorStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      activeIndex.value,
      [0, timeframeCount - 1],
      [0, itemWidth * (timeframeCount - 1)]
    );

    return {
      transform: [{ translateX }],
    };
  }, [timeframeCount, itemWidth]);

  return (
    <View
      style={[styles.container, { backgroundColor: colors.card, width: containerWidth }]}
    >
      <Animated.View style={[styles.activeIndicator, { width: itemWidth, backgroundColor: colors.accent }, indicatorStyle]} />

      {timeframes.map(timeframe => {
        const isSelected = selected === timeframe;
        return (
          <TouchableOpacity
            key={timeframe}
            onPress={() => onSelect(timeframe)}
            style={[styles.button, { width: itemWidth }]}
            activeOpacity={0.7}
          >
            <Text
              fontSize={FontSize.EXTRA_SMALL}
              fontWeight="medium"
              color={isSelected ? colors.text : colors.textSecondary}
            >
              {timeframe}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.selected === nextProps.selected &&
    prevProps.fullWidth === nextProps.fullWidth &&
    prevProps.options?.length === nextProps.options?.length
  );
});
TimeframeSelector.displayName = 'TimeframeSelector';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: BorderRadius.FULL,
    height: CONTAINER_HEIGHT,
    marginTop: 16,
    paddingHorizontal: CONTAINER_PADDING,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    height: ITEM_HEIGHT,
    top: (CONTAINER_HEIGHT - ITEM_HEIGHT) / 2,
    left: CONTAINER_PADDING,
    borderRadius: BorderRadius.FULL,
    zIndex: 0,
  },
  button: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
});

export default TimeframeSelector;
