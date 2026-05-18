import { Feather } from '@expo/vector-icons';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { Spacing } from '@/theme/spacing';
import { formatNotificationTime } from '@/utils/time';

import { useDeleteNotification } from '../hooks/useDeleteNotification';
import type { Notification } from '../types';
import { getNotificationConfig } from '../utils/notificationHelpers';

interface NotificationItemProps {
  notification: Notification;
  onPress?: (notification: Notification) => void;
}

const SWIPE_THRESHOLD = -60;
const DELETE_BUTTON_WIDTH = 80;
const MAX_SWIPE_WIDTH = 120;
const COLLAPSE_DURATION = 250;

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onPress,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const config = getNotificationConfig(notification.type);

  const translateX = useSharedValue(0);
  const startX = useSharedValue(0);
  const itemHeight = useSharedValue(-1);
  const collapseHeight = useSharedValue(1);
  const collapseOpacity = useSharedValue(1);

  const { mutate: deleteNotification } = useDeleteNotification();

  const handlePress = useCallback(() => {
    onPress?.(notification);
  }, [notification, onPress]);

  const handleDelete = useCallback(() => {
    collapseOpacity.value = withTiming(0, { duration: COLLAPSE_DURATION });
    collapseHeight.value = withTiming(
      0,
      { duration: COLLAPSE_DURATION },
      () => {
        runOnJS(deleteNotification)(notification.id);
      }
    );
  }, [notification.id, deleteNotification, collapseOpacity, collapseHeight]);

  const panGesture = Gesture.Pan()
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

  const collapseAnimatedStyle = useAnimatedStyle(() => {
    if (itemHeight.value < 0) {
      return { opacity: collapseOpacity.value, marginBottom: Spacing.BASE };
    }
    return {
      height: itemHeight.value * collapseHeight.value,
      marginBottom: Spacing.BASE * collapseHeight.value,
      opacity: collapseOpacity.value,
      overflow: 'hidden',
    };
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

    return {
      width,
    };
  });

  const wrapperAnimatedStyle = useAnimatedStyle(() => {
    return {
      marginLeft: Spacing.PADDING + translateX.value,
    };
  });

  return (
    <Animated.View
      style={[styles.outerWrapper, collapseAnimatedStyle]}
      onLayout={e => {
        if (itemHeight.value < 0) {
          itemHeight.value = e.nativeEvent.layout.height;
        }
      }}
    >
      <Animated.View style={[styles.wrapper, wrapperAnimatedStyle]}>
        <GestureDetector gesture={panGesture}>
          <Animated.View style={styles.container}>
            <View
              style={[
                styles.backgroundContainer,
                { backgroundColor: colors.card },
              ]}
            >
              <Animated.View
                style={[styles.deleteBackground, deleteBackgroundAnimatedStyle]}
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

              <AnimatedTouchable
                onPress={handlePress}
                activeOpacity={0.7}
                style={[
                  styles.contentContainer,
                  { backgroundColor: colors.card },
                  contentAnimatedStyle,
                ]}
              >
                <Box flexDirection="row" p={Spacing.GAP} alignItems="center">
                  <Box
                    w={40}
                    h={40}
                    borderRadius={20}
                    alignItems="center"
                    justifyContent="center"
                    mr={3}
                  >
                    <Feather
                      name={config.icon as any}
                      size={20}
                      color={
                        notification.isRead ? colors.textTertiary : colors.text
                      }
                    />
                  </Box>

                  <Box flex={1} mr={3}>
                    <Box mb={1}>
                      <Text
                        fontSize={15}
                        color={colors.text}
                        style={styles.title}
                      >
                        {notification.title}
                      </Text>
                    </Box>
                    <Text
                      fontSize={13}
                      color={colors.textSecondary}
                      numberOfLines={2}
                      style={notification.isRead && styles.viewedText}
                    >
                      {notification.body}
                    </Text>
                  </Box>

                  <Text
                    fontSize={12}
                    color={colors.textTertiary}
                    style={notification.isRead && styles.viewedText}
                  >
                    {formatNotificationTime(notification.createdAt, i18n)}
                  </Text>
                </Box>
              </AnimatedTouchable>
            </View>
          </Animated.View>
        </GestureDetector>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  outerWrapper: {},
  wrapper: {
    marginHorizontal: Spacing.PADDING,
  },
  container: {
    overflow: 'hidden',
    borderRadius: Spacing.PADDING,
  },
  backgroundContainer: {
    borderRadius: Spacing.PADDING,
    overflow: 'hidden',
    position: 'relative',
  },
  contentContainer: {
    borderRadius: Spacing.PADDING,
  },
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: Spacing.PADDING,
    borderBottomRightRadius: Spacing.PADDING,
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
  title: {
    fontWeight: '600',
  },
  viewedText: {
    opacity: 0.6,
  },
});
