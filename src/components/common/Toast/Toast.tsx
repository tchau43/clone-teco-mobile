import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { Pressable } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import Box from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { colors } from '@/theme/colors';

import type { ToastConfig } from './types';

interface ToastProps extends ToastConfig {
  onDismiss: (id: string) => void;
}

const TOAST_ICONS = {
  info: 'information-circle-outline' as const,
  success: 'checkmark-circle-outline' as const,
  error: 'close-circle-outline' as const,
  warning: 'warning-outline' as const,
};

const TOAST_COLORS = {
  info: {
    bg: colors.white,
    icon: colors.darkGreen,
    text: colors.black,
  },
  success: {
    bg: '#E8F9EE',
    icon: colors.green,
    text: colors.darkGreen,
  },
  error: {
    bg: '#FEF0F0',
    icon: colors.red,
    text: colors.red,
  },
  warning: {
    bg: '#FFFBEB',
    icon: colors.darkGreen,
    text: colors.darkGreen,
  },
};

const Toast: React.FC<ToastProps> = ({
  id,
  type,
  title,
  message,
  duration = 3000,
  position = 'top',
  onDismiss,
}) => {
  const translateY = useSharedValue(position === 'top' ? -200 : 200);
  const opacity = useSharedValue(0);
  const startY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withSpring(0, {
      damping: 20,
      stiffness: 180,
      mass: 0.8,
    });
    opacity.value = withTiming(1, { duration: 250 });

    const timer = setTimeout(() => {
      handleDismiss();
    }, duration);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDismiss = () => {
    translateY.value = withTiming(
      position === 'top' ? -200 : 200,
      { duration: 300 },
      finished => {
        if (finished) {
          scheduleOnRN(onDismiss, id);
        }
      }
    );
    opacity.value = withTiming(0, { duration: 300 });
  };

  const panGesture = Gesture.Pan()
    .onStart(() => {
      startY.value = translateY.value;
    })
    .onUpdate(event => {
      if (position === 'top' && event.translationY < 0) {
        translateY.value = startY.value + event.translationY;
      } else if (position === 'bottom' && event.translationY > 0) {
        translateY.value = startY.value + event.translationY;
      }
    })
    .onEnd(event => {
      const velocity = position === 'top' ? event.velocityY : -event.velocityY;
      const translation =
        position === 'top' ? event.translationY : -event.translationY;

      if (translation < -50 || velocity < -500) {
        translateY.value = withTiming(
          position === 'top' ? -200 : 200,
          { duration: 300 },
          finished => {
            if (finished) scheduleOnRN(onDismiss, id);
          }
        );
        opacity.value = withTiming(0, { duration: 300 });
      } else {
        translateY.value = withSpring(0, {
          damping: 20,
          stiffness: 180,
          mass: 0.8,
        });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const colorConfig = TOAST_COLORS[type];

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={[
          {
            position: 'absolute',
            ...(position === 'top' ? { top: 60 } : { bottom: 60 }),
            left: 16,
            right: 16,
            zIndex: 9999,
          },
          animatedStyle,
        ]}
      >
        <Box
          bgColor={colorConfig.bg}
          rounded={16}
          px={16}
          py={14}
          flexDirection="row"
          alignItems="flex-start"
          gap={12}
          style={{
            shadowColor: colors.black,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 5,
          }}
        >
          <Ionicons
            name={TOAST_ICONS[type]}
            size={24}
            color={colorConfig.icon}
          />

          <Box flex={1} gap={2}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '700',
                color: colorConfig.text,
                fontFamily: 'NunitoSans_700Bold',
              }}
            >
              {title}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: colors.darkGray,
                fontFamily: 'NunitoSans_400Regular',
              }}
            >
              {message}
            </Text>
          </Box>

          <Pressable onPress={handleDismiss} hitSlop={8}>
            <Ionicons name="close" size={20} color={colors.mediumGray} />
          </Pressable>
        </Box>
      </Animated.View>
    </GestureDetector>
  );
};

export default Toast;
