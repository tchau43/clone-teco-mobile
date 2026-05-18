import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Svg, Rect, Defs, RadialGradient, Stop } from 'react-native-svg';

interface SplashBackgroundProps {
  style?: ViewStyle;
}

const SplashBackground: React.FC<SplashBackgroundProps> = ({
  style,
}) => {
  return (
    <Svg
      style={[styles.background, style]}
      viewBox="0 0 393 844"
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs>
        <RadialGradient id="gradientTopRight" cx="100%" cy="0%" r="50%">
          <Stop offset="0%" stopColor="#4ADE80" stopOpacity="0.8" />
          <Stop offset="30%" stopColor="#22C55E" stopOpacity="0.4" />
          <Stop offset="55%" stopColor="#16A34A" stopOpacity="0.15" />
          <Stop offset="100%" stopColor="#11332D" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient id="gradientBottomLeft" cx="0%" cy="100%" r="70%">
          <Stop offset="0%" stopColor="#4ADE80" stopOpacity="0.7" />
          <Stop offset="35%" stopColor="#22C55E" stopOpacity="0.4" />
          <Stop offset="65%" stopColor="#16A34A" stopOpacity="0.15" />
          <Stop offset="100%" stopColor="#11332D" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient id="baseGradient" cx="50%" cy="50%" r="100%">
          <Stop offset="0%" stopColor="#0F2E28" />
          <Stop offset="50%" stopColor="#11332D" />
          <Stop offset="100%" stopColor="#0A1F1A" />
        </RadialGradient>
      </Defs>

      <Rect width="393" height="844" fill="url(#baseGradient)" />
      <Rect width="393" height="844" fill="url(#gradientTopRight)" />
      <Rect width="393" height="844" fill="url(#gradientBottomLeft)" />
    </Svg>
  );
};

const styles = StyleSheet.create({
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
});

export default SplashBackground;
