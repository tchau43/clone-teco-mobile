import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { OptionSelector } from '@/features/kyc/components/shared';
import { INVESTMENT_VALUE_OPTIONS } from '@/features/kyc/constants/steps';
import type { InvestmentQuestionnaireFormData } from '@/features/kyc/schemas';

export const Step1InvestmentValue: React.FC = () => {
  const { control } = useFormContext<InvestmentQuestionnaireFormData>();

  return (
    <Controller
      control={control}
      name="investmentValue"
      render={({ field: { onChange, value } }) => (
        <OptionSelector
          options={INVESTMENT_VALUE_OPTIONS}
          selectedValue={value || ''}
          onSelect={onChange}
        />
      )}
    />
  );
};
