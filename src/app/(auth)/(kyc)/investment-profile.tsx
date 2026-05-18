import { zodResolver } from '@hookform/resolvers/zod';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { router } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated from 'react-native-reanimated';

import { Box } from '@/components/common/Layout';
import ScreenContainer from '@/components/layout/ScreenContainer';
import {
  Step1InvestmentValue,
  Step2MoneySource,
  Step3EmploymentStatus,
  Step4EmploymentDetails,
  Step5PoliticallyExposed,
} from '@/features/kyc/components/investment-profile';
import { StepHeader, StepNavigation } from '@/features/kyc/components/shared';
import {
  InvestmentStep,
  INVESTMENT_STEP_TITLES,
} from '@/features/kyc/constants/steps';
import { useStepAnimation } from '@/features/kyc/hooks';
import {
  createInvestmentQuestionnaireSchema,
  type InvestmentQuestionnaireFormData,
} from '@/features/kyc/schemas';
import { Spacing } from '@/theme/spacing';

const KYCInvestmentProfileScreen = () => {
  const { i18n } = useLingui();
  const [currentStep, setCurrentStep] = useState<InvestmentStep>(1);
  const [isNavigatingBack, setIsNavigatingBack] = useState(false);

  const {
    titleAnimatedStyle,
    contentAnimatedStyle,
    animateStepTransition,
    animatingStep,
  } = useStepAnimation();

  const methods = useForm<InvestmentQuestionnaireFormData>({
    resolver: zodResolver(createInvestmentQuestionnaireSchema(i18n)),
    mode: 'onChange',
    defaultValues: {
      investmentValue: '',
      moneySource: '',
      employmentStatus: '',
      companyName: '',
      companyAddress: '',
      jobTitle: '',
      politicallyExposed: undefined,
    },
  });

  const { trigger, formState, getValues, watch } = methods;

  // Validate only current step fields
  const fieldsToValidate: Record<
    InvestmentStep,
    (keyof InvestmentQuestionnaireFormData)[]
  > = {
    1: ['investmentValue'],
    2: ['moneySource'],
    3: ['employmentStatus'],
    4: ['companyName', 'companyAddress', 'jobTitle'],
    5: [],
  };

  useEffect(() => {
    trigger(fieldsToValidate[currentStep]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, trigger]);

  const handleBack = () => {
    // Prevent double tap
    if (isNavigatingBack || animatingStep) {
      return;
    }

    if (currentStep > 1) {
      animateStepTransition('backward', () => {
        setCurrentStep((currentStep - 1) as InvestmentStep);
      });
    } else {
      setIsNavigatingBack(true);
      router.back();
    }
  };

  const handleContinue = async () => {
    if (animatingStep) return;

    // Step 5 is handled by yesNoButtons, skip validation
    if (currentStep === 5) {
      return;
    }

    // Validate only current step fields
    const fields = fieldsToValidate[currentStep];
    const isValid = await trigger(fields);

    if (!isValid) {
      return;
    }

    if (currentStep < 5) {
      animateStepTransition('forward', () => {
        setCurrentStep((currentStep + 1) as InvestmentStep);
      });
    } else {
      // TODO: Save data to store or API
      router.replace('/(protected)/(tabs)');
    }
  };

  const handleSelectPoliticallyExposed = async (value: boolean) => {
    if (animatingStep) return;

    methods.setValue('politicallyExposed', value);

    // TODO: Save data to store or API
    router.replace('/(auth)/(kyc)/intro/review-agreements');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <Step1InvestmentValue />;
      case 2:
        return <Step2MoneySource />;
      case 3:
        return <Step3EmploymentStatus />;
      case 4:
        return <Step4EmploymentDetails />;
      case 5:
        return <Step5PoliticallyExposed />;
      default:
        return null;
    }
  };

  // Watch all form fields to trigger re-render on value changes
  watch([
    'employmentStatus',
    'companyName',
    'companyAddress',
    'jobTitle',
    'investmentValue',
    'moneySource',
  ]);

  // Check if current step is valid
  const checkStepValidity = () => {
    // Step 5 doesn't require validation (yes/no buttons)
    if (currentStep === 5) {
      return true;
    }

    const fields = fieldsToValidate[currentStep];

    // For step 4, check if employment details are required
    if (currentStep === 4) {
      const employmentStatus = getValues('employmentStatus');
      if (
        employmentStatus === 'employed' ||
        employmentStatus === 'self-employed'
      ) {
        // Check both errors and actual values
        return fields.every(field => {
          const error = formState.errors[field];
          const value = getValues()[field] as string | undefined;
          // Field is valid if no error AND has a non-empty trimmed value
          return (
            !error &&
            value &&
            typeof value === 'string' &&
            value.trim().length > 0
          );
        });
      }
      return true; // Not required for other statuses
    }

    // For all other steps, check both errors and values
    return fields.every(field => {
      const error = formState.errors[field];
      const value = getValues()[field] as string | undefined;
      // Field is valid if no error AND has a non-empty value
      return (
        !error && value && typeof value === 'string' && value.trim().length > 0
      );
    });
  };

  const stepIsValid = checkStepValidity();

  return (
    <FormProvider {...methods}>
      <ScreenContainer scrollable={false}>
        <KeyboardAwareScrollView
          bottomOffset={100}
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <Box flex={1}>
            <Box px={Spacing.PADDING} pb={Spacing.PADDING}>
              <StepHeader
                currentStep={currentStep}
                totalSteps={5}
                sectionTitle={i18n._(msg`INVESTING QUESTIONS`)}
                title={i18n._(INVESTMENT_STEP_TITLES[currentStep])}
                titleAnimatedStyle={titleAnimatedStyle}
                onBack={handleBack}
                profileType="investment"
              />
            </Box>

            <Box px={Spacing.PADDING} flex={1}>
              <Animated.View style={contentAnimatedStyle}>
                {renderStepContent()}
              </Animated.View>
            </Box>

            <StepNavigation
              onContinue={handleContinue}
              continueDisabled={!stepIsValid || animatingStep}
              yesNoButtons={
                currentStep === 5
                  ? {
                      onYes: () => handleSelectPoliticallyExposed(true),
                      onNo: () => handleSelectPoliticallyExposed(false),
                    }
                  : undefined
              }
            />
          </Box>
        </KeyboardAwareScrollView>
      </ScreenContainer>
    </FormProvider>
  );
};

export default KYCInvestmentProfileScreen;
