import { Feather } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, memo } from 'react';
import { TouchableOpacity, StyleSheet, View, Image } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';

import ArrowDownIcon from '@/assets/icons/ArrowDownIcon';
import ArrowUpIcon from '@/assets/icons/ArrowUpIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

import type { FavouriteStock } from '../types';

type RenderItemParams = {
  drag: () => void;
  isActive: boolean;
};

interface FavouriteItemProps {
  item: FavouriteStock;
  isEditMode: boolean;
  dragParams?: RenderItemParams;
  onPress?: (item: FavouriteStock) => void;
  onDelete?: (item: FavouriteStock) => void;
}

const SWIPE_THRESHOLD = -60;
const DELETE_BUTTON_WIDTH = 80;
const MAX_SWIPE_WIDTH = 120;

const formatCurrency = (value: number): string => {
  return (
    '$' +
    value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
};

export const FavouriteItem: React.FC<FavouriteItemProps> = memo(
  ({ item, isEditMode, dragParams, onPress, onDelete }) => {
    const { colors } = useTheme();
    const translateX = useSharedValue(0);
    const startX = useSharedValue(0);

    const handlePress = useCallback(() => {
      onPress?.(item);
    }, [item, onPress]);

    const handleDelete = useCallback(() => {
      onDelete?.(item);
    }, [item, onDelete]);

    // Swipe gesture - only enabled in edit mode
    const panGesture = Gesture.Pan()
      .enabled(isEditMode)
      .activeOffsetX([-10, 10])
      .onStart(() => {
        startX.value = translateX.value;
      })
      .onUpdate(event => {
        const newValue = startX.value + event.translationX;
        translateX.value = Math.max(Math.min(newValue, 0), -MAX_SWIPE_WIDTH);
      })
      .onEnd(() => {
        if (translateX.value < SWIPE_THRESHOLD) {
          translateX.value = withSpring(-DELETE_BUTTON_WIDTH, {
            damping: 25,
            stiffness: 150,
          });
        } else {
          translateX.value = withSpring(0, { damping: 25, stiffness: 150 });
        }
      });

    const contentAnimatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: translateX.value }],
    }));

    const deleteButtonAnimatedStyle = useAnimatedStyle(() => {
      const progress = interpolate(
        translateX.value,
        [-DELETE_BUTTON_WIDTH / 2, 0],
        [1, 0],
        Extrapolation.CLAMP
      );

      return {
        opacity: progress,
        transform: [{ scale: interpolate(progress, [0, 1], [0.8, 1]) }],
      };
    });

    const deleteBackgroundAnimatedStyle = useAnimatedStyle(() => {
      const width = Math.abs(translateX.value);
      return { width };
    });

    const wrapperAnimatedStyle = useAnimatedStyle(() => {
      return {
        marginLeft: Spacing.PADDING + translateX.value,
      };
    });

    const isPositive = item.changePercent >= 0;
    const changeColor = isPositive
      ? colors.priceChangeUp
      : colors.priceChangeDown;
    const logoUrl = item.logoUrl;

    const renderContent = () => (
      <Box flexDirection="row" p={Spacing.GAP} alignItems="center">
        {isEditMode && (
          <TouchableOpacity
            onLongPress={dragParams?.drag}
            delayLongPress={100}
            style={styles.dragHandle}
          >
            <Feather name="menu" size={20} color={colors.textTertiary} />
          </TouchableOpacity>
        )}
        <Box
          w={44}
          h={44}
          borderRadius={BorderRadius.MEDIUM}
          alignItems="center"
          justifyContent="center"
          mr={Spacing.GAP}
          bgColor={colors.background}
          style={styles.logoContainer}
        >
          {logoUrl ? (
            <Image source={{ uri: logoUrl }} style={styles.logo} />
          ) : (
            <Text
              fontSize={14}
              color={colors.text}
              style={styles.tickerPlaceholder}
            >
              {item.ticker.substring(0, 2)}
            </Text>
          )}
        </Box>
        <Box flex={1}>
          <Text fontSize={16} color={colors.text} style={styles.ticker}>
            {item.ticker}
          </Text>
          <Text fontSize={13} fontWeight="medium" color={colors.onSecondary}>
            {formatCurrency(item.value)}
          </Text>
        </Box>
        <Box flexDirection="row" alignItems="center" gap={Spacing.BASE / 2}>
          {isPositive ? (
            <ArrowUpIcon width={16} height={16} color={changeColor} />
          ) : (
            <ArrowDownIcon width={16} height={16} color={changeColor} />
          )}
          <Text color={changeColor} fontSize={13} fontWeight="medium">
            {isPositive ? '+' : '-'}
            {Math.abs(item.changePercent).toFixed(2)}%
          </Text>
        </Box>
      </Box>
    );
    if (isEditMode) {
      return (
        <Animated.View
          style={[
            styles.wrapper,
            wrapperAnimatedStyle,
            dragParams?.isActive && styles.activeItem,
          ]}
        >
          <GestureDetector gesture={panGesture}>
            <Animated.View style={styles.container}>
              <View
                style={[
                  styles.backgroundContainer,
                  { backgroundColor: colors.card },
                ]}
              >
                <Animated.View
                  style={[
                    styles.deleteBackground,
                    deleteBackgroundAnimatedStyle,
                  ]}
                >
                  <Animated.View
                    style={[styles.deleteButton, deleteButtonAnimatedStyle]}
                  >
                    <TouchableOpacity
                      onPress={handleDelete}
                      style={styles.deleteButtonInner}
                      activeOpacity={0.7}
                    >
                      <Feather name="trash-2" size={20} color="#FFFFFF" />
                    </TouchableOpacity>
                  </Animated.View>
                </Animated.View>
                <Animated.View
                  style={[
                    styles.contentContainer,
                    { backgroundColor: colors.card },
                    contentAnimatedStyle,
                  ]}
                >
                  <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
                    {renderContent()}
                  </TouchableOpacity>
                </Animated.View>
              </View>
            </Animated.View>
          </GestureDetector>
        </Animated.View>
      );
    }

    return (
      <Animated.View style={styles.wrapper}>
        <View
          style={[styles.backgroundContainer, { backgroundColor: colors.card }]}
        >
          <TouchableOpacity
            onPress={handlePress}
            activeOpacity={0.7}
            style={[styles.contentContainer, { backgroundColor: colors.card }]}
          >
            {renderContent()}
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  }
);

FavouriteItem.displayName = 'FavouriteItem';

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.BASE,
    marginHorizontal: Spacing.PADDING,
  },
  container: {
    overflow: 'hidden',
    borderRadius: BorderRadius.LARGE,
  },
  backgroundContainer: {
    borderRadius: BorderRadius.LARGE,
    overflow: 'hidden',
    position: 'relative',
  },
  contentContainer: {
    borderRadius: BorderRadius.LARGE,
  },
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: Spacing.RADIUS,
    borderBottomRightRadius: Spacing.RADIUS,
  },
  deleteButton: {
    width: DELETE_BUTTON_WIDTH,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dragHandle: {
    paddingRight: Spacing.GAP,
    paddingVertical: 8,
  },
  logoContainer: {
    overflow: 'hidden',
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  tickerPlaceholder: {
    fontWeight: '700',
  },
  ticker: {
    fontWeight: '600',
  },
  activeItem: {
    opacity: 0.9,
    transform: [{ scale: 1.02 }],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
});
