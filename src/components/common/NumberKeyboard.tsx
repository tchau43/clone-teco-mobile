import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React, { useEffect, useState, useCallback, forwardRef } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { Spacing } from '@/theme/spacing';

export type NumberPadKey =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '0'
  | '.'
  | 'backspace';

interface NumberKeyboardProps {
  onKeyPress: (key: NumberPadKey) => void;
}

export type NumberKeyboardRef = {
  show: () => void;
  hide: () => void;
  isVisible: () => boolean;
};

const NumberKeyboard = forwardRef<NumberKeyboardRef, NumberKeyboardProps>(
  ({ onKeyPress }, ref) => {
    const { colors } = useTheme();
    const [visible, setVisible] = useState(false);
    const height = useSharedValue(0);

    const show = useCallback(() => {
      setVisible(true);
    }, []);

    const hide = useCallback(() => {
      setVisible(false);
    }, []);

    const isVisible = useCallback(() => {
      return visible;
    }, [visible]);

    useEffect(() => {
      if (visible) {
        height.value = withTiming(310, { duration: 200 });
      } else {
        height.value = withTiming(0, { duration: 180 });
      }
    }, [visible, height]);

    React.useImperativeHandle(ref, () => ({
      show,
      hide,
      isVisible,
    }));

    const animatedStyle = useAnimatedStyle(() => ({
      height: height.value,
      overflow: 'hidden',
    }));

    const renderNumberButton = (key: NumberPadKey) => {
      const isSpecialKey = key === 'backspace' || key === '.';
      const buttonStyle = isSpecialKey
        ? styles.specialButton
        : [styles.numberButton, { backgroundColor: colors.backgroundIconCard }];

      if (key === 'backspace') {
        return (
          <Pressable
            key={key}
            style={buttonStyle}
            onPress={() => onKeyPress(key)}
          >
            <Ionicons name="backspace-outline" size={24} color={colors.text} />
          </Pressable>
        );
      }

      return (
        <Pressable key={key} style={buttonStyle} onPress={() => onKeyPress(key)}>
          <Text fontSize={22} fontWeight="normal" color={colors.text}>
            {key}
          </Text>
        </Pressable>
      );
    };

    return (
      <Animated.View style={animatedStyle}>
        <Box
          p={24}
          pt={16}
          style={[
            styles.keyboardContainer,
            { backgroundColor: colors.background },
          ]}
        >
          <Box>
            <Box flexDirection="row" justifyContent="space-between" mb={12} gap={Spacing.BASE}>
              {renderNumberButton('1')}
              {renderNumberButton('2')}
              {renderNumberButton('3')}
            </Box>
            <Box flexDirection="row" justifyContent="space-between" mb={12} gap={Spacing.BASE}>
              {renderNumberButton('4')}
              {renderNumberButton('5')}
              {renderNumberButton('6')}
            </Box>
            <Box flexDirection="row" justifyContent="space-between" mb={12} gap={Spacing.BASE}>
              {renderNumberButton('7')}
              {renderNumberButton('8')}
              {renderNumberButton('9')}
            </Box>
            <Box flexDirection="row" justifyContent="space-between">
              {renderNumberButton('.')}
              {renderNumberButton('0')}
              {renderNumberButton('backspace')}
            </Box>
          </Box>
        </Box>
      </Animated.View>
    );
  }
);

NumberKeyboard.displayName = 'NumberKeyboard';

const styles = StyleSheet.create({
  numberButton: {
    flex: 1,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  specialButton: {
    flex: 1,
    height: 60,
    backgroundColor: 'transparent',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyboardContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
});

export default NumberKeyboard;
