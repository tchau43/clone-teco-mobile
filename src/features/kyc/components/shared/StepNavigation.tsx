import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

type StepNavigationProps = {
  onContinue: () => void;
  continueDisabled?: boolean;
  continueLoading?: boolean;
  continueText?: any;
  yesNoButtons?: {
    onYes: () => void;
    onNo: () => void;
  };
};

export const StepNavigation: React.FC<StepNavigationProps> = ({
  onContinue,
  continueDisabled = false,
  continueLoading = false,
  continueText,
  yesNoButtons,
}) => {
  const insets = useSafeAreaInsets();
  const { i18n } = useLingui();

  if (yesNoButtons) {
    return (
      <Box
        px={Spacing.PADDING}
        pb={insets.bottom + Spacing.PADDING}
        pt={Spacing.PADDING}
        gap={12}
        flexDirection="row"
      >
        <Box flex={1}>
          <Button
            text={i18n._(msg`Yes`)}
            variant="tertiary"
            onPress={yesNoButtons.onYes}
          />
        </Box>
        <Box flex={1}>
          <Button
            text={i18n._(msg`No, Continue`)}
            variant="primary"
            onPress={yesNoButtons.onNo}
          />
        </Box>
      </Box>
    );
  }

  return (
    <Box
      px={Spacing.PADDING}
      pb={insets.bottom + Spacing.PADDING}
      pt={Spacing.PADDING}
      gap={12}
    >
      <Button
        text={continueText ? i18n._(continueText) : i18n._(msg`Continue`)}
        variant="primary"
        onPress={onContinue}
        disabled={continueDisabled}
        loading={continueLoading}
      />
    </Box>
  );
};
