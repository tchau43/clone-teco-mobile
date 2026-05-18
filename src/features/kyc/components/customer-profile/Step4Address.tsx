import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Box } from '@/components/common/Layout';
import TextField from '@/components/common/TextField';
import type { CustomerProfileFormData } from '@/features/kyc/schemas';

export const Step4Address: React.FC = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<CustomerProfileFormData>();
  const { i18n } = useLingui();

  return (
    <Box>
      <Controller
        control={control}
        name="streetAddress"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`What is your residential address?`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Europa-Allee 41`)}
            error={errors.streetAddress?.message}
            autoCapitalize="words"
          />
        )}
      />
      <Controller
        control={control}
        name="unit"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`What is your unit / apartment?`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Unit / Apartment`)}
            autoCapitalize="words"
            isOptional
          />
        )}
      />
    </Box>
  );
};
