import React from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Svg, {
  Defs,
  RadialGradient,
  Stop,
  Rect,
} from 'react-native-svg';

export interface RadialGradientBackgroundProps {
  scrollable?: boolean;
  heightMultiplier?: number;
  bounceExtraHeight?: number;
}

const RadialGradientBackground: React.FC<RadialGradientBackgroundProps> = ({
  scrollable = false,
  heightMultiplier = 2,
  bounceExtraHeight = 200,
}) => {
  const { width, height } = useWindowDimensions();
  // // useTheme()
  const gradientHeight = scrollable ? height * heightMultiplier : height;
  const BOUNCE_EXTRA_HEIGHT = bounceExtraHeight;

  return (
    <Svg
      width={width}
      height={
        scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight
      }
      style={
        scrollable
          ? [styles.scrollable, { top: -BOUNCE_EXTRA_HEIGHT }]
          : StyleSheet.absoluteFill
      }
    >
      <Defs>
        <RadialGradient id="gradient1" cx="50%" cy="8%" rx="80%" ry="30%">
          <Stop offset="0%" stopColor="#36D86C" stopOpacity="0.7" />
          <Stop offset="30%" stopColor="#6EE89A" stopOpacity="0.6" />
          <Stop offset="70%" stopColor="#A8F5C7" stopOpacity="0.4" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient id="gradient2" cx="85%" cy="8%" rx="80%" ry="30%">
          <Stop offset="0%" stopColor="#EDFF80" stopOpacity="0.7" />
          <Stop offset="30%" stopColor="#F3FFA3" stopOpacity="0.6" />
          <Stop offset="70%" stopColor="#F9FFC6" stopOpacity="0.4" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient id="gradient1b" cx="50%" cy="5%" rx="45%" ry="25%">
          <Stop offset="0%" stopColor="#EDFF80" stopOpacity="0.6" />
          <Stop offset="50%" stopColor="#F0FF9F" stopOpacity="0.3" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient
          id="gradient5"
          cx="50%"
          cy="5%"
          rx="60%"
          ry="40%"
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset="0%" stopColor="#F0F8FF" stopOpacity="0.8" />
          <Stop offset="30%" stopColor="#F5FFF8" stopOpacity="0.5" />
          <Stop offset="70%" stopColor="#FAFFFA" stopOpacity="0.2" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient
          id="gradient3"
          cx="0%"
          cy="45%"
          rx="30%"
          ry="30%"
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset="0%" stopColor="#EDFF80" stopOpacity="0.2" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient
          id="gradient4"
          cx="100%"
          cy="65%"
          rx="30%"
          ry="30%"
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset="0%" stopColor="#36D86C" stopOpacity="0.2" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient
          id="gradient5"
          cx="0%"
          cy="85%"
          rx="30%"
          ry="30%"
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset="0%" stopColor="#36D86C" stopOpacity="0.2" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient
          id="gradient6"
          cx="100%"
          cy="95%"
          rx="30%"
          ry="30%"
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset="0%" stopColor="#EDFF80" stopOpacity="0.2" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Rect
        width={width}
        height={
          scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight
        }
        fill="#f1f5f8"
      />

      <Rect
        width={width}
        height={
          (scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight) *
          0.7
        }
        fill="url(#gradient1)"
      />
      <Rect
        width={width}
        height={
          (scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight) *
          0.7
        }
        fill="url(#gradient2)"
      />
      <Rect
        width={width}
        height={
          (scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight) *
          0.35
        }
        fill="url(#gradient1b)"
      />

      <Rect
        width={width}
        height={
          scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight
        }
        fill="url(#gradient3)"
      />
      <Rect
        width={width}
        height={
          scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight
        }
        fill="url(#gradient4)"
      />
      <Rect
        width={width}
        height={
          scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight
        }
        fill="url(#gradient5)"
      />
      <Rect
        width={width}
        height={
          scrollable ? gradientHeight + BOUNCE_EXTRA_HEIGHT : gradientHeight
        }
        fill="url(#gradient6)"
      />
    </Svg>
  );
};

const styles = StyleSheet.create({
  scrollable: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: -1,
  },
});

export default RadialGradientBackground;
