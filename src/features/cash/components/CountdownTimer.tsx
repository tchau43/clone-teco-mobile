import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import HourglassIcon from '@/assets/icons/HourglassIcon';
import CircularProgress from '@/components/common/CircularProgress';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { useCountdown } from '@/hooks/useCountdown';
import { FontSize } from '@/theme/fonts';



const CARD_PADDING = 10;

interface CountdownTimerProps {
  initialSeconds: number;
  onComplete?: () => void;
  onTick?: (remainingSeconds: number) => void;
  size?: number;
  strokeWidth?: number;
  progressColor?: string;
  trackColor?: string;
  description?: string;
  autoStart?: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  initialSeconds,
  onComplete,
  onTick,
  size = 160,
  strokeWidth = 16,
  progressColor,
  trackColor,
  description = 'Lorem ipsum dolor',
  autoStart = true,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const { progress, remainingSeconds } = useCountdown({
    initialSeconds,
    onComplete,
    onTick,
    enabled: autoStart,
  });

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const cardOffset = strokeWidth + CARD_PADDING;

  return (
    <Box alignItems="center">
      <Box width={size} height={size} position="relative">
        <CircularProgress
          size={size}
          strokeWidth={strokeWidth}
          progress={progress}
          color={progressColor || colors.primary}
          trackColor={trackColor || colors.progressBarBackground}
          duration={1000}
        />

        <Box
          position="absolute"
          top={cardOffset}
          left={cardOffset}
          right={cardOffset}
          bottom={cardOffset}
          borderRadius={(size - cardOffset * 2) / 2}
          bgColor={colors.surface}
          alignItems="center"
          justifyContent="center"
        >
          <Box alignItems="center" style={{ gap: 8 }}>
            <HourglassIcon size={32} color={colors.text} />
            <Text
              fontSize={FontSize.TITLE_LARGE}
              fontWeight="bold"
              color={colors.text}
            >
              {formatTime(remainingSeconds)}
            </Text>
            <Text
              fontSize={FontSize.BASE}
              color={colors.textSecondary}
              align="center"
            >
              {description || i18n._(msg`Lorem ipsum dolor`)}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default CountdownTimer;
