import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import TextField from '@/components/common/TextField';
import type { InvestmentQuestionnaireFormData } from '@/features/kyc/schemas';

export const Step4EmploymentDetails: React.FC = () => {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext<InvestmentQuestionnaireFormData>();
  const { i18n } = useLingui();

  const employmentStatus = watch('employmentStatus');
  const requiresDetails =
    employmentStatus === 'employed' || employmentStatus === 'self-employed';

  if (!requiresDetails) {
    return (
      <Box alignItems="center" justifyContent="center" py={40}>
        <Text fontSize={16} color="#666666" style={{ textAlign: 'center' }}>
          {i18n._(
            msg`Employment details are not required for your employment status.`
          )}
        </Text>
      </Box>
    );
  }

  return (
    <Box>
      <Controller
        control={control}
        name="companyName"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`What is your Company's name?`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Company's name`)}
            autoCapitalize="words"
            error={errors.companyName?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="companyAddress"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`What is your Company address`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Europa-Allee 41`)}
            autoCapitalize="words"
            error={errors.companyAddress?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="jobTitle"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`What is your job title within the company?`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Select job title`)}
            autoCapitalize="words"
            error={errors.jobTitle?.message}
          />
        )}
      />
    </Box>
  );
};
