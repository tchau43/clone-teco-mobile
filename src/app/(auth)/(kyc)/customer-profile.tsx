import { zodResolver } from '@hookform/resolvers/zod';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { router } from 'expo-router';
import React, { useState, useEffect, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Alert } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated from 'react-native-reanimated';

import { Box } from '@/components/common/Layout';
import ScreenContainer from '@/components/layout/ScreenContainer';
import {
  Step1Name,
  Step2Birthday,
  Step3Email,
  Step4Address,
  Step5Citizenship,
  Step6USPerson,
  Step7TaxId,
} from '@/features/kyc/components/customer-profile';
import { StepHeader, StepNavigation } from '@/features/kyc/components/shared';
import { KYCStep, KYC_STEP_TITLES } from '@/features/kyc/constants/steps';
import { useStepAnimation } from '@/features/kyc/hooks';
import {
  createCustomerProfileSchema,
  type CustomerProfileFormData,
} from '@/features/kyc/schemas';
import { useKYCStore } from '@/features/kyc/store';
import { Spacing } from '@/theme/spacing';

const KYCCustomerProfileScreen = () => {
  const { i18n } = useLingui();
  const {
    kycData,
    setPersonalInfo,
    setBirthdayInfo,
    setContactInfo,
    setAddressInfo,
    setCitizenshipInfo,
    setTaxInfo,
    resetKYCFlow,
  } = useKYCStore();

  const [currentStep, setCurrentStep] = useState<KYCStep>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isNavigatingBack, setIsNavigatingBack] = useState(false);

  const {
    titleAnimatedStyle,
    contentAnimatedStyle,
    animateStepTransition,
    animatingStep,
  } = useStepAnimation();

  const customerProfileSchema = useMemo(
    () => createCustomerProfileSchema(i18n),
    [i18n]
  );

  const methods = useForm<CustomerProfileFormData>({
    resolver: zodResolver(customerProfileSchema),
    mode: 'onChange',
    defaultValues: {
      lastName: kycData.personalInfo.lastName || '',
      firstName: kycData.personalInfo.firstName || '',
      middleName: kycData.personalInfo.middleName || '',
      day: kycData.birthday.day || '',
      month: kycData.birthday.month || '',
      year: kycData.birthday.year || '',
      email: kycData.contactInfo.email || '',
      streetAddress: kycData.addressInfo.streetAddress || '',
      unit: kycData.addressInfo.unit || '',
      country: kycData.citizenshipInfo.countryName || '',
      taxId: kycData.taxInfo.taxId || '',
    },
  });

  const { trigger, formState, getValues } = methods;

  const fieldsToValidate: Record<KYCStep, (keyof CustomerProfileFormData)[]> = {
    1: ['lastName', 'firstName', 'middleName'],
    2: ['day', 'month', 'year'],
    3: ['email'],
    4: ['streetAddress', 'unit'],
    5: ['country'],
    6: [],
    7: ['taxId'],
  };

  useEffect(() => {
    trigger(fieldsToValidate[currentStep]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, trigger]);

  const handleBack = () => {
    if (isNavigatingBack || animatingStep) {
      return;
    }

    if (currentStep > 1) {
      animateStepTransition('backward', () => {
        setCurrentStep((currentStep - 1) as KYCStep);
      });
    } else {
      setIsNavigatingBack(true);
      router.back();
    }
  };

  const handleContinue = async () => {
    if (animatingStep) return;

    const fields = fieldsToValidate[currentStep];
    const isValid = await trigger(fields);

    if (!isValid) {
      return;
    }

    const data = getValues();

    if (currentStep === 1) {
      setPersonalInfo({
        lastName: data.lastName.trim(),
        firstName: data.firstName.trim(),
        middleName: data.middleName?.trim() || '',
      });
    } else if (currentStep === 2) {
      const date = new Date(
        parseInt(data.year),
        parseInt(data.month) - 1,
        parseInt(data.day)
      );
      setBirthdayInfo({
        day: data.day.padStart(2, '0'),
        month: data.month.padStart(2, '0'),
        year: data.year,
        fullDate: date,
      });
    } else if (currentStep === 3) {
      setContactInfo({
        email: data.email.trim().toLowerCase(),
      });
    } else if (currentStep === 4) {
      setAddressInfo({
        streetAddress: data.streetAddress.trim(),
        unit: data.unit?.trim() || '',
        city: kycData.addressInfo.city,
        state: kycData.addressInfo.state,
        postalCode: kycData.addressInfo.postalCode,
        country: i18n._(msg`Vietnam`),
      });
    } else if (currentStep === 5) {
      setCitizenshipInfo({
        country: data.country,
        countryCode: '',
        countryName: data.country,
      });
    } else if (currentStep === 7) {
      setTaxInfo({
        taxId: data.taxId?.trim() || '',
      });
      await handleFinalSubmit(data);
      return;
    }

    if (currentStep < 7) {
      animateStepTransition('forward', () => {
        setCurrentStep((currentStep + 1) as KYCStep);
      });
    }
  };

  const handleSelectUSPerson = async (value: boolean) => {
    const data = getValues();

    if (!value) {
      await handleFinalSubmit({ ...data, taxId: '' });
      return;
    }

    await handleContinue();
  };

  const handleFinalSubmit = async (data: CustomerProfileFormData) => {
    setIsSubmitting(true);

    try {
      // TODO: Submit KYC data to API
      // const submissionData = {
      //   personalInfo: {
      //     lastName: data.lastName.trim(),
      //     firstName: data.firstName.trim(),
      //     middleName: data.middleName?.trim() || '',
      //   },
      //   birthday: {
      //     day: data.day.padStart(2, '0'),
      //     month: data.month.padStart(2, '0'),
      //     year: data.year,
      //     fullDate: new Date(
      //       parseInt(data.year),
      //       parseInt(data.month) - 1,
      //       parseInt(data.day)
      //     ),
      //   },
      //   contactInfo: {
      //     email: data.email.trim().toLowerCase(),
      //   },
      //   addressInfo: {
      //     streetAddress: data.streetAddress.trim(),
      //     unit: data.unit?.trim() || '',
      //     city: kycData.addressInfo.city,
      //     state: kycData.addressInfo.state,
      //     postalCode: kycData.addressInfo.postalCode,
      //     country: 'Vietnam',
      //   },
      //   citizenshipInfo: {
      //     country: data.country,
      //     countryCode: '',
      //     countryName: data.country,
      //   },
      //   taxInfo: {
      //     taxId: data.taxId?.trim() || '',
      //   },
      //   completed: true,
      //   submittedAt: new Date(),
      // };
      resetKYCFlow();
      router.push('/(auth)/(kyc)/intro/investment');
    } catch {
      Alert.alert(
        i18n._(msg`Error`),
        i18n._(msg`Failed to submit your profile. Please try again.`)
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <Step1Name />;
      case 2:
        return <Step2Birthday />;
      case 3:
        return <Step3Email />;
      case 4:
        return <Step4Address />;
      case 5:
        return <Step5Citizenship />;
      case 6:
        return <Step6USPerson />;
      case 7:
        return <Step7TaxId />;
      default:
        return null;
    }
  };

  const checkStepValidity = () => {
    const fields = fieldsToValidate[currentStep];
    return fields.every(field => {
      const error = formState.errors[field];
      return !error;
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
                sectionTitle={i18n._(msg`TELL US ABOUT YOURSELF`)}
                title={i18n._(KYC_STEP_TITLES[currentStep])}
                titleAnimatedStyle={titleAnimatedStyle}
                onBack={handleBack}
                profileType="customer"
              />
            </Box>

            <Box px={Spacing.PADDING} flex={1}>
              <Animated.View style={contentAnimatedStyle}>
                {renderStepContent()}
              </Animated.View>
            </Box>

            <StepNavigation
              onContinue={handleContinue}
              continueDisabled={!stepIsValid || isSubmitting || animatingStep}
              continueLoading={isSubmitting}
              yesNoButtons={
                currentStep === 6
                  ? {
                      onYes: () => handleSelectUSPerson(true),
                      onNo: () => handleSelectUSPerson(false),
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

export default KYCCustomerProfileScreen;
