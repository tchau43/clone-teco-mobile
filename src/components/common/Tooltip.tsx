import { useTheme } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface TooltipProps {
  children: React.ReactElement;
  content: React.ReactNode;
  visible: boolean;
  onClose: () => void;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  backgroundColor?: string;
  arrowSize?: number;
}

const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  visible,
  onClose,
  placement = 'top',
  backgroundColor,
  arrowSize = 6,
}) => {
  const { colors } = useTheme();
  const defaultBackgroundColor = colors.surface;
  const defaultShadowColor = colors.textSecondary;

  const childRef = useRef<View>(null);

  const [childLayout, setChildLayout] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const [tooltipSize, setTooltipSize] = useState({ width: 0, height: 0 });
  const [isReady, setIsReady] = useState(false);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.9);

  useEffect(() => {
    if (visible && childRef.current) {
      childRef.current.measureInWindow((x, y, width, height) => {
        setChildLayout({ x, y, width, height });
      });
      setIsReady(false);
      setTooltipSize({ width: 0, height: 0 });
    }
  }, [visible]);

  useEffect(() => {
    if (visible && isReady) {
      opacity.value = withTiming(1, { duration: 200 });
      scale.value = withTiming(1, { duration: 200 });
    } else {
      opacity.value = withTiming(0, { duration: 150 });
      scale.value = withTiming(0.9, { duration: 150 });
    }
  }, [visible, isReady, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const handleTooltipLayout = (event: any) => {
    const { width, height } = event.nativeEvent.layout;
    setTooltipSize({ width, height });
    if (width > 0 && height > 0) {
      setIsReady(true);
    }
  };

  const getTooltipPosition = () => {
    const offset = 8;
    const { x, y, width, height } = childLayout;
    const { width: tooltipWidth, height: tooltipHeight } = tooltipSize;

    const centerX = x + width / 2;
    const centerY = y + height / 2;

    switch (placement) {
      case 'top':
        return {
          left: centerX - tooltipWidth / 2,
          top: y - tooltipHeight - offset,
        };
      case 'bottom':
        return {
          left: centerX - tooltipWidth / 2,
          top: y + height + offset,
        };
      case 'left':
        return {
          left: x - tooltipWidth - offset,
          top: centerY - tooltipHeight / 2,
        };
      case 'right':
        return {
          left: x + width + offset,
          top: centerY - tooltipHeight / 2,
        };
      default:
        return {
          left: centerX - tooltipWidth / 2,
          top: y - tooltipHeight - offset,
        };
    }
  };

  const getArrowStyle = (): ViewStyle => {
    const baseArrow: ViewStyle = {
      position: 'absolute',
      width: 0,
      height: 0,
      backgroundColor: 'transparent',
      borderStyle: 'solid',
    };

    switch (placement) {
      case 'top':
        return {
          ...baseArrow,
          bottom: -arrowSize,
          left: '58%',
          marginLeft: -arrowSize,
          borderLeftWidth: arrowSize,
          borderRightWidth: arrowSize,
          borderTopWidth: arrowSize,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          borderTopColor: backgroundColor,
        };
      case 'bottom':
        return {
          ...baseArrow,
          top: -arrowSize,
          left: '50%',
          marginLeft: -arrowSize,
          borderLeftWidth: arrowSize,
          borderRightWidth: arrowSize,
          borderBottomWidth: arrowSize,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          borderBottomColor: backgroundColor,
        };
      case 'left':
        return {
          ...baseArrow,
          right: -arrowSize,
          top: '50%',
          marginTop: -arrowSize,
          borderTopWidth: arrowSize,
          borderBottomWidth: arrowSize,
          borderLeftWidth: arrowSize,
          borderTopColor: 'transparent',
          borderBottomColor: 'transparent',
          borderLeftColor: backgroundColor,
        };
      case 'right':
        return {
          ...baseArrow,
          left: -arrowSize,
          top: '50%',
          marginTop: -arrowSize,
          borderTopWidth: arrowSize,
          borderBottomWidth: arrowSize,
          borderRightWidth: arrowSize,
          borderTopColor: 'transparent',
          borderBottomColor: 'transparent',
          borderRightColor: backgroundColor,
        };
      default:
        return baseArrow;
    }
  };

  return (
    <>
      <View ref={childRef}>{children}</View>

      {visible && (
        <Modal transparent visible={visible} onRequestClose={onClose}>
          <TouchableWithoutFeedback onPress={onClose}>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <Animated.View
                  onLayout={handleTooltipLayout}
                  style={[
                    styles.tooltipContainer,
                    {
                      backgroundColor: backgroundColor || defaultBackgroundColor,
                      shadowColor: defaultShadowColor,
                      ...getTooltipPosition(),
                    },
                    animatedStyle,
                  ]}
                >
                  {content}
                  <View
                    style={[
                      getArrowStyle(),
                      { borderTopColor: backgroundColor || defaultBackgroundColor }
                    ]}
                  />
                </Animated.View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  tooltipContainer: {
    position: 'absolute',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    maxWidth: 200,
  },
});

export default Tooltip;
