import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { OptionSelector } from '@/features/kyc/components/shared';
import { EMPLOYMENT_STATUS_OPTIONS } from '@/features/kyc/constants/steps';
import type { InvestmentQuestionnaireFormData } from '@/features/kyc/schemas';

export const Step3EmploymentStatus: React.FC = () => {
  const {
    control,
  } = useFormContext<InvestmentQuestionnaireFormData>();

  return (
    <Controller
      control={control}
      name="employmentStatus"
      render={({ field: { onChange, value } }) => (
        <OptionSelector
          options={EMPLOYMENT_STATUS_OPTIONS}
          selectedValue={value || ''}
          onSelect={onChange}
        />
      )}
    />
  );
};
