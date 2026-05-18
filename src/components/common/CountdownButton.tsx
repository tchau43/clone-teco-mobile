import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';

import Button from '@/components/common/Button';
import { ButtonVariant } from '@/components/common/Button/types';
import { Box } from '@/components/common/Layout';
import { useCountdown } from '@/hooks/useCountdown';
import { Spacing } from '@/theme/spacing';

export interface CountdownButtonProps {
  text?: string;
  onCountdownEnd?: () => void;
  onResendPress?: () => void;
  initialCountdown?: number;
  disabled?: boolean;
  variant?: ButtonVariant;
}

const CountdownButton: React.FC<CountdownButtonProps> = ({
  text,
  onCountdownEnd,
  onResendPress,
  initialCountdown = 29,
  disabled = false,
  variant = 'tertiary',
}) => {
  const { i18n } = useLingui();
  const displayTextStr = text || i18n._(msg`Resend code`);
  const { remainingSeconds, isRunning, restart } = useCountdown({
    initialSeconds: initialCountdown,
    onComplete: onCountdownEnd,
    enabled: !disabled,
    autoStart: true,
  });

  const handleResendPress = () => {
    if (!isRunning && !disabled && onResendPress) {
      onResendPress();
      restart(initialCountdown);
    }
  };

  const isButtonDisabled = disabled || isRunning;
  const displayText = `${displayTextStr}${remainingSeconds > 0 ? ` (${remainingSeconds})` : ''}`;

  return (
    <Box mb={Spacing.MARGIN}>
      <Button
        text={displayText}
        onPress={handleResendPress}
        disabled={isButtonDisabled}
        variant={variant}
      />
    </Box>
  );
};

export default CountdownButton;
