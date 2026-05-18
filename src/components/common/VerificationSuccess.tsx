import Image from '@d11/react-native-fast-image';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

interface VerificationSuccessProps {
  /** Type of verification - 'email' or 'phone' */
  type: 'email' | 'phone';
  /** Title text */
  title?: string;
  /** Description text */
  description?: string;
  /** Continue button text */
  buttonText?: any;
  /** Continue button press handler */
  onContinue: () => void;
  /** Loading state for continue button */
  loading?: boolean;
}

const VerificationSuccess: React.FC<VerificationSuccessProps> = ({
  type,
  title,
  description,
  buttonText,
  onContinue,
  loading = false,
}) => {
  const { i18n } = useLingui();

  const getImageSource = () => {
    switch (type) {
      case 'email':
        return require('@/assets/images/email-verified.png');
      case 'phone':
        return require('@/assets/images/phone-verified.png');
      default:
        return require('@/assets/images/email-verified.png');
    }
  };

  const getDefaultTitle = () => {
    switch (type) {
      case 'email':
        return i18n._(msg`Email Verified!`);
      case 'phone':
        return i18n._(msg`Phone Verified!`);
      default:
        return i18n._(msg`Verified!`);
    }
  };

  const getDefaultDescription = () => {
    switch (type) {
      case 'email':
        return i18n._(msg`Your email has been successfully verified`);
      case 'phone':
        return i18n._(msg`Your phone number has been successfully verified`);
      default:
        return i18n._(msg`Verification successful`);
    }
  };

  return (
    <Box flex={1} px={Spacing.PADDING}>
      <Box flex={1} justifyContent="center" alignItems="center">
        <Box mb={Spacing.MARGIN}>
          <Image
            source={getImageSource()}
            style={{
              width: 120,
              height: 120,
            }}
            resizeMode="contain"
          />
        </Box>

        <Box mb={Spacing.BASE}>
          <Text
            fontSize={FontSize.TITLE_LARGE}
            fontWeight="bold"
            align="center"
          >
            {title || getDefaultTitle()}
          </Text>
        </Box>

        <Box mb={Spacing.MARGIN}>
          <Text fontSize={FontSize.BASE} color="textSecondary" align="center">
            {description || getDefaultDescription()}
          </Text>
        </Box>
      </Box>

      <Box mb={Spacing.MARGIN}>
        <Button
          text={buttonText ? i18n._(buttonText) : i18n._(msg`Continue`)}
          onPress={onContinue}
          loading={loading}
          variant="primary"
          textStyle={{ fontSize: 18 }}
        />
      </Box>
    </Box>
  );
};

export default VerificationSuccess;
