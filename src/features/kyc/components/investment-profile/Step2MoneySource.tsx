import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { OptionSelector } from '@/features/kyc/components/shared';
import { MONEY_SOURCE_OPTIONS } from '@/features/kyc/constants/steps';
import type { InvestmentQuestionnaireFormData } from '@/features/kyc/schemas';

export const Step2MoneySource: React.FC = () => {
  const {
    control,
  } = useFormContext<InvestmentQuestionnaireFormData>();

  return (
    <Controller
      control={control}
      name="moneySource"
      render={({ field: { onChange, value } }) => (
        <OptionSelector
          options={MONEY_SOURCE_OPTIONS}
          selectedValue={value || ''}
          onSelect={onChange}
        />
      )}
    />
  );
};
