import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import React, { useState, useRef, useCallback } from 'react';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/common/Button';
import Checkbox from '@/components/common/Checkbox';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { ReviewAgreementBottomSheet } from '@/features/kyc/components/review-agreements';
import { StepHeader } from '@/features/kyc/components/shared';
import { useStepAnimation } from '@/features/kyc/hooks';
import { Spacing } from '@/theme/spacing';

const ReviewAgreementsScreen = () => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [alpacaAgreed, setAlpacaAgreed] = useState(false);
  const [taxFormAgreed, setTaxFormAgreed] = useState(false);
  const agreementBottomSheetRef = useRef<BottomSheetModal>(null);
  const [agreement, setAgreement] = useState<{
    title: string;
    content: string;
    onConfirm?: () => void;
  }>({
    title: '',
    content: '',
    onConfirm: undefined,
  });

  const { titleAnimatedStyle, contentAnimatedStyle } = useStepAnimation();
  const { i18n } = useLingui();

  const alpacaAgreementContent =
    i18n._(msg`I have read, understood, and agree to be bound by Alpaca Securities LLC and [your legal entity] account terms, and all other terms, disclosures and disclaimers applicable to me, as referenced in the **Alpaca Customer Agreement**. I also acknowledge that the Alpaca Customer Agreement contains a pre-dispute arbitration clause in Section 43.

## US Tax Acknowledgement:

Under penalties of perjury, I declare that I have examined the information on this form and to the best of my knowledge and belief it is true, correct, and complete. I further certify under penalties of perjury that:

- I am the individual that is the beneficial owner (or am authorized to sign for the individual that is the beneficial owner) of all the income or proceeds to which this form relates or am using this form to document myself for chapter 4 purposes;

- The person named on line 1 of this form is not a U.S. person;

- This form relates to:
  (a) income not effectively connected with the conduct of a trade or business in the United States;
  (b) income effectively connected with the conduct of a trade or business in the United States but is not subject to tax under an applicable income tax treaty;
  (c) the partner's share of a partnership's effectively connected taxable income; or
  (d) the partner's amount realized from the transfer of a partnership interest subject to withholding under section 1446(f);

- The person named on line 1 of this form is a resident of the treaty country listed on line 9 of the form (if any) within the meaning of the income tax treaty between the United States and that country; and

- For broker transactions or barter exchanges, the beneficial owner is an exempt foreign person as defined in the instructions.

- Furthermore, I authorize this form to be provided to any withholding agent that has control, receipt, or custody of the income of which I am the beneficial owner or any withholding agent that can disburse or make payments of the income of which I am the beneficial owner. I agree that I will submit a new form within 30 days if any certification made on this form becomes incorrect.`);

  const taxFormContent = alpacaAgreementContent;

  const handleBack = () => {
    router.back();
  };

  const handleSkip = () => {
    router.replace('/(protected)/(tabs)');
  };

  const handleAgreeAndContinue = () => {
    if (alpacaAgreed && taxFormAgreed) {
      router.push('/(auth)/(kyc)/intro/identification');
    }
  };

  const handleOpenAlpacaAgreement = useCallback(() => {
    setAgreement({
      title: i18n._(msg`Alpaca Customer Agreement`),
      content: alpacaAgreementContent,
      onConfirm: () => setAlpacaAgreed(true),
    });
    agreementBottomSheetRef.current?.present();
  }, [alpacaAgreementContent]);

  const handleOpenTaxForm = useCallback(() => {
    setAgreement({
      title: i18n._(msg`US Tax Form Acknowledgement`),
      content: taxFormContent,
      onConfirm: () => setTaxFormAgreed(true),
    });
    agreementBottomSheetRef.current?.present();
  }, [taxFormContent]);

  const canContinue = alpacaAgreed && taxFormAgreed;

  return (
    <ScreenContainer scrollable={false}>
      <Box flex={1}>
        <Box px={Spacing.PADDING} pb={Spacing.PADDING}>
          <StepHeader
            currentStep={1}
            totalSteps={1}
            sectionTitle={i18n._(msg`REVIEW AGREEMENTS`)}
            title={i18n._(msg`Last Updated Date: 4 August 2025`)}
            titleAnimatedStyle={titleAnimatedStyle}
            onBack={handleBack}
            showSkip={true}
            onSkip={handleSkip}
            profileType="review-agreements"
          />
        </Box>

        <Box px={Spacing.PADDING} flex={1}>
          <Animated.View style={contentAnimatedStyle}>
            <Text
              fontSize={16}
              color={colors.textSecondary}
              style={{ marginBottom: 24 }}
            >
              <Trans>Customer Agreement of Teko Tech Pte. Ltd.</Trans>
            </Text>

            <Text
              fontSize={16}
              color={colors.text}
              style={{ marginBottom: 32, lineHeight: 24 }}
            >
              <Trans>
                By clicking &apos;Agree and continue&apos; I understand I am
                signing this agreement electronically, and that my electronic
                signature will have the same effect as physically signing and
                returning the Application Agreement.
              </Trans>
            </Text>

            <Checkbox checked={alpacaAgreed} onPress={setAlpacaAgreed} mb={20}>
              <Button
                text={i18n._(msg`Alpaca Customer Agreement`)}
                variant="text-inline"
                onPress={handleOpenAlpacaAgreement}
              />
            </Checkbox>

            <Checkbox
              checked={taxFormAgreed}
              onPress={setTaxFormAgreed}
              mb={32}
            >
              <Button
                text={i18n._(msg`US Tax Form Acknowledgement`)}
                variant="text-inline"
                onPress={handleOpenTaxForm}
              />
            </Checkbox>
          </Animated.View>
        </Box>

        <Box
          px={Spacing.PADDING}
          pb={insets.bottom + Spacing.PADDING}
          pt={Spacing.PADDING}
        >
          <Button
            text={i18n._(msg`Agree & Continue`)}
            variant="primary"
            onPress={handleAgreeAndContinue}
            disabled={!canContinue}
          />
        </Box>
      </Box>

      <ReviewAgreementBottomSheet
        bottomSheetRef={agreementBottomSheetRef}
        sectionTitle={i18n._(msg`REVIEW AGREEMENTS`)}
        title={agreement.title}
        content={agreement.content}
        onConfirm={agreement.onConfirm}
      />
    </ScreenContainer>
  );
};

export default ReviewAgreementsScreen;
